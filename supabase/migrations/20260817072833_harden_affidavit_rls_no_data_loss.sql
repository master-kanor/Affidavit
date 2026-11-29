-- This historical migration hardened the pre-existing legacy schema.
-- Fresh installs use the later case portal baseline.
DO $legacy_migration$
BEGIN
  IF to_regclass('public.users') IS NULL
     OR to_regclass('public.ai_audits') IS NULL
     OR to_regclass('public.case_logs') IS NULL
     OR to_regclass('public.evidence') IS NULL
     OR to_regclass('public.team_messages') IS NULL THEN
    RETURN;
  END IF;

-- Non-destructive RLS hardening: no tables or rows are dropped.
DROP POLICY IF EXISTS "Allow individual insert access" ON public.users;
DROP POLICY IF EXISTS "Allow individual update access" ON public.users;
DROP POLICY IF EXISTS "Allow public read access" ON public.users;
DROP POLICY IF EXISTS "Allow authenticated users to view AI audits" ON public.ai_audits;
DROP POLICY IF EXISTS "Allow authenticated users to view case logs" ON public.case_logs;
DROP POLICY IF EXISTS "Allow users to insert their own case logs" ON public.case_logs;
DROP POLICY IF EXISTS "Allow authenticated users to view evidence" ON public.evidence;
DROP POLICY IF EXISTS "Allow users to delete their own evidence" ON public.evidence;
DROP POLICY IF EXISTS "Allow users to insert their own evidence" ON public.evidence;
DROP POLICY IF EXISTS "Allow users to update their own evidence" ON public.evidence;
DROP POLICY IF EXISTS "Allow authenticated users to send messages" ON public.team_messages;
DROP POLICY IF EXISTS "Allow authenticated users to update their messages" ON public.team_messages;
DROP POLICY IF EXISTS "Allow authenticated users to view their messages" ON public.team_messages;

DROP POLICY IF EXISTS users_self_insert ON public.users;
DROP POLICY IF EXISTS users_self_select ON public.users;
DROP POLICY IF EXISTS users_self_update ON public.users;
CREATE POLICY users_self_insert ON public.users FOR INSERT TO authenticated WITH CHECK (id = auth.uid());
CREATE POLICY users_self_select ON public.users FOR SELECT TO authenticated USING (id = auth.uid());
CREATE POLICY users_self_update ON public.users FOR UPDATE TO authenticated USING (id = auth.uid()) WITH CHECK (id = auth.uid());

DROP POLICY IF EXISTS case_logs_owner_insert ON public.case_logs;
DROP POLICY IF EXISTS case_logs_owner_select ON public.case_logs;
CREATE POLICY case_logs_owner_insert ON public.case_logs FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY case_logs_owner_select ON public.case_logs FOR SELECT TO authenticated USING (user_id = auth.uid());

DROP POLICY IF EXISTS evidence_owner_insert ON public.evidence;
DROP POLICY IF EXISTS evidence_owner_select ON public.evidence;
DROP POLICY IF EXISTS evidence_owner_update ON public.evidence;
CREATE POLICY evidence_owner_insert ON public.evidence FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY evidence_owner_select ON public.evidence FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY evidence_owner_update ON public.evidence FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY evidence_owner_delete ON public.evidence FOR DELETE TO authenticated USING (user_id = auth.uid());

DROP POLICY IF EXISTS messages_participant_select ON public.team_messages;
DROP POLICY IF EXISTS messages_participant_update ON public.team_messages;
DROP POLICY IF EXISTS messages_sender_insert ON public.team_messages;
CREATE POLICY messages_participant_select ON public.team_messages FOR SELECT TO authenticated USING (sender_id = auth.uid() OR recipient_id = auth.uid());
CREATE POLICY messages_participant_update ON public.team_messages FOR UPDATE TO authenticated USING (recipient_id = auth.uid()) WITH CHECK (recipient_id = auth.uid());
CREATE POLICY messages_sender_insert ON public.team_messages FOR INSERT TO authenticated WITH CHECK (sender_id = auth.uid());

DROP POLICY IF EXISTS authenticated_read_ai_audits ON public.ai_audits;
CREATE POLICY authenticated_read_ai_audits ON public.ai_audits FOR SELECT TO authenticated USING (true);
END;
$legacy_migration$;
