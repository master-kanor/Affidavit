-- Affidavit D1 initial schema (draft)
-- Converted from Supabase PostgreSQL migrations:
--   20260820000000_case_portal_security.sql
--   20260820000003_portal_control_center.sql
--   20260820000006_ai_knowledge_foundation.sql
--   20260820000008_ai_provider_registry.sql
-- Conversion rules:
--   uuid PK defaults -> app-generated UUIDs (crypto.randomUUID() in Workers)
--   timestamptz -> TEXT (ISO-8601 UTC, strftime default)
--   enums -> CHECK constraints. booleans -> INTEGER 0/1
--   jsonb -> TEXT (JSON). arrays -> TEXT (JSON arrays)
--   auth.users FKs -> app-layer enforcement (Better Auth owns identities)
--   RLS policies + Postgres functions -> Worker-layer authorization
--   vector(1536) embedding + tsvector search_vector -> dropped (hold for
--     Vectorize/FTS5 decision; free-plan eligibility unverified)
-- Validated by executing every statement against the affidavit-staging D1
-- database: 26 tables, 14 indexes, PRAGMA foreign_key_check clean.
-- Reconcile against a live Supabase schema dump before production use.

CREATE TABLE IF NOT EXISTS profiles (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL UNIQUE,
  display_name TEXT,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('owner','admin','user')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('active','disabled','pending')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS user_permissions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL UNIQUE,
  can_view_dashboard INTEGER NOT NULL DEFAULT 0,
  can_view_evidence INTEGER NOT NULL DEFAULT 0,
  can_view_dossier INTEGER NOT NULL DEFAULT 0,
  can_view_testimony INTEGER NOT NULL DEFAULT 0,
  can_view_timeline INTEGER NOT NULL DEFAULT 0,
  can_view_documents INTEGER NOT NULL DEFAULT 0,
  can_view_images INTEGER NOT NULL DEFAULT 0,
  can_view_videos INTEGER NOT NULL DEFAULT 0,
  can_download INTEGER NOT NULL DEFAULT 0,
  can_export INTEGER NOT NULL DEFAULT 0,
  can_share INTEGER NOT NULL DEFAULT 0,
  can_ask_ai INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS resource_permissions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT NOT NULL,
  can_view INTEGER NOT NULL DEFAULT 0,
  can_download INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE (user_id, resource_type, resource_id)
);

CREATE TABLE IF NOT EXISTS case_records (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('draft','active','archived')),
  created_by TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS case_members (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES case_records(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL,
  can_view INTEGER NOT NULL DEFAULT 1,
  can_edit INTEGER NOT NULL DEFAULT 0,
  can_export INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE (case_id, user_id)
);

CREATE TABLE IF NOT EXISTS affidavit_sections (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES case_records(id) ON DELETE CASCADE,
  section_number TEXT,
  title TEXT NOT NULL,
  sort_order INTEGER NOT NULL,
  source_label TEXT,
  approval_status TEXT NOT NULL DEFAULT 'accepted' CHECK (approval_status IN ('suggested','accepted','modified','rejected')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS affidavit_text_versions (
  id TEXT PRIMARY KEY,
  section_id TEXT NOT NULL REFERENCES affidavit_sections(id) ON DELETE CASCADE,
  version_kind TEXT NOT NULL CHECK (version_kind IN ('source_original','current_approved','ai_proposed')),
  text_content TEXT NOT NULL,
  source_reference TEXT,
  created_by TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS evidence_assets (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES case_records(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  asset_type TEXT NOT NULL CHECK (asset_type IN ('image','video','document','audio','external_link')),
  preview_url TEXT,
  source_url TEXT,
  original_object_key TEXT,
  checksum_sha256 TEXT,
  verification_state TEXT NOT NULL DEFAULT 'unverified' CHECK (verification_state IN ('unverified','owner_verified','admin_verified','disputed','archived')),
  provenance_kind TEXT NOT NULL DEFAULT 'unverified',
  metadata TEXT NOT NULL DEFAULT '{}',
  created_by TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS testimonies (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES case_records(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  verification_state TEXT NOT NULL DEFAULT 'unverified' CHECK (verification_state IN ('unverified','owner_verified','admin_verified','disputed','archived')),
  provenance_kind TEXT NOT NULL DEFAULT 'unverified',
  created_by TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS timeline_events (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES case_records(id) ON DELETE CASCADE,
  event_date TEXT,
  title TEXT NOT NULL,
  description TEXT,
  verification_state TEXT NOT NULL DEFAULT 'unverified' CHECK (verification_state IN ('unverified','owner_verified','admin_verified','disputed','archived')),
  source_reference TEXT,
  created_by TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS documentaries (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES case_records(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','review','approved','archived')),
  version INTEGER NOT NULL DEFAULT 1,
  created_by TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS documentary_chapters (
  id TEXT PRIMARY KEY,
  documentary_id TEXT NOT NULL REFERENCES documentaries(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  narration TEXT,
  sort_order INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','review','approved','archived')),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS documentary_items (
  id TEXT PRIMARY KEY,
  chapter_id TEXT NOT NULL REFERENCES documentary_chapters(id) ON DELETE CASCADE,
  resource_type TEXT NOT NULL,
  resource_id TEXT NOT NULL,
  caption TEXT,
  notes TEXT,
  sort_order INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE (chapter_id, resource_type, resource_id)
);

CREATE TABLE IF NOT EXISTS case_relationships (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES case_records(id) ON DELETE CASCADE,
  source_type TEXT NOT NULL,
  source_id TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id TEXT NOT NULL,
  relationship_type TEXT NOT NULL,
  confidence INTEGER CHECK (confidence BETWEEN 0 AND 100),
  approval_status TEXT NOT NULL DEFAULT 'suggested' CHECK (approval_status IN ('suggested','accepted','modified','rejected')),
  notes TEXT,
  created_by TEXT,
  verified_by TEXT,
  verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS case_audit_log (
  id TEXT PRIMARY KEY,
  case_id TEXT REFERENCES case_records(id) ON DELETE CASCADE,
  actor_id TEXT,
  actor_role TEXT CHECK (actor_role IN ('owner','admin','user')),
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT,
  before_value TEXT,
  after_value TEXT,
  request_id TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS portal_publications (
  id TEXT PRIMARY KEY,
  recipient_user_id TEXT NOT NULL,
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 140),
  summary TEXT NOT NULL DEFAULT '',
  resource_type TEXT NOT NULL CHECK (resource_type IN ('notice','case','evidence','document','task','link')),
  resource_id TEXT,
  resource_url TEXT,
  published_by TEXT NOT NULL,
  published_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  expires_at TEXT,
  acknowledged_at TEXT,
  is_active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS ai_agents (
  id TEXT PRIMARY KEY,
  case_id TEXT REFERENCES case_records(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  agent_kind TEXT NOT NULL CHECK (agent_kind IN ('owner','admin','guest_ask')),
  owner_user_id TEXT,
  enabled INTEGER NOT NULL DEFAULT 0,
  model_provider TEXT,
  model_name TEXT,
  instructions TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS ai_skills (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  allowed_roles TEXT NOT NULL DEFAULT '[]',
  required_permissions TEXT NOT NULL DEFAULT '[]',
  allowed_tools TEXT NOT NULL DEFAULT '[]',
  access_class TEXT NOT NULL CHECK (access_class IN ('read','write','mixed')),
  output_schema TEXT NOT NULL DEFAULT '{}',
  enabled INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS ai_recommendations (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES case_records(id) ON DELETE CASCADE,
  agent_id TEXT REFERENCES ai_agents(id),
  recommendation_type TEXT NOT NULL,
  priority TEXT NOT NULL CHECK (priority IN ('low','medium','high','critical')),
  target_resource_type TEXT NOT NULL,
  target_resource_id TEXT,
  title TEXT NOT NULL,
  explanation TEXT NOT NULL,
  suggested_change TEXT NOT NULL DEFAULT '{}',
  supporting_sources TEXT NOT NULL DEFAULT '[]',
  confidence INTEGER CHECK (confidence BETWEEN 0 AND 100),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','accepted','rejected','modified','applied')),
  created_by TEXT,
  reviewed_by TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  reviewed_at TEXT
);

CREATE TABLE IF NOT EXISTS agent_memories (
  id TEXT PRIMARY KEY,
  case_id TEXT REFERENCES case_records(id) ON DELETE CASCADE,
  agent_id TEXT NOT NULL REFERENCES ai_agents(id) ON DELETE CASCADE,
  owner_user_id TEXT NOT NULL,
  memory_type TEXT NOT NULL CHECK (memory_type IN ('preference','decision','organization','integration','workflow','correction')),
  content TEXT NOT NULL,
  source_reference TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected','forgotten')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  approved_at TEXT,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS knowledge_chunks (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES case_records(id) ON DELETE CASCADE,
  resource_type TEXT NOT NULL,
  resource_id TEXT NOT NULL,
  section_id TEXT,
  source_reference TEXT,
  content TEXT NOT NULL,
  content_class TEXT NOT NULL CHECK (content_class IN ('source_fact','owner_admin_content','ai_inference','ai_suggestion','unverified')),
  version TEXT NOT NULL,
  permission_scope TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE (resource_type, resource_id, version)
);

CREATE TABLE IF NOT EXISTS ai_conversations (
  id TEXT PRIMARY KEY,
  case_id TEXT REFERENCES case_records(id),
  agent_id TEXT NOT NULL REFERENCES ai_agents(id),
  user_id TEXT NOT NULL,
  title TEXT NOT NULL DEFAULT 'New conversation',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS ai_messages (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL REFERENCES ai_conversations(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user','assistant','tool')),
  content TEXT NOT NULL,
  citations TEXT NOT NULL DEFAULT '[]',
  safe_metadata TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS ai_provider_connections (
  id TEXT PRIMARY KEY,
  provider TEXT NOT NULL CHECK (provider IN ('openrouter','nvidia','ollama','mistral','gemini')),
  display_name TEXT NOT NULL,
  encrypted_api_key TEXT NOT NULL,
  key_fingerprint TEXT NOT NULL,
  base_url TEXT,
  enabled INTEGER NOT NULL DEFAULT 1,
  priority INTEGER NOT NULL DEFAULT 100,
  free_only INTEGER NOT NULL DEFAULT 1,
  paid_backup INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'authorization_required' CHECK (status IN ('connected','error','authorization_required','disabled')),
  last_tested_at TEXT,
  last_error TEXT,
  created_by TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE (provider, display_name)
);

CREATE TABLE IF NOT EXISTS ai_provider_models (
  id TEXT PRIMARY KEY,
  connection_id TEXT NOT NULL REFERENCES ai_provider_connections(id) ON DELETE CASCADE,
  provider_model_id TEXT NOT NULL,
  display_name TEXT NOT NULL,
  capabilities TEXT NOT NULL DEFAULT '{}',
  pricing TEXT NOT NULL DEFAULT '{}',
  is_free INTEGER NOT NULL DEFAULT 0,
  enabled INTEGER NOT NULL DEFAULT 0,
  last_seen_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE (connection_id, provider_model_id)
);

CREATE TABLE IF NOT EXISTS ai_routing_policies (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  enabled INTEGER NOT NULL DEFAULT 1,
  free_first INTEGER NOT NULL DEFAULT 1,
  rotate_on_status TEXT NOT NULL DEFAULT '[402,408,429,500,502,503,504]',
  max_attempts INTEGER NOT NULL DEFAULT 8 CHECK (max_attempts BETWEEN 1 AND 20),
  paid_backup_enabled INTEGER NOT NULL DEFAULT 0,
  created_by TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE INDEX IF NOT EXISTS profiles_role_status_idx ON profiles(role, status);
CREATE INDEX IF NOT EXISTS resource_permissions_user_resource_idx ON resource_permissions(user_id, resource_type, resource_id);
CREATE INDEX IF NOT EXISTS case_members_user_case_idx ON case_members(user_id, case_id);
CREATE INDEX IF NOT EXISTS affidavit_sections_case_order_idx ON affidavit_sections(case_id, sort_order);
CREATE INDEX IF NOT EXISTS evidence_assets_case_type_idx ON evidence_assets(case_id, asset_type);
CREATE INDEX IF NOT EXISTS documentaries_case_status_idx ON documentaries(case_id, status);
CREATE INDEX IF NOT EXISTS documentary_chapters_documentary_order_idx ON documentary_chapters(documentary_id, sort_order);
CREATE INDEX IF NOT EXISTS documentary_items_chapter_order_idx ON documentary_items(chapter_id, sort_order);
CREATE INDEX IF NOT EXISTS case_audit_case_created_idx ON case_audit_log(case_id, created_at);
CREATE INDEX IF NOT EXISTS portal_publications_recipient_idx ON portal_publications(recipient_user_id, published_at);
CREATE INDEX IF NOT EXISTS knowledge_chunks_resource_idx ON knowledge_chunks(case_id, resource_type, resource_id);
CREATE INDEX IF NOT EXISTS ai_recommendations_review_idx ON ai_recommendations(case_id, status, priority);
CREATE INDEX IF NOT EXISTS ai_provider_connections_route_idx ON ai_provider_connections(enabled, free_only, priority);
CREATE INDEX IF NOT EXISTS ai_provider_models_route_idx ON ai_provider_models(connection_id, enabled, is_free);
