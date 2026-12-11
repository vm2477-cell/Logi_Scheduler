-- Read-only inspection of schedule ID references for the selected baseline.
with baseline_revision as (
    select r.id
    from public.revisions r
    where r.id = '436aa8dc-3381-4dc5-ae9b-8a2caf7b7cd8'::uuid
      and r.is_active = true
),
schedule_rows as (
    select s.data
    from public.schedules s
    join baseline_revision r on r.id = s.revision_id
),
stop_rows as (
    select stop.value as data
    from schedule_rows s
    cross join lateral jsonb_array_elements(
        case
            when jsonb_typeof(s.data -> 'stops') = 'array' then s.data -> 'stops'
            else '[]'::jsonb
        end
    ) as stop(value)
)
select jsonb_build_object(
    'baseline_active_revision_count', (select count(*) from baseline_revision),
    'schedule_count', (select count(*) from schedule_rows),
    'schedule_top_level_keys', coalesce(
        (
            select jsonb_agg(key order by key)
            from (
                select distinct key
                from schedule_rows s
                cross join lateral jsonb_object_keys(
                    case when jsonb_typeof(s.data) = 'object' then s.data else '{}'::jsonb end
                ) as k(key)
            ) keys
        ),
        '[]'::jsonb
    ),
    'stop_count', (select count(*) from stop_rows),
    'stop_keys', coalesce(
        (
            select jsonb_agg(key order by key)
            from (
                select distinct key
                from stop_rows s
                cross join lateral jsonb_object_keys(
                    case when jsonb_typeof(s.data) = 'object' then s.data else '{}'::jsonb end
                ) as k(key)
            ) keys
        ),
        '[]'::jsonb
    ),
    'stop_agency_id_count', (
        select count(*) from stop_rows where data ? 'agencyId' and data -> 'agencyId' <> 'null'::jsonb
    ),
    'stop_course_id_count', (
        select count(*) from stop_rows where data ? 'courseId' and data -> 'courseId' <> 'null'::jsonb
    ),
    'course_completion_status_type', (
        select jsonb_typeof(data -> 'courseCompletionStatus')
        from schedule_rows
        where data ? 'courseCompletionStatus'
        limit 1
    ),
    'departure_times_type', (
        select jsonb_typeof(data -> 'departureTimes')
        from schedule_rows
        where data ? 'departureTimes'
        limit 1
    ),
    'additional_messages_type', (
        select jsonb_typeof(data -> 'additionalMessages')
        from schedule_rows
        where data ? 'additionalMessages'
        limit 1
    ),
    'selected_course_order_type', (
        select jsonb_typeof(data -> 'selectedCourseOrder')
        from schedule_rows
        where data ? 'selectedCourseOrder'
        limit 1
    )
);
