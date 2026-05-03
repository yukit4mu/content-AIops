# Content Creation with Spec-Driven Development

Kiro-style Spec-Driven Development adapted for content creation (educational materials, documentation, guides)

## Project Context

### Paths
- Steering: `.kiro/steering/`
- Specs: `.kiro/specs/`

### Steering vs Specification

**Steering** (`.kiro/steering/`) - Guide AI with project-wide content philosophy and conventions
**Specs** (`.kiro/specs/`) - Formalize the creation process for individual content units

### Active Specifications
- Check `.kiro/specs/` for active specifications
- Use `/kiro-spec-status [content]` to check progress

## Content Guidelines
- Think in English, generate responses in English. All Markdown content written to project files (e.g., requirements.md, design.md, tasks.md, research.md, validation reports) MUST be written in the target language configured for this specification (see spec.json.language).

## Minimal Workflow
- Phase 0 (optional): `/kiro-steering`, `/kiro-steering-custom`
- Discovery: `/kiro-discovery "content idea"` — determines action path, writes brief.md + roadmap.md for multi-spec projects
- Phase 1 (Content Specification):
  - Single spec: `/kiro-spec-quick {content} [--auto]` or step by step:
    - `/kiro-spec-init "description"`
    - `/kiro-spec-requirements {content}` — WHO/WHY/WHAT, learning objectives
    - `/kiro-validate-gap {content}` (optional: for existing content)
    - `/kiro-spec-design {content} [-y]` — MECE structure (Chapter > Section), writing rules
    - `/kiro-validate-design {content}` (optional: structure review)
    - `/kiro-spec-tasks {content} [-y]` — writing tasks
  - Multi-spec: `/kiro-spec-batch` — creates all specs from roadmap.md in parallel by dependency wave
- Phase 2 (Writing): `/kiro-impl {content} [tasks]`
  - Without task numbers: autonomous mode (subagent per task + independent review + final validation)
  - With task numbers: manual mode (selected tasks in main context, still reviewer-gated before completion)
- Image generation: `/kiro-illustrate <scope|scan|generate> [target]` — generate conceptual diagrams with Gemini Pro, insert `{{image: name}}` references into content. Images stored in `assets/diagrams/output/`
- Freshness check: `/kiro-check-updates [scope]` — compare deliverables against reference materials, report outdated sections. Report only, no auto-fix
- Progress check: `/kiro-spec-status {content}` (use anytime)

## Skills Structure
Skills are located in `.claude/skills/kiro-*/SKILL.md`
- Each skill is a directory with a `SKILL.md` file
- Skills run inline with access to conversation context
- Skills may delegate parallel research to subagents for efficiency
- Additional files (templates, examples) can be added to skill directories

### Specification Skills
- `kiro-discovery` — determines action path, writes brief.md + roadmap.md
- `kiro-spec-init` — initialize a new content specification
- `kiro-spec-requirements` — generate content requirements (WHO/WHY/WHAT, learning objectives)
- `kiro-spec-design` — generate content structure design (MECE Chapter > Section decomposition, writing rules)
- `kiro-spec-tasks` — generate writing tasks from requirements and design
- `kiro-spec-quick` — quick spec generation (interactive or automatic mode)
- `kiro-spec-batch` — batch spec creation from roadmap.md by dependency wave
- `kiro-spec-status` — show specification status and progress

### Validation Skills
- `kiro-validate-gap` — analyze gap between requirements and existing content
- `kiro-validate-design` — interactive content structure quality review
- `kiro-validate-impl` — validate content-level integration after all tasks are written
- `kiro-verify-completion` — fresh-evidence gate before success or completion claims

### Writing Skills
- `kiro-impl` — execute writing tasks (autonomous or manual mode)
- `kiro-review` — task-local adversarial review protocol used by reviewer subagents
- `kiro-debug` — root-cause-first debug protocol used by debugger subagents

### Content-Specific Skills
- `kiro-illustrate` — conceptual diagram generation with Gemini Pro (scan / generate / full)
- `kiro-check-updates` — reference material freshness check (report only)

### Project Skills
- `kiro-steering` — maintain .kiro/steering/ as persistent project memory (bootstrap/sync)
- `kiro-steering-custom` — create custom steering documents for specialized contexts

- **If there is even a 1% chance a skill applies to the current task, invoke it.** Do not skip skills because the task seems simple.

## Content Rules
- Phase-based approval workflow: Requirements → Design → Tasks → Writing
- Human review required each phase; use `-y` only for intentional fast-track
- Keep steering current and verify alignment with `/kiro-spec-status`
- Follow the user's instructions precisely, and within that scope act autonomously: gather the necessary context and complete the requested work end-to-end in this run, asking questions only when essential information is missing or the instructions are critically ambiguous.

## Steering Configuration
- Load entire `.kiro/steering/` as project memory
- Default files: `product.md`, `tech.md`, `structure.md`
- Custom files are supported (managed via `/kiro-steering-custom`)
