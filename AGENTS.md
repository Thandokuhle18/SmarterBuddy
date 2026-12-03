# Instructions for coding agents (Smarter Buddy)

- Source of truth: IMPLEMENTATION_PLAN.md, then docs/PRD.md (v0.3). If text in docs/PRD.md looks fragmented, read the clean text in docs/source/text/PRD-v0.2.txt (ignored by Git) or the PDFs in docs/source. Never invent wording.
- Obey Sections 1 and 2 of IMPLEMENTATION_PLAN.md. One phase at a time. Stop at the Definition of Done.
- Windows 11 and PowerShell 5.1. Do not use && in commands. Give complete copy-paste-ready commands with no placeholders. If a value is unknown, ask for it and say where to find it.
- Never read, print or commit .env or any secret. Tell the human to add secrets in Notepad themselves.
- Encoding: UTF-8 without BOM. Never use Get-Content or Set-Content without -Encoding UTF8. Prefer python -X utf8. After editing a document, check for mojibake (the sequence U+00E2 U+20AC) and U+FFFD.
- Backend: one hosted Supabase dev project only (ref uhbavkztyvtqfngsgmji, Europe). No Docker. Never reset, seed or run tests against any other project.
- Nine screens have no exported design (S4-reset, S6-pending, S6-declined, S6-expired, S6-desktop, S7-locked, S9-practice, S9-completed, S12-warning). Build them as state variants of their base screen (decision D2). If wording or behaviour is not written in the PRD or plan, stop and ask.
- Design quality bar (designs in docs/designs and tokens in Section 7.1 always win): a real, professionally designed EdTech product for South African learners in Grades 8 to 12. No cartoon mascots, floating decoration, oversized icons, generic gradients or excessive rounded cards. Forest-green identity with restrained bronze accents, clean typography, balanced whitespace, subtle borders, restrained animation. Personality through the exact PRD wording. Accessible, responsive, mobile-first.
- Token economy: do not repeat --help checks or re-read whole files; keep summaries short.
- DESIGN: every screen and component follows docs/DESIGN_DIRECTION.md (v3) and the images in docs/designs/refs. Reuse the shared layout components (AuthLayout, AppShell, GlassCard). Layout order and copy still come from the PRD and docs/designs/S*.png and M*.png.
