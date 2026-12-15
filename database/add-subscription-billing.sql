-- Billing provider synchronization for hosted subscriptions.
-- Apply with the database owner before deploying the matching application code.

alter table edie_subscriptions add column if not exists provider_price_id text;
-- Creation time of the newest provider event applied to the row. The webhook
-- ignores older events so out-of-order deliveries cannot roll a plan back.
alter table edie_subscriptions add column if not exists provider_event_at timestamptz;

grant select, insert, update on edie_subscriptions to edie_app;
