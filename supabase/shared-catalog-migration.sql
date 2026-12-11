-- Run this script once to create the shared catalog schema and functions.
-- Deploy the matching application code before invoking the one-time migration:
-- select public.migrate_shared_catalog_from_baseline('<baseline login email>');
-- The migration function backs up and remaps only that account's active revision.
begin;

create sequence if not exists public.shared_catalog_id_seq
    as bigint
    start with 8000000000000000
    increment by 1
    minvalue 8000000000000000
    maxvalue 9007199254740991
    no cycle;

create table if not exists public.shared_catalog_entries (
    id bigint primary key default nextval('public.shared_catalog_id_seq'),
    entity_type text not null check (entity_type in ('agency', 'course')),
    data jsonb not null check (jsonb_typeof(data) = 'object'),
    check (id between 8000000000000000 and 9007199254740991),
    normalized_name text not null,
    normalized_address text not null default '',
    fingerprint text not null,
    created_by uuid references auth.users(id),
    created_at timestamptz not null default now()
);

create index if not exists shared_catalog_entries_type_name_idx
    on public.shared_catalog_entries (entity_type, normalized_name);
create index if not exists shared_catalog_entries_fingerprint_idx
    on public.shared_catalog_entries (entity_type, fingerprint);

create table if not exists public.shared_catalog_user_overrides (
    user_id uuid not null references auth.users(id) on delete cascade,
    entity_type text not null check (entity_type in ('agency', 'course')),
    item_id bigint not null references public.shared_catalog_entries(id) on delete restrict,
    data jsonb not null check (jsonb_typeof(data) = 'object'),
    updated_at timestamptz not null default now(),
    primary key (user_id, entity_type, item_id)
);

create table if not exists public.shared_catalog_user_hidden (
    user_id uuid not null references auth.users(id) on delete cascade,
    entity_type text not null check (entity_type in ('agency', 'course')),
    item_id bigint not null references public.shared_catalog_entries(id) on delete restrict,
    created_at timestamptz not null default now(),
    primary key (user_id, entity_type, item_id)
);

create table if not exists public.shared_catalog_id_mappings (
    revision_id uuid not null references public.revisions(id) on delete cascade,
    entity_type text not null check (entity_type in ('agency', 'course')),
    legacy_id text not null,
    shared_id bigint not null,
    primary key (revision_id, entity_type, legacy_id),
    unique (revision_id, entity_type, shared_id)
);

create table if not exists public.shared_catalog_migration_backups (
    revision_id uuid primary key references public.revisions(id) on delete restrict,
    created_at timestamptz not null default now(),
    agencies_data jsonb not null,
    courses_data jsonb not null,
    schedules_data jsonb not null
);

create table if not exists public.shared_catalog_migration_state (
    user_id uuid primary key references auth.users(id) on delete cascade,
    revision_id uuid not null references public.revisions(id) on delete restrict,
    schedule_count integer not null default 0,
    migrated_at timestamptz not null default now()
);

alter table public.shared_catalog_migration_state
    add column if not exists schedule_count integer not null default 0;

alter table public.shared_catalog_entries enable row level security;
alter table public.shared_catalog_user_overrides enable row level security;
alter table public.shared_catalog_user_hidden enable row level security;
alter table public.shared_catalog_id_mappings enable row level security;
alter table public.shared_catalog_migration_backups enable row level security;
alter table public.shared_catalog_migration_state enable row level security;

drop policy if exists shared_catalog_entries_authenticated_read on public.shared_catalog_entries;
create policy shared_catalog_entries_authenticated_read
    on public.shared_catalog_entries for select to authenticated
    using (true);

drop policy if exists shared_catalog_overrides_owner_access on public.shared_catalog_user_overrides;
create policy shared_catalog_overrides_owner_access
    on public.shared_catalog_user_overrides for all to authenticated
    using (user_id = auth.uid())
    with check (user_id = auth.uid());

drop policy if exists shared_catalog_hidden_owner_access on public.shared_catalog_user_hidden;
create policy shared_catalog_hidden_owner_access
    on public.shared_catalog_user_hidden for all to authenticated
    using (user_id = auth.uid())
    with check (user_id = auth.uid());

drop policy if exists shared_catalog_migration_state_owner_read on public.shared_catalog_migration_state;
create policy shared_catalog_migration_state_owner_read
    on public.shared_catalog_migration_state for select to authenticated
    using (user_id = auth.uid());

revoke all on public.shared_catalog_entries from anon, authenticated;
grant select on public.shared_catalog_entries to authenticated;
revoke all on public.shared_catalog_id_mappings from anon, authenticated;
revoke all on public.shared_catalog_migration_backups from anon, authenticated;
revoke all on public.shared_catalog_migration_state from anon, authenticated;
revoke all on public.shared_catalog_user_overrides from anon, authenticated;
revoke all on public.shared_catalog_user_hidden from anon, authenticated;
grant select on public.shared_catalog_user_overrides to authenticated;
grant select on public.shared_catalog_user_hidden to authenticated;
grant select on public.shared_catalog_migration_state to authenticated;
revoke all on sequence public.shared_catalog_id_seq from anon, authenticated;

create or replace function public.shared_catalog_map_id(
    p_revision_id uuid,
    p_entity_type text,
    p_value jsonb
)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
    v_shared_id bigint;
begin
    if p_value is null or p_value = 'null'::jsonb then
        return p_value;
    end if;

    select m.shared_id
      into v_shared_id
      from public.shared_catalog_id_mappings m
     where m.revision_id = p_revision_id
       and m.entity_type = p_entity_type
       and m.legacy_id = p_value #>> '{}';

    if v_shared_id is null then
        return p_value;
    end if;

    return to_jsonb(v_shared_id);
end;
$$;

create or replace function public.shared_catalog_remap_object_keys(
    p_revision_id uuid,
    p_entity_type text,
    p_value jsonb
)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
    v_result jsonb;
begin
    if jsonb_typeof(p_value) <> 'object' then
        return p_value;
    end if;

    select coalesce(
        jsonb_object_agg(coalesce(m.shared_id::text, item.key), item.value),
        '{}'::jsonb
    )
      into v_result
      from jsonb_each(p_value) as item(key, value)
      left join public.shared_catalog_id_mappings m
        on m.revision_id = p_revision_id
       and m.entity_type = p_entity_type
       and m.legacy_id = item.key;

    return v_result;
end;
$$;

create or replace function public.shared_catalog_remap_schedule(
    p_revision_id uuid,
    p_data jsonb
)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
    v_result jsonb := p_data;
    v_stops jsonb;
    v_stop jsonb;
    v_order jsonb;
    v_value jsonb;
    v_key text;
begin
    if jsonb_typeof(p_data) <> 'object' then
        return p_data;
    end if;

    if jsonb_typeof(p_data -> 'stops') = 'array' then
        select coalesce(
            jsonb_agg(
                case
                    when jsonb_typeof(item.value) <> 'object' then item.value
                    else
                        case
                            when item.value ? 'agencyId' then
                                jsonb_set(
                                    case
                                        when item.value ? 'courseId' then
                                            jsonb_set(
                                                item.value,
                                                '{courseId}',
                                                public.shared_catalog_map_id(
                                                    p_revision_id,
                                                    'course',
                                                    item.value -> 'courseId'
                                                ),
                                                true
                                            )
                                        else item.value
                                    end,
                                    '{agencyId}',
                                    public.shared_catalog_map_id(
                                        p_revision_id,
                                        'agency',
                                        item.value -> 'agencyId'
                                    ),
                                    true
                                )
                            when item.value ? 'courseId' then
                                jsonb_set(
                                    item.value,
                                    '{courseId}',
                                    public.shared_catalog_map_id(
                                        p_revision_id,
                                        'course',
                                        item.value -> 'courseId'
                                    ),
                                    true
                                )
                            else item.value
                        end
                end
                order by item.ordinality
            ),
            '[]'::jsonb
        )
          into v_stops
          from jsonb_array_elements(p_data -> 'stops') with ordinality as item(value, ordinality);

        v_result := jsonb_set(v_result, '{stops}', v_stops, true);
    end if;

    foreach v_key in array array['courseCompletionStatus', 'departureTimes', 'additionalMessages']
    loop
        if jsonb_typeof(v_result -> v_key) = 'object' then
            v_result := jsonb_set(
                v_result,
                array[v_key],
                public.shared_catalog_remap_object_keys(
                    p_revision_id,
                    'course',
                    v_result -> v_key
                ),
                true
            );
        end if;
    end loop;

    if jsonb_typeof(v_result -> 'selectedCourseOrder') = 'array' then
        select coalesce(
            jsonb_agg(
                case
                    when jsonb_typeof(item.value) = 'object' and item.value ? 'courseId' then
                        jsonb_set(
                            item.value,
                            '{courseId}',
                            public.shared_catalog_map_id(
                                p_revision_id,
                                'course',
                                item.value -> 'courseId'
                            ),
                            true
                        )
                    else public.shared_catalog_map_id(
                        p_revision_id,
                        'course',
                        item.value
                    )
                end
                order by item.ordinality
            ),
            '[]'::jsonb
        )
          into v_order
          from jsonb_array_elements(v_result -> 'selectedCourseOrder') with ordinality as item(value, ordinality);

        v_result := jsonb_set(v_result, '{selectedCourseOrder}', v_order, true);
    end if;

    return v_result;
end;
$$;

create or replace function public.save_user_catalog_state(
    p_entity_type text,
    p_revision_id uuid,
    p_private_items jsonb,
    p_overrides jsonb,
    p_hidden_ids bigint[]
)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
    v_override jsonb;
begin
    if auth.uid() is null then
        raise exception 'Authentication required';
    end if;
    if p_entity_type is null or p_entity_type not in ('agency', 'course') then
        raise exception 'Invalid catalog type';
    end if;
    if jsonb_typeof(p_private_items) <> 'array'
       or jsonb_typeof(p_overrides) <> 'array' then
        raise exception 'Catalog payloads must be arrays';
    end if;
    if not exists (
        select 1
        from public.revisions r
        where r.id = p_revision_id
          and r.user_id = auth.uid()
    ) then
        raise exception 'Revision does not belong to the authenticated user';
    end if;
    if exists (
        select 1
        from jsonb_array_elements(p_overrides) as override_item(value)
        where not exists (
            select 1
            from public.shared_catalog_entries e
            where e.id = (override_item.value ->> 'item_id')::bigint
              and e.entity_type = p_entity_type
        )
    ) then
        raise exception 'Override references an invalid shared catalog entry';
    end if;
    if exists (
        select 1
        from unnest(coalesce(p_hidden_ids, '{}'::bigint[])) as hidden(item_id)
        where not exists (
            select 1
            from public.shared_catalog_entries e
                where e.id = hidden.item_id
              and e.entity_type = p_entity_type
        )
    ) then
        raise exception 'Hidden list references an invalid shared catalog entry';
    end if;

    if p_entity_type = 'agency' then
        insert into public.agencies (revision_id, data)
        values (p_revision_id, p_private_items)
        on conflict (revision_id) do update set data = excluded.data;
    else
        insert into public.courses (revision_id, data)
        values (p_revision_id, p_private_items)
        on conflict (revision_id) do update set data = excluded.data;
    end if;

    delete from public.shared_catalog_user_overrides
    where user_id = auth.uid()
      and entity_type = p_entity_type;

    for v_override in
        select value from jsonb_array_elements(p_overrides)
    loop
        insert into public.shared_catalog_user_overrides (
            user_id,
            entity_type,
            item_id,
            data,
            updated_at
        )
        values (
            auth.uid(),
            p_entity_type,
            (v_override ->> 'item_id')::bigint,
            v_override -> 'data',
            now()
        );
    end loop;

    delete from public.shared_catalog_user_hidden
    where user_id = auth.uid()
      and entity_type = p_entity_type;

    insert into public.shared_catalog_user_hidden (user_id, entity_type, item_id)
    select auth.uid(), p_entity_type, hidden.item_id
    from unnest(coalesce(p_hidden_ids, '{}'::bigint[])) as hidden(item_id);

    return true;
end;
$$;

create or replace function public.create_shared_catalog_entry(
    p_entity_type text,
    p_data jsonb,
    p_allow_similar boolean default false
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
    v_name text;
    v_address text;
    v_fingerprint text;
    v_id bigint;
    v_data jsonb;
    v_existing public.shared_catalog_entries%rowtype;
    v_candidates jsonb;
begin
    if auth.uid() is null then
        raise exception 'Authentication required';
    end if;
    if p_entity_type is null or p_entity_type not in ('agency', 'course') then
        raise exception 'Invalid catalog type';
    end if;
    if jsonb_typeof(p_data) <> 'object' then
        raise exception 'Catalog entry must be an object';
    end if;

    v_name := lower(regexp_replace(btrim(coalesce(p_data ->> 'name', '')), '\s+', ' ', 'g'));
    v_address := lower(regexp_replace(btrim(coalesce(p_data ->> 'address', '')), '\s+', ' ', 'g'));
    if v_name = '' then
        raise exception 'Catalog entry name is required';
    end if;

    if p_entity_type = 'agency' then
        if v_address <> '' then
            v_fingerprint := md5(v_name || chr(31) || v_address);
        elsif coalesce(p_data ->> 'phone', '') <> ''
           or coalesce(p_data ->> 'latitude', '') <> ''
           or coalesce(p_data ->> 'longitude', '') <> '' then
            v_fingerprint := md5(
                v_name || chr(31) ||
                regexp_replace(btrim(coalesce(p_data ->> 'phone', '')), '\s+', '', 'g') || chr(31) ||
                coalesce(p_data ->> 'latitude', '') || chr(31) ||
                coalesce(p_data ->> 'longitude', '')
            );
        else
            v_fingerprint := md5(v_name || chr(31) || gen_random_uuid()::text);
        end if;
    else
        v_fingerprint := md5(
            v_name || chr(31) ||
            coalesce(p_data ->> 'midRangeMinStops', '') || chr(31) ||
            coalesce(p_data ->> 'longRangeMinStops', '') || chr(31) ||
            lower(btrim(coalesce(p_data ->> 'memo', '')))
        );
    end if;

    perform pg_advisory_xact_lock(hashtext(p_entity_type || ':' || v_fingerprint));

    select *
      into v_existing
      from public.shared_catalog_entries e
     where e.entity_type = p_entity_type
       and e.fingerprint = v_fingerprint
     order by e.created_at
     limit 1;

    if found then
        return jsonb_build_object(
            'status', 'duplicate',
            'id', v_existing.id,
            'data', v_existing.data
        );
    end if;

    if not p_allow_similar then
        select coalesce(
            jsonb_agg(
                jsonb_build_object('id', e.id, 'data', e.data)
                order by e.created_at
            ),
            '[]'::jsonb
        )
          into v_candidates
          from (
              select e.id, e.data, e.created_at
              from public.shared_catalog_entries e
              where e.entity_type = p_entity_type
                and e.normalized_name = v_name
              order by e.created_at
              limit 10
          ) e;

        if jsonb_array_length(v_candidates) > 0 then
            return jsonb_build_object(
                'status', 'similar',
                'candidates', v_candidates
            );
        end if;
    end if;

    v_id := nextval('public.shared_catalog_id_seq');
    if v_id > 9007199254740000 then
        raise exception 'Shared catalog ID range exhausted';
    end if;

    v_data := jsonb_set(p_data - 'id', '{id}', to_jsonb(v_id), true);
    if p_entity_type = 'agency' then
        v_data := v_data - 'courseIds' - 'coursePriorities';
    end if;

    insert into public.shared_catalog_entries (
        id,
        entity_type,
        data,
        normalized_name,
        normalized_address,
        fingerprint,
        created_by
    )
    values (
        v_id,
        p_entity_type,
        v_data,
        v_name,
        v_address,
        v_fingerprint,
        auth.uid()
    );

    return jsonb_build_object(
        'status', 'created',
        'id', v_id,
        'data', v_data
    );
exception
    when unique_violation then
        select *
          into v_existing
          from public.shared_catalog_entries e
         where e.entity_type = p_entity_type
           and e.fingerprint = v_fingerprint
         order by e.created_at
         limit 1;

        if found then
            return jsonb_build_object(
                'status', 'duplicate',
                'id', v_existing.id,
                'data', v_existing.data
            );
        end if;
        raise;
end;
$$;

create or replace function public.migrate_shared_catalog_from_baseline(
    p_baseline_email text
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
    v_user_id uuid;
    v_revision_id uuid;
    v_revision_count integer;
    v_agencies jsonb;
    v_courses jsonb;
    v_item jsonb;
    v_new_item jsonb;
    v_remapped_course_ids jsonb;
    v_old_id text;
    v_new_id bigint;
    v_max_legacy_id numeric;
    v_agency_count integer := 0;
    v_course_count integer := 0;
    v_schedule_count integer := 0;
begin
    if exists (select 1 from public.shared_catalog_entries) then
        raise exception 'Shared catalog already contains entries';
    end if;
    if exists (select 1 from public.shared_catalog_migration_backups) then
        raise exception 'A shared catalog migration backup already exists';
    end if;

    select u.id
      into v_user_id
      from auth.users u
     where lower(u.email) = lower(btrim(p_baseline_email));

    if v_user_id is null then
        raise exception 'Baseline account not found';
    end if;

    select count(*)
      into v_revision_count
      from public.revisions r
     where r.user_id = v_user_id
       and r.is_active = true;

    if v_revision_count <> 1 then
        raise exception 'Expected one active baseline revision, found %', v_revision_count;
    end if;
    select r.id
      into v_revision_id
      from public.revisions r
     where r.user_id = v_user_id
       and r.is_active = true;

    select a.data into v_agencies
      from public.agencies a
     where a.revision_id = v_revision_id;
    select c.data into v_courses
      from public.courses c
     where c.revision_id = v_revision_id;

    if jsonb_typeof(v_agencies) <> 'array' or jsonb_typeof(v_courses) <> 'array' then
        raise exception 'Baseline agency and course data must both be JSON arrays';
    end if;

    select max(item.id_value::numeric)
      into v_max_legacy_id
      from (
          select value ->> 'id' as id_value
          from public.agencies a
          join public.revisions r on r.id = a.revision_id
          cross join lateral jsonb_array_elements(
              case when jsonb_typeof(a.data) = 'array' then a.data else '[]'::jsonb end
          ) as item(value)
          where value ->> 'id' ~ '^[0-9]+$'
          union all
          select value ->> 'id' as id_value
          from public.courses c
          join public.revisions r on r.id = c.revision_id
          cross join lateral jsonb_array_elements(
              case when jsonb_typeof(c.data) = 'array' then c.data else '[]'::jsonb end
          ) as item(value)
          where value ->> 'id' ~ '^[0-9]+$'
      ) item;

    if coalesce(v_max_legacy_id, 0) >= 8000000000000000 then
        raise exception 'Legacy catalog ID exceeds the reserved shared ID range';
    end if;

    insert into public.shared_catalog_migration_backups (
        revision_id,
        agencies_data,
        courses_data,
        schedules_data
    )
    values (
        v_revision_id,
        v_agencies,
        v_courses,
        coalesce(
            (
                select jsonb_agg(to_jsonb(s) order by s.date)
                from public.schedules s
                where s.revision_id = v_revision_id
            ),
            '[]'::jsonb
        )
    );

    insert into public.shared_catalog_id_mappings (revision_id, entity_type, legacy_id, shared_id)
    select v_revision_id, 'agency', item.value ->> 'id',
           nextval('public.shared_catalog_id_seq')
      from jsonb_array_elements(v_agencies) as item(value)
     where item.value ->> 'id' is not null;

    insert into public.shared_catalog_id_mappings (revision_id, entity_type, legacy_id, shared_id)
    select v_revision_id, 'course', item.value ->> 'id',
           nextval('public.shared_catalog_id_seq')
      from jsonb_array_elements(v_courses) as item(value)
     where item.value ->> 'id' is not null;

    if (select count(*) from public.shared_catalog_id_mappings
        where revision_id = v_revision_id and entity_type = 'agency')
       <> jsonb_array_length(v_agencies)
       or (select count(distinct item.value ->> 'id') from jsonb_array_elements(v_agencies) as item(value))
       <> jsonb_array_length(v_agencies) then
        raise exception 'Baseline agencies contain missing or duplicate IDs';
    end if;
    if (select count(*) from public.shared_catalog_id_mappings
        where revision_id = v_revision_id and entity_type = 'course')
       <> jsonb_array_length(v_courses)
       or (select count(distinct item.value ->> 'id') from jsonb_array_elements(v_courses) as item(value))
       <> jsonb_array_length(v_courses) then
        raise exception 'Baseline courses contain missing or duplicate IDs';
    end if;

    for v_item in select value from jsonb_array_elements(v_courses)
    loop
        v_old_id := v_item ->> 'id';
        select m.shared_id into v_new_id
          from public.shared_catalog_id_mappings m
         where m.revision_id = v_revision_id
           and m.entity_type = 'course'
           and m.legacy_id = v_old_id;
        v_new_item := jsonb_set(v_item, '{id}', to_jsonb(v_new_id), true);
        insert into public.shared_catalog_entries (
            id, entity_type, data, normalized_name, normalized_address, fingerprint, created_by
        )
        values (
            v_new_id,
            'course',
            v_new_item,
            lower(regexp_replace(btrim(coalesce(v_item ->> 'name', '')), '\s+', ' ', 'g')),
            '',
            md5(
                lower(regexp_replace(btrim(coalesce(v_item ->> 'name', '')), '\s+', ' ', 'g')) || chr(31) ||
                coalesce(v_item ->> 'midRangeMinStops', '') || chr(31) ||
                coalesce(v_item ->> 'longRangeMinStops', '') || chr(31) ||
                lower(btrim(coalesce(v_item ->> 'memo', '')))
            ),
            v_user_id
        );
        v_course_count := v_course_count + 1;
    end loop;

    for v_item in select value from jsonb_array_elements(v_agencies)
    loop
        v_old_id := v_item ->> 'id';
        select m.shared_id into v_new_id
          from public.shared_catalog_id_mappings m
         where m.revision_id = v_revision_id
           and m.entity_type = 'agency'
           and m.legacy_id = v_old_id;
        v_new_item := jsonb_set(v_item, '{id}', to_jsonb(v_new_id), true);

        if jsonb_typeof(v_item -> 'courseIds') = 'array' then
            select coalesce(
                jsonb_agg(
                    public.shared_catalog_map_id(v_revision_id, 'course', course_id.value)
                    order by course_id.ordinality
                ),
                '[]'::jsonb
            )
              into v_remapped_course_ids
              from jsonb_array_elements(v_item -> 'courseIds') with ordinality as course_id(value, ordinality);
            v_new_item := jsonb_set(
                jsonb_set(v_new_item, '{courseIds}', v_remapped_course_ids, true),
                '{coursePriorities}',
                public.shared_catalog_remap_object_keys(
                    v_revision_id,
                    'course',
                    coalesce(v_new_item -> 'coursePriorities', '{}'::jsonb)
                ),
                true
            );
        elsif jsonb_typeof(v_item -> 'coursePriorities') = 'object' then
            v_new_item := jsonb_set(
                v_new_item,
                '{coursePriorities}',
                public.shared_catalog_remap_object_keys(
                    v_revision_id,
                    'course',
                    v_item -> 'coursePriorities'
                ),
                true
            );
        end if;

        insert into public.shared_catalog_entries (
            id, entity_type, data, normalized_name, normalized_address, fingerprint, created_by
        )
        values (
            v_new_id,
            'agency',
            v_new_item - 'courseIds' - 'coursePriorities',
            lower(regexp_replace(btrim(coalesce(v_item ->> 'name', '')), '\s+', ' ', 'g')),
            lower(regexp_replace(btrim(coalesce(v_item ->> 'address', '')), '\s+', ' ', 'g')),
            case
                when lower(regexp_replace(btrim(coalesce(v_item ->> 'address', '')), '\s+', ' ', 'g')) <> '' then
                    md5(
                        lower(regexp_replace(btrim(coalesce(v_item ->> 'name', '')), '\s+', ' ', 'g')) || chr(31) ||
                        lower(regexp_replace(btrim(coalesce(v_item ->> 'address', '')), '\s+', ' ', 'g'))
                    )
                when coalesce(v_item ->> 'phone', '') <> ''
                  or coalesce(v_item ->> 'latitude', '') <> ''
                  or coalesce(v_item ->> 'longitude', '') <> '' then
                    md5(
                        lower(regexp_replace(btrim(coalesce(v_item ->> 'name', '')), '\s+', ' ', 'g')) || chr(31) ||
                        regexp_replace(btrim(coalesce(v_item ->> 'phone', '')), '\s+', '', 'g') || chr(31) ||
                        coalesce(v_item ->> 'latitude', '') || chr(31) ||
                        coalesce(v_item ->> 'longitude', '')
                    )
                else md5(lower(coalesce(v_item ->> 'name', '')) || chr(31) || v_old_id)
            end,
            v_user_id
        );

        insert into public.shared_catalog_user_overrides (user_id, entity_type, item_id, data)
        values (v_user_id, 'agency', v_new_id, v_new_item);

        v_agency_count := v_agency_count + 1;
    end loop;

    update public.agencies
       set data = '[]'::jsonb
     where revision_id = v_revision_id;
    update public.courses
       set data = '[]'::jsonb
     where revision_id = v_revision_id;

    update public.schedules
       set data = jsonb_set(
               jsonb_set(
                   public.shared_catalog_remap_schedule(v_revision_id, data),
                   '{lastModified}',
                   to_jsonb(now()::text),
                   true
               ),
               '{updatedAt}',
               to_jsonb(now()::text),
               true
           ),
           updated_at = now()
     where revision_id = v_revision_id;

    select count(*) into v_schedule_count
      from public.schedules
     where revision_id = v_revision_id;

    insert into public.shared_catalog_migration_state (user_id, revision_id, schedule_count)
    values (v_user_id, v_revision_id, v_schedule_count);

    return jsonb_build_object(
        'revision_id', v_revision_id,
        'agencies_migrated', v_agency_count,
        'courses_migrated', v_course_count,
        'schedules_remapped', v_schedule_count,
        'backup_created', true
    );
end;
$$;

revoke all on function public.shared_catalog_map_id(uuid, text, jsonb) from public, anon, authenticated;
revoke all on function public.shared_catalog_remap_object_keys(uuid, text, jsonb) from public, anon, authenticated;
revoke all on function public.shared_catalog_remap_schedule(uuid, jsonb) from public, anon, authenticated;
revoke all on function public.migrate_shared_catalog_from_baseline(text) from public, anon, authenticated;
revoke all on function public.save_user_catalog_state(text, uuid, jsonb, jsonb, bigint[]) from public, anon;
revoke all on function public.create_shared_catalog_entry(text, jsonb, boolean) from public, anon;
grant execute on function public.save_user_catalog_state(text, uuid, jsonb, jsonb, bigint[]) to authenticated;
grant execute on function public.create_shared_catalog_entry(text, jsonb, boolean) to authenticated;

commit;
