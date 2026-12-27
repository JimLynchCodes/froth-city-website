-- The Weekly 5/5 is no longer offered. Drop the list and the date-only helper.
-- profiles, reports, and contact_messages stay.

drop function if exists public.weekly_week_dates();
drop table if exists public.weekly_5_5;
