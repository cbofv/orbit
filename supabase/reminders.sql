-- The Orchard: run the study reminder sender every 15 minutes.
-- Run this once in Supabase → SQL Editor, after deploying the send-reminders function.
-- Replace YOUR-PROJECT-REF and YOUR-CRON-SECRET first (the same CRON_SECRET you saved
-- as an Edge Function secret).
create extension if not exists pg_cron;
create extension if not exists pg_net;

select cron.unschedule('orchard-reminders') where exists (select 1 from cron.job where jobname = 'orchard-reminders');
select cron.schedule('orchard-reminders', '*/15 * * * *', $$
  select net.http_post(
    url     := 'https://YOUR-PROJECT-REF.supabase.co/functions/v1/send-reminders',
    headers := jsonb_build_object('content-type', 'application/json', 'x-cron-secret', 'YOUR-CRON-SECRET'),
    body    := '{}'::jsonb
  );
$$);
