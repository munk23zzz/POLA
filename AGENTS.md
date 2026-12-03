# POLA project guidance

Primary source: docs/resources/POLA_Proposal_Hackvidia_11_V4.docx. Supporting source: docs/resources/POLA_Proposal_Master_Lengkap_Revisi_Final_2_Desember_2026.pdf. Current implementation specification: docs/PRD-FRONTEND-V4.md and docs/FEATURE-MATRIX-V4.md. This is a reporting and complaint-management platform for violence/bullying, not a creative project manager.

Keep reporter routes under /user and staff routes under /admin, with independent navigation. State is demo-only and held in memory; do not silently persist sensitive reports or add external AI/network integrations. AI, evidence verification and authorization must never be presented as real production services in this prototype.

For UI polish, read .agents/skills/emil-design-eng/SKILL.md. For adding purposeful motion, read .agents/skills/animate/SKILL.md and its relevant recipes. These project-local skills are pinned MIT-licensed third-party guidance, subordinate to explicit user instructions and the POLA brief. Preserve source/license files when redistributing. Avoid decorative motion on narratives, urgent exits, repeated keyboard interactions or reading surfaces. Respect reduced motion.

Use npm run build, npm test and relevant Playwright tests to validate changes. Preserve user work. Update docs/UI-UX-AUDIT.md when a feature's scope or evidence changes. Keep UX claims separate from backend security guarantees.
