create extension if not exists pg_cron;

select cron.schedule('expire-overdue-consents', '0 0 * * *', 'select public.expire_overdue_consents()');
select cron.schedule('cleanup-login-attempts', '0 0 * * *', 'select public.cleanup_login_attempts()');
