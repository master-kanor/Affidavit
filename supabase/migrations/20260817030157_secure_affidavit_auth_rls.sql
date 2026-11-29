-- This historical migration hardened the pre-existing legacy schema.
-- Fresh installs use the later case portal baseline.
DO $legacy_migration$
BEGIN
  IF to_regclass('public.users') IS NULL
     OR to_regclass('public.affidavit_sections') IS NULL
     OR to_regclass('public.evidence_folders') IS NULL
     OR to_regclass('public.evidence_files') IS NULL
     OR to_regclass('public.content_exports') IS NULL
     OR to_regclass('public.audit_logs') IS NULL
     OR to_regclass('public.evidence') IS NULL
     OR to_regclass('public.case_logs') IS NULL
     OR to_regclass('public.team_messages') IS NULL
     OR to_regclass('public.ai_audits') IS NULL
     OR to_regprocedure('public.rls_auto_enable()') IS NULL THEN
    RETURN;
  END IF;

-- Align application users with Supabase Auth and lock down sensitive case data.

-- Ensure public.users IDs correspond to auth.users IDs for authenticated access.
alter table public.users alter column id drop default;

-- Remove public API access to internal security helper if present.
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;

-- Remove anonymous access to case data. Authentication is required.
revoke all on table public.affidavit_sections, public.evidence_folders, public.evidence_files,
  public.content_exports, public.audit_logs, public.users, public.evidence,
  public.case_logs, public.team_messages, public.ai_audits from anon;

-- Authenticated users need table privileges; RLS below constrains rows.
grant select, insert, update on public.users, public.evidence, public.case_logs, public.team_messages to authenticated;
grant select on public.affidavit_sections, public.evidence_folders, public.evidence_files to authenticated;

-- Sequence permissions for legacy integer-key tables that may be written by trusted server code.
grant usage, select on all sequences in schema public to authenticated;

-- Replace policies with explicit authenticated-user rules.
drop policy if exists "users_self_select" on public.users;
drop policy if exists "users_self_insert" on public.users;
drop policy if exists "users_self_update" on public.users;
create policy "users_self_select" on public.users for select to authenticated using (id = auth.uid());
create policy "users_self_insert" on public.users for insert to authenticated with check (id = auth.uid());
create policy "users_self_update" on public.users for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "evidence_owner_select" on public.evidence;
drop policy if exists "evidence_owner_insert" on public.evidence;
drop policy if exists "evidence_owner_update" on public.evidence;
create policy "evidence_owner_select" on public.evidence for select to authenticated using (user_id = auth.uid());
create policy "evidence_owner_insert" on public.evidence for insert to authenticated with check (user_id = auth.uid());
create policy "evidence_owner_update" on public.evidence for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "case_logs_owner_select" on public.case_logs;
drop policy if exists "case_logs_owner_insert" on public.case_logs;
create policy "case_logs_owner_select" on public.case_logs for select to authenticated using (user_id = auth.uid());
create policy "case_logs_owner_insert" on public.case_logs for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "messages_participant_select" on public.team_messages;
drop policy if exists "messages_sender_insert" on public.team_messages;
drop policy if exists "messages_participant_update" on public.team_messages;
create policy "messages_participant_select" on public.team_messages for select to authenticated using (sender_id = auth.uid() or recipient_id = auth.uid());
create policy "messages_sender_insert" on public.team_messages for insert to authenticated with check (sender_id = auth.uid());
create policy "messages_participant_update" on public.team_messages for update to authenticated using (sender_id = auth.uid() or recipient_id = auth.uid());

-- The affidavit/evidence catalogue is readable only after authentication.
drop policy if exists "authenticated_read_affidavit_sections" on public.affidavit_sections;
create policy "authenticated_read_affidavit_sections" on public.affidavit_sections for select to authenticated using (true);
drop policy if exists "authenticated_read_evidence_folders" on public.evidence_folders;
create policy "authenticated_read_evidence_folders" on public.evidence_folders for select to authenticated using (true);
drop policy if exists "authenticated_read_evidence_files" on public.evidence_files;
create policy "authenticated_read_evidence_files" on public.evidence_files for select to authenticated using (true);

-- Internal audit/export/AI audit tables intentionally have RLS with no client policies.
revoke all on table public.content_exports, public.audit_logs, public.ai_audits from authenticated;
END;
$legacy_migration$;
