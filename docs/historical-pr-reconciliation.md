# Historical Pull Request Reconciliation

Repository: `master-kanor/Affidavit`
Base: `main` at the audited checkout.

| PR | Head | Relation to main | Unique commits | Changed files |
|---:|---|---|---:|---:|
| 2 | `53e0b10a` | diverged from main | 6 | 11 |
| 3 | `ead2f7fe` | diverged from main | 8 | 11 |
| 4 | `95459ec0` | diverged from main | 12 | 17 |
| 5 | `5754e932` | diverged from main | 45 | 42 |
| 6 | `acc3204a` | diverged from main | 2 | 3 |
| 7 | `1e366a13` | diverged from main | 1 | 1 |
| 8 | `e1864347` | diverged from main | 1 | 1 |
| 9 | `7c6e156a` | diverged from main | 3 | 83740 |
| 17 | `281c9f22` | diverged from main | 2 | 2 |
| 18 | `46c04c5a` | diverged from main | 1 | 1 |
| 19 | `38c3b9a2` | diverged from main | 3 | 3 |
| 20 | `867c5491` | diverged from main | 2 | 1 |
| 21 | `7c12c81e` | diverged from main | 3 | 17 |
| 22 | `ea0036b6` | diverged from main | 2 | 1 |
| 23 | `7850a8ad` | diverged from main | 1 | 1 |

## Method
Each historical head was compared to the current `main` with `git merge-base`, `git rev-list main..HEAD`, and `git diff --name-status main...HEAD`. Historical changes were not merged blindly.

## Per-PR evidence

### PR 2

Commits unique to the historical head:
- `53e0b10a` Add build scripts for Cloudflare Pages
- `2420631e` Update Drizzle config to use Supabase database
- `b5232a99` Add example environment file for Cloudflare Pages
- `b12e6f48` Add Cloudflare Pages deployment workflow
- `6bc79c40` Add production deployment configuration and checklists for Cloudflare Pages deployment
- `0a83f859` Add user icon and login options to Home page

Changed paths relative to main:
A	.env.example
A	.github/workflows/deploy.yml
A	.manus-logs/browserConsole.log
A	.manus-logs/devserver.log
M	DEPLOYMENT_GUIDE.md
A	PRODUCTION_CHECKLIST.md
A	client/src/hooks/useAuth.ts
M	client/src/pages/Home.tsx
A	cloudflare-pages.config.json
M	drizzle.config.ts
M	package.json

### PR 3

Commits unique to the historical head:
- `ead2f7fe` fix: align Cloudflare Pages config with Vite output
- `53e0b10a` Add build scripts for Cloudflare Pages
- `2420631e` Update Drizzle config to use Supabase database
- `b5232a99` Add example environment file for Cloudflare Pages
- `b12e6f48` Add Cloudflare Pages deployment workflow
- `6bc79c40` Add production deployment configuration and checklists for Cloudflare Pages deployment
- `0a83f859` Add user icon and login options to Home page

Changed paths relative to main:
A	.env.example
A	.github/workflows/deploy.yml
A	.manus-logs/browserConsole.log
A	.manus-logs/devserver.log
M	DEPLOYMENT_GUIDE.md
A	PRODUCTION_CHECKLIST.md
A	client/src/hooks/useAuth.ts
M	client/src/pages/Home.tsx
A	cloudflare-pages.config.json
M	drizzle.config.ts
M	package.json

### PR 4

Commits unique to the historical head:
- `95459ec0` build: add Supabase client dependency
- `8267f676` migrate: remove Manus runtime and use Supabase auth on Cloudflare
- `8856e92a` fix: restore package manifest for Cloudflare Pages
- `ead2f7fe` fix: align Cloudflare Pages config with Vite output
- `53e0b10a` Add build scripts for Cloudflare Pages
- `2420631e` Update Drizzle config to use Supabase database
- `b5232a99` Add example environment file for Cloudflare Pages
- `b12e6f48` Add Cloudflare Pages deployment workflow
- `6bc79c40` Add production deployment configuration and checklists for Cloudflare Pages deployment
- `0a83f859` Add user icon and login options to Home page

Changed paths relative to main:
A	.env.example
A	.github/workflows/deploy.yml
A	.manus-logs/browserConsole.log
A	.manus-logs/devserver.log
M	DEPLOYMENT_GUIDE.md
A	PRODUCTION_CHECKLIST.md
M	client/src/App.tsx
D	client/src/const.ts
A	client/src/hooks/useAuth.ts
A	client/src/lib/supabase.ts
M	client/src/pages/Home.tsx
A	client/src/pages/Login.tsx
A	cloudflare-pages.config.json
M	drizzle.config.ts
M	package.json
A	public/_redirects
M	vite.config.ts

### PR 5

Commits unique to the historical head:
- `5754e932` Guard legacy evidence table hardening
- `db731a19` Guard legacy hardening on fresh databases
- `4efd72a3` Support fresh Supabase preview schemas
- `df5ec3d2` Fix Node and Playwright CI runtime
- `33ef8271` Align lockfile overrides with package metadata
- `fd26893e` Align Cloudflare build and provider security contract
- `8a151c12` Restore validated CaseReview source
- `188e985f` Use packageManager pnpm version across GitHub Actions
- `f82565a5` Fix pnpm initialization order in GitHub Actions
- `fa9b5fd3` Add provider registry API-only hardening migration
- `c1b3cad0` complete production hardening: supabase/migrations/20260820000006_ai_knowledge_foundation.sql
- `c17ff67d` complete production hardening: supabase/migrations/20260820000001_case_portal_post_hardening.sql
- `27c83446` complete production hardening: client/src/index.css
- `bb1b22f8` sync production hardening: tsconfig.json
- `798a2f2c` sync production hardening: supabase/migrations/20260820000008_ai_provider_registry.sql
- `b22c943c` sync production hardening: supabase/migrations/20260820000003_portal_control_center.sql
- `a83e760e` sync production hardening: client/src/pages/Home.tsx
- `d297e096` sync production hardening: client/src/pages/CaseReview.tsx
- `3f2d15de` sync production hardening: client/src/pages/AdminDashboard.tsx
- `7a93cdd9` sync production hardening: client/src/App.tsx
- `8ba442d4` sync production hardening: wrangler.jsonc
- `9b72c14f` sync production hardening: vitest.config.ts
- `1cd3c813` sync production hardening: vite.config.ts
- `83b1fbed` sync production hardening: supabase/migrations/20260820000007_permission_rpc_only.sql
- `c157a25a` sync production hardening: supabase/migrations/20260820000005_guest_reviewer_security_correction.sql
- `27ebb09f` sync production hardening: supabase/migrations/20260820000004_portal_publication_ack_hardening.sql
- `fde76b95` sync production hardening: supabase/migrations/20260820000002_case_portal_advisor_hardening.sql
- `4469d664` sync production hardening: supabase/migrations/20260819999999_preserve_legacy_affidavit_sections.sql
- `d96513e6` sync production hardening: functions/api/cases/[caseId]/workspace.ts
- `02c14601` sync production hardening: functions/api/ai/providers.ts
- `30eb5ab6` sync production hardening: functions/api/ai/ask.ts
- `de182ec8` sync production hardening: functions/_shared/supabase.ts
- `b01db732` sync production hardening: functions/_shared/credentials.ts
- `d8b91d60` sync production hardening: client/src/publicMetadataPrivacy.test.ts
- `308455c4` sync production hardening: client/src/provider-registry-security.test.ts
- `60d1dcf3` sync production hardening: client/src/pages/UserDashboard.tsx
- `07109452` sync production hardening: client/src/pages/NotFound.tsx
- `f7f75e97` sync production hardening: client/src/pages/Auth.tsx
- `5a5f5163` sync production hardening: client/src/guest-reviewer-security.test.ts
- `5efa3bc0` sync production hardening: client/src/components/ProviderManager.tsx
- `7bf9d4e7` sync production hardening: client/src/components/PortalShell.tsx
- `2929c38e` sync production hardening: client/src/cloudflare-workflow.test.ts
- `bda61e9e` sync production hardening: client/public/_headers
- `1b906744` sync production hardening: client/index.html
- `5b6dc763` sync production hardening: .env.example

Changed paths relative to main:
M	.env.example
M	.github/workflows/ci.yml
M	.github/workflows/deploy.yml
M	.github/workflows/pr-validation.yml
M	client/index.html
A	client/public/_headers
M	client/src/App.tsx
M	client/src/cloudflare-workflow.test.ts
A	client/src/components/PortalShell.tsx
A	client/src/components/ProviderManager.tsx
A	client/src/guest-reviewer-security.test.ts
M	client/src/index.css
M	client/src/pages/AdminDashboard.tsx
M	client/src/pages/Auth.tsx
M	client/src/pages/CaseReview.tsx
M	client/src/pages/Home.tsx
M	client/src/pages/NotFound.tsx
A	client/src/pages/UserDashboard.tsx
A	client/src/provider-registry-security.test.ts
M	client/src/publicMetadataPrivacy.test.ts
A	functions/_shared/credentials.ts
M	functions/_shared/supabase.ts
A	functions/api/ai/ask.ts
A	functions/api/ai/providers.ts
M	functions/api/cases/[caseId]/workspace.ts
M	package.json
M	playwright.config.ts
M	pnpm-lock.yaml
A	supabase/migrations/20260819999999_preserve_legacy_affidavit_sections.sql
A	supabase/migrations/20260820000001_case_portal_post_hardening.sql
A	supabase/migrations/20260820000002_case_portal_advisor_hardening.sql
A	supabase/migrations/20260820000003_portal_control_center.sql
A	supabase/migrations/20260820000004_portal_publication_ack_hardening.sql
A	supabase/migrations/20260820000005_guest_reviewer_security_correction.sql
A	supabase/migrations/20260820000006_ai_knowledge_foundation.sql
A	supabase/migrations/20260820000007_permission_rpc_only.sql
A	supabase/migrations/20260820000008_ai_provider_registry.sql
A	supabase/migrations/20260820000009_provider_registry_api_only.sql
M	tsconfig.json
M	vite.config.ts
M	vitest.config.ts
M	wrangler.jsonc

### PR 6

Commits unique to the historical head:
- `acc3204a` test: validate direct Wrangler Pages deployment
- `03c8dee8` fix: make Cloudflare production deployment reproducible

Changed paths relative to main:
M	.github/workflows/ci.yml
M	.github/workflows/deploy.yml
M	client/src/cloudflare-workflow.test.ts

### PR 7

Commits unique to the historical head:
- `1e366a13` fix: use browser identity for production smoke checks

Changed paths relative to main:
M	.github/workflows/deploy.yml

### PR 8

Commits unique to the historical head:
- `e1864347` fix: recognize Cloudflare managed runner blocks

Changed paths relative to main:
M	.github/workflows/deploy.yml

### PR 9

Commits unique to the historical head:
- `7c6e156a` feat: expose restricted client role contract
- `4d85f0d6` test: make playwright ci metadata collection deterministic
- `296b1178` security: remove tracked credentials and document enterprise boundaries

Changed paths relative to main:
M	.gitignore
D	.project-config.json
A	client/src/authorization-client.test.ts
M	client/src/components/PortalShell.tsx
M	client/src/credentials-validation.test.ts
M	client/src/lib/authorization.ts
M	client/src/supabase.credentials.test.ts
A	docs/ENTERPRISE_INTEGRATION_PLAN.md
D	node_modules/.bin/autoprefixer
D	node_modules/.bin/browserslist
D	node_modules/.bin/conc
D	node_modules/.bin/concurrently
D	node_modules/.bin/drizzle-kit
D	node_modules/.bin/esbuild
D	node_modules/.bin/intent
D	node_modules/.bin/jiti
D	node_modules/.bin/nanoid
D	node_modules/.bin/pnpm
D	node_modules/.bin/pnpx
D	node_modules/.bin/prettier
D	node_modules/.bin/tsc
D	node_modules/.bin/tsserver
D	node_modules/.bin/tsx
D	node_modules/.bin/vite
D	node_modules/.bin/vitest
D	node_modules/.modules.yaml
D	node_modules/.pnpm-workspace-state.json
D	node_modules/.pnpm/@antfu+install-pkg@1.1.0/node_modules/@antfu/install-pkg/LICENSE
D	node_modules/.pnpm/@antfu+install-pkg@1.1.0/node_modules/@antfu/install-pkg/README.md
D	node_modules/.pnpm/@antfu+install-pkg@1.1.0/node_modules/@antfu/install-pkg/dist/index.cjs
D	node_modules/.pnpm/@antfu+install-pkg@1.1.0/node_modules/@antfu/install-pkg/dist/index.d.cts
D	node_modules/.pnpm/@antfu+install-pkg@1.1.0/node_modules/@antfu/install-pkg/dist/index.d.ts
D	node_modules/.pnpm/@antfu+install-pkg@1.1.0/node_modules/@antfu/install-pkg/dist/index.js
D	node_modules/.pnpm/@antfu+install-pkg@1.1.0/node_modules/@antfu/install-pkg/package.json
D	node_modules/.pnpm/@antfu+install-pkg@1.1.0/node_modules/package-manager-detector
D	node_modules/.pnpm/@antfu+install-pkg@1.1.0/node_modules/tinyexec
D	node_modules/.pnpm/@antfu+utils@9.3.0/node_modules/@antfu/utils/LICENSE
D	node_modules/.pnpm/@antfu+utils@9.3.0/node_modules/@antfu/utils/README.md
D	node_modules/.pnpm/@antfu+utils@9.3.0/node_modules/@antfu/utils/dist/index.d.mts
D	node_modules/.pnpm/@antfu+utils@9.3.0/node_modules/@antfu/utils/dist/index.mjs
D	node_modules/.pnpm/@antfu+utils@9.3.0/node_modules/@antfu/utils/package.json
D	node_modules/.pnpm/@aws+lambda-invoke-store@0.3.0/node_modules/@aws/lambda-invoke-store/LICENSE
D	node_modules/.pnpm/@aws+lambda-invoke-store@0.3.0/node_modules/@aws/lambda-invoke-store/README.md
D	node_modules/.pnpm/@aws+lambda-invoke-store@0.3.0/node_modules/@aws/lambda-invoke-store/dist-cjs/invoke-store.js
D	node_modules/.pnpm/@aws+lambda-invoke-store@0.3.0/node_modules/@aws/lambda-invoke-store/dist-es/invoke-store.js
D	node_modules/.pnpm/@aws+lambda-invoke-store@0.3.0/node_modules/@aws/lambda-invoke-store/dist-types/invoke-store.benchmark.d.ts
D	node_modules/.pnpm/@aws+lambda-invoke-store@0.3.0/node_modules/@aws/lambda-invoke-store/dist-types/invoke-store.d.ts
D	node_modules/.pnpm/@aws+lambda-invoke-store@0.3.0/node_modules/@aws/lambda-invoke-store/package.json
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/LICENSE
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/README.md
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/crc.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/crc.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-cjs/index.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-cjs/submodules/crc/index.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-cjs/submodules/flexible-checksums/index.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-cjs/submodules/md5/index.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-cjs/submodules/sha/index.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/index.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/crc/crc32c/Crc32cJs.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/crc/crc32c/Crc32cNode.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/crc/crc64-nvme/Crc64Nvme.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/crc/crc64-nvme/Crc64NvmeJs.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/crc/crc64-nvme/crc64-nvme-crt-container.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/crc/index.browser.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/crc/index.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/NODE_REQUEST_CHECKSUM_CALCULATION_CONFIG_OPTIONS.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/NODE_RESPONSE_CHECKSUM_VALIDATION_CONFIG_OPTIONS.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/configuration.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/constants.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/flexibleChecksumsInputMiddleware.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/flexibleChecksumsMiddleware.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/flexibleChecksumsResponseMiddleware.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/getChecksum.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/getChecksumAlgorithmForRequest.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/getChecksumAlgorithmListForResponse.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/getChecksumLocationName.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/getFlexibleChecksumsPlugin.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/hasHeader.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/hasHeaderWithPrefix.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/index.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/isChecksumWithPartNumber.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/isStreaming.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/resolveFlexibleChecksumsConfig.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/selectChecksumAlgorithmFunction.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/stringHasher.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/stringUnionSelector.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/types.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/validateChecksumFromResponse.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/md5/index.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/sha/index.browser.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/sha/index.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/sha/sha1/Sha1Js.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/sha/sha1/Sha1Node.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-es/submodules/sha/sha1/Sha1WebCrypto.js
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/index.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/crc/crc32c/Crc32cJs.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/crc/crc32c/Crc32cNode.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/crc/crc64-nvme/Crc64Nvme.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/crc/crc64-nvme/Crc64NvmeJs.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/crc/crc64-nvme/crc64-nvme-crt-container.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/crc/index.browser.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/crc/index.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/NODE_REQUEST_CHECKSUM_CALCULATION_CONFIG_OPTIONS.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/NODE_RESPONSE_CHECKSUM_VALIDATION_CONFIG_OPTIONS.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/configuration.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/constants.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/flexibleChecksumsInputMiddleware.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/flexibleChecksumsMiddleware.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/flexibleChecksumsResponseMiddleware.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/getChecksum.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/getChecksumAlgorithmForRequest.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/getChecksumAlgorithmListForResponse.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/getChecksumLocationName.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/getFlexibleChecksumsPlugin.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/hasHeader.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/hasHeaderWithPrefix.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/index.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/isChecksumWithPartNumber.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/isStreaming.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/resolveFlexibleChecksumsConfig.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/selectChecksumAlgorithmFunction.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/stringHasher.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/stringUnionSelector.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/types.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/flexible-checksums/validateChecksumFromResponse.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/md5/index.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/sha/index.browser.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/sha/index.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/sha/sha1/Sha1Js.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/sha/sha1/Sha1Node.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/submodules/sha/sha1/Sha1WebCrypto.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/index.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/crc/crc32c/Crc32cJs.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/crc/crc32c/Crc32cNode.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/crc/crc64-nvme/Crc64Nvme.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/crc/crc64-nvme/Crc64NvmeJs.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/crc/crc64-nvme/crc64-nvme-crt-container.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/crc/index.browser.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/crc/index.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/NODE_REQUEST_CHECKSUM_CALCULATION_CONFIG_OPTIONS.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/NODE_RESPONSE_CHECKSUM_VALIDATION_CONFIG_OPTIONS.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/configuration.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/constants.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/flexibleChecksumsInputMiddleware.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/flexibleChecksumsMiddleware.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/flexibleChecksumsResponseMiddleware.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/getChecksum.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/getChecksumAlgorithmForRequest.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/getChecksumAlgorithmListForResponse.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/getChecksumLocationName.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/getFlexibleChecksumsPlugin.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/hasHeader.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/hasHeaderWithPrefix.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/index.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/isChecksumWithPartNumber.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/isStreaming.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/resolveFlexibleChecksumsConfig.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/selectChecksumAlgorithmFunction.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/stringHasher.d.ts
D	node_modules/.pnpm/@aws-sdk+checksums@3.1000.28/node_modules/@aws-sdk/checksums/dist-types/ts3.4/submodules/flexible-checksums/stringUnionSelector.d.ts

### PR 17

Commits unique to the historical head:
- `281c9f22` Route client and administrator sign-in through existing access checks
- `9b1719f8` Redesign client and administrator sign-in

Changed paths relative to main:
M	client/src/App.tsx
M	client/src/pages/Auth.tsx

### PR 18

Commits unique to the historical head:
- `46c04c5a` d1: add validated initial schema draft converted from Supabase migrations

Changed paths relative to main:
A	database/migrations/d1/0001_initial_schema.sql

### PR 19

Commits unique to the historical head:
- `38c3b9a2` docs: add manual workflow push runbook
- `bba29569` ci: stage hardened deploy-workers.yml as text for manual workflow push
- `22f5e854` docs: record CI acceptance-hardening rules and current permission blocker

Changed paths relative to main:
A	infra-notes/ci-hardening/MANUAL_PUSH.md
A	infra-notes/ci-hardening/acceptance-checks.md
A	infra-notes/ci-hardening/deploy-workers.yml.txt

### PR 20

Commits unique to the historical head:
- `bb6db74d` Register the official Scrapy MCP server

Changed paths relative to main:
A	.mcp.json

### PR 21

Commits unique to the historical head:
- `7c12c81e` Update references to reconciled Supabase migrations
- `e2e2da22` Remove the Supabase policy granting all authenticated users read access to AI audits
- `c58fcd73` Align Supabase migration filenames with production history

Changed paths relative to main:
M	client/src/guest-reviewer-security.test.ts
M	client/src/provider-registry-security.test.ts
M	database/migrations/d1/0001_initial_schema.sql
M	docs/END_TO_END_SETUP_DEPLOYMENT.md
A	supabase/migrations/20260817030157_secure_affidavit_auth_rls.sql
A	supabase/migrations/20260817072833_harden_affidavit_rls_no_data_loss.sql
R100	supabase/migrations/20260819999999_preserve_legacy_affidavit_sections.sql	supabase/migrations/20260820115737_preserve_legacy_affidavit_sections.sql
R100	supabase/migrations/20260820000000_case_portal_security.sql	supabase/migrations/20260820115742_case_portal_security.sql
R100	supabase/migrations/20260820000001_case_portal_post_hardening.sql	supabase/migrations/20260820115747_case_portal_post_hardening.sql
R100	supabase/migrations/20260820000002_case_portal_advisor_hardening.sql	supabase/migrations/20260820115842_case_portal_advisor_hardening.sql
R100	supabase/migrations/20260820000003_portal_control_center.sql	supabase/migrations/20260820131044_portal_control_center.sql
R100	supabase/migrations/20260820000004_portal_publication_ack_hardening.sql	supabase/migrations/20260820131135_portal_publication_ack_hardening.sql
R100	supabase/migrations/20260820000005_guest_reviewer_security_correction.sql	supabase/migrations/20260820132123_guest_reviewer_security_correction.sql
R100	supabase/migrations/20260820000006_ai_knowledge_foundation.sql	supabase/migrations/20260820132128_ai_knowledge_foundation.sql
R100	supabase/migrations/20260820000007_permission_rpc_only.sql	supabase/migrations/20260820132322_permission_rpc_only.sql
R100	supabase/migrations/20260820000008_ai_provider_registry.sql	supabase/migrations/20260820144950_ai_provider_registry.sql
R100	supabase/migrations/20260820000009_provider_registry_api_only.sql	supabase/migrations/20260820145153_provider_registry_api_only.sql

### PR 22

Commits unique to the historical head:
- `e0bdbcfa` Add portal profile menu and permission-gated copilot launcher

Changed paths relative to main:
M	client/src/components/PortalShell.tsx

### PR 23

Commits unique to the historical head:
- `7850a8ad` Add manual Master Runner smoke workflow

Changed paths relative to main:
A	.github/workflows/runner-smoke.yml
