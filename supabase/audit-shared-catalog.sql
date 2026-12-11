-- Read-only preflight for shared catalog migration.
-- Replace the email below before running this in the Supabase SQL Editor.
with baseline_user as (
    select id, email
    from auth.users
    where lower(email) = lower('REPLACE_WITH_BASELINE_EMAIL')
),
active_revisions as (
    select r.id as revision_id, r.user_id, r.name
    from public.revisions r
    join auth.users u on u.id = r.user_id
    where r.is_active = true
),
agency_rows as (
    select
        r.revision_id,
        r.user_id,
        item.value as data,
        item.value ->> 'id' as item_id,
        lower(btrim(coalesce(item.value ->> 'name', ''))) as name_norm,
        lower(regexp_replace(btrim(coalesce(item.value ->> 'address', '')), '\s+', ' ', 'g')) as address_norm
    from active_revisions r
    join public.agencies a on a.revision_id = r.revision_id
    cross join lateral jsonb_array_elements(
        case when jsonb_typeof(a.data) = 'array' then a.data else '[]'::jsonb end
    ) as item(value)
),
course_rows as (
    select
        r.revision_id,
        r.user_id,
        item.value as data,
        item.value ->> 'id' as item_id,
        lower(btrim(coalesce(item.value ->> 'name', ''))) as name_norm
    from active_revisions r
    join public.courses c on c.revision_id = r.revision_id
    cross join lateral jsonb_array_elements(
        case when jsonb_typeof(c.data) = 'array' then c.data else '[]'::jsonb end
    ) as item(value)
),
agency_id_conflicts as (
    select item_id
    from agency_rows
    where item_id is not null
    group by item_id
    having count(distinct data) > 1
),
course_id_conflicts as (
    select item_id
    from course_rows
    where item_id is not null
    group by item_id
    having count(distinct data) > 1
),
duplicate_agency_candidates as (
    select name_norm, address_norm
    from agency_rows
    where name_norm <> '' and address_norm <> ''
    group by name_norm, address_norm
    having count(*) > 1
),
duplicate_course_name_candidates as (
    select name_norm
    from course_rows
    where name_norm <> ''
    group by name_norm
    having count(*) > 1
)
select jsonb_build_object(
    'baseline_account_found', exists (select 1 from baseline_user),
    'baseline_active_revision_count', (
        select count(*)
        from active_revisions r
        join baseline_user b on b.id = r.user_id
    ),
    'baseline_catalog_counts', (
        select jsonb_build_object(
            'revision_id', r.revision_id,
            'revision_name', r.name,
            'agencies', (select count(*) from agency_rows a where a.revision_id = r.revision_id),
            'courses', (select count(*) from course_rows c where c.revision_id = r.revision_id)
        )
        from active_revisions r
        join baseline_user b on b.id = r.user_id
        limit 1
    ),
    'active_user_revision_count', (select count(*) from active_revisions),
    'agency_id_conflict_count', (select count(*) from agency_id_conflicts),
    'agency_conflicting_ids', coalesce(
        (select jsonb_agg(item_id order by item_id) from agency_id_conflicts),
        '[]'::jsonb
    ),
    'course_id_conflict_count', (select count(*) from course_id_conflicts),
    'course_conflicting_ids', coalesce(
        (select jsonb_agg(item_id order by item_id) from course_id_conflicts),
        '[]'::jsonb
    ),
    'duplicate_agency_fingerprint_count', (select count(*) from duplicate_agency_candidates),
    'duplicate_course_name_candidate_count', (select count(*) from duplicate_course_name_candidates)
);
