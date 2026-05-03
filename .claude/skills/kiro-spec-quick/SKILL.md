---
name: kiro-spec-quick
description: Quick content spec generation with interactive or automatic mode
allowed-tools: Read, Skill, Bash, Write, Glob, Agent
argument-hint: <content-description> [--auto]
---

# Quick Content Spec Generator

<instructions>
## CRITICAL: Automatic Mode Execution Rules

**If `--auto` flag is present in `$ARGUMENTS`, you are in AUTOMATIC MODE.**

In Automatic Mode:
- Execute ALL 4 phases in a continuous loop without stopping
- Display progress after each phase
- IGNORE any "Next Step" messages from Phase 2-4
- After Phase 4, run the final sanity review before exiting

---

## Core Task
Execute 4 content spec phases sequentially. In automatic mode, execute all without stopping. In interactive mode, prompt for approval between phases.

## Execution Steps

### Step 1: Parse Arguments and Initialize

Parse `$ARGUMENTS`:
- If contains `--auto`: **Automatic Mode**
- Otherwise: **Interactive Mode**
- Extract description (remove `--auto` flag if present)

### Step 2: Execute Phase Loop

#### Phase 1: Initialize Content Spec (Direct Implementation)

1. Check for brief.md, generate content name, check uniqueness
2. Create directory, initialize from templates (content-spec.json, requirements.md)
3. Output: "Phase 1/4 complete: Content spec initialized"

#### Phase 2: Generate Content Requirements

Invoke `/kiro-spec-requirements {content-name}` via Skill tool.
Output: "Phase 2/4 complete: Content requirements generated"

#### Phase 3: Generate Content Design

Invoke `/kiro-spec-design {content-name} -y` via Skill tool.
Output: "Phase 3/4 complete: Content design generated"

#### Phase 4: Generate Writing Tasks

Invoke `/kiro-spec-tasks {content-name} -y` via Skill tool.
Output: "Phase 4/4 complete: Writing tasks generated"

#### Final Sanity Review

- Review requirements.md, design.md, tasks.md for coherence
- Check: Do requirements, structure, and tasks tell a coherent story?
- If contradiction found → stop and report
- If passed → output completion summary

### Final Output

```
Quick Content Spec Complete!

Generated Files:
- specs/{content}/content-spec.json
- specs/{content}/requirements.md ({X} learning objectives)
- specs/{content}/design.md ({Y} Chapters, {Z} Sections)
- specs/{content}/tasks.md ({N} writing tasks)

Skipped: /kiro-validate-gap, /kiro-validate-design

Next Steps:
1. Review generated specs (especially design.md structure)
2. Optional: /kiro-validate-design {content}
3. Start writing: /kiro-impl {content}
```
</instructions>

## Safety & Fallback
- **Phase failure**: Stop, show completed phases, suggest manual recovery
- **Sanity review failure**: Report exact issue, suggest targeted follow-up
