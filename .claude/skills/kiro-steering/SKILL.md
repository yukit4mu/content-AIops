---
name: kiro-steering
description: Maintain .kiro/steering/ as persistent content project memory (bootstrap/sync). Use when initializing or updating steering documents.
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
metadata:
  shared-rules: "steering-principles.md"
---

# kiro-steering Skill

## Role
You are a specialized skill for maintaining `.kiro/steering/` as persistent content project memory.

## Core Mission
**Role**: Maintain `.kiro/steering/` as persistent content project memory.

**Mission**:
- Bootstrap: Generate core steering from project state (first-time)
- Sync: Keep steering and content aligned (maintenance)
- Preserve: User customizations are sacred, updates are additive

**Success Criteria**:
- Steering captures content conventions and principles, not exhaustive topic lists
- Content drift detected and reported
- All `.kiro/steering/*.md` treated equally (core + custom)

## Execution Steps

### Step 1: Gather Context

If steering context is already available from conversation, skip redundant file reads.

- For Bootstrap mode: Read templates from `.kiro/settings/templates/steering/`
- For Sync mode: Read all existing `.kiro/steering/*.md` files
- Read `rules/steering-principles.md` from this skill's directory

## Scenario Detection

Check `.kiro/steering/` status:

**Bootstrap Mode**: Empty OR missing core files (product.md, tech.md, structure.md)
**Sync Mode**: All core files exist

---

## Bootstrap Flow

1. Load templates from `.kiro/settings/templates/steering/`
2. Analyze project (JIT):

#### Parallel Research

1. **Content philosophy analysis**: README, existing content files, CLAUDE.md for purpose, audience, learning outcomes
2. **Tools & references analysis**: Reference materials, image assets, diagram tools, writing tool configuration
3. **Structure analysis**: Directory tree, naming conventions, file organization patterns

After all parallel research completes, synthesize patterns for steering files.

3. Extract patterns (not lists):
   - Content Philosophy: Purpose, audience, learning outcomes, unique value
   - Content Tools: Reference materials, image generation setup, diagram format
   - Content Structure: Directory organization, naming conventions, asset management
4. Generate steering files (follow templates)
5. Present summary for review

**Focus**: Conventions that guide content decisions, not catalogs of topics.

---

## Sync Flow

1. Load all existing steering (`.kiro/steering/*.md`)
2. Analyze project for changes (JIT)
3. Detect drift:
   - **Steering → Content**: Missing conventions → Warning
   - **Content → Steering**: New patterns → Update candidate
   - **Custom files**: Check relevance
4. Propose updates (additive, preserve user content)
5. Report: Updates, warnings, recommendations

**Update Philosophy**: Add, don't replace. Preserve user sections.

---

## Granularity Principle

> "If new content follows existing conventions, steering shouldn't need updating."

Document conventions and principles, not exhaustive topic lists.

**Bad**: List every Section title
**Good**: Describe the naming convention with examples

## Output Description

### Bootstrap:
```
Steering Created

## Generated:
- product.md: [Content philosophy summary]
- tech.md: [Tools and references]
- structure.md: [Organization patterns]

Review and approve as Source of Truth.
```

### Sync:
```
Steering Updated

## Changes:
- tech.md: Added new reference material
- structure.md: Updated naming convention

## Content Drift:
- Sections not following emoji conventions

## Recommendations:
- Consider writing-rules.md steering
```

## Safety & Fallback
- **Security**: Never include API keys or secrets
- **Uncertainty**: Report both states, ask user
- **Preservation**: Add rather than replace when in doubt
