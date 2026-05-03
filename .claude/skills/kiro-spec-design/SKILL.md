---
name: kiro-spec-design
description: Generate content structure design translating requirements (WHAT) into MECE structure (HOW) with discovery process. Use when creating content structure from requirements.
allowed-tools: Read, Write, Edit, Grep, Glob, WebSearch, WebFetch, Agent
argument-hint: <content-name> [-y]
metadata:
  shared-rules: "content-design-principles.md, content-discovery-full.md, content-discovery-light.md, content-synthesis.md, content-design-review-gate.md"
---

# kiro-spec-design Skill

## Core Mission
- **Success Criteria**:
  - All learning objectives mapped to Sections with clear types and dependencies
  - 2-layer MECE structure (Chapter > Section) is complete and sound
  - Writing rules defined (tone, persona, terminology, templates)
  - Image plan created for Sections that need visual aids
  - Reference materials mapped to Sections

## Execution Steps

### Step 1: Gather Context

If steering/spec context is already available from conversation, skip redundant file reads.
Otherwise:
- `.kiro/specs/{content}/content-spec.json`, `requirements.md`, `design.md` (if exists)
- `.kiro/specs/{content}/research.md` (if exists, from gap analysis)
- Core steering context: content-philosophy, content-tools, content-structure
- `.kiro/settings/templates/specs/design.md` for structure template
- Read `rules/content-design-principles.md` for design principles

**Validate requirements approval** (auto-approve with `-y` flag or verify).

### Step 2: Discovery & Analysis

1. **Classify Content Type**:
   - **New Content** (greenfield) → Full discovery
   - **Extension** (adding to existing) → Light discovery
   - **Simple Addition** (minor topic) → Minimal discovery

2. **Execute Discovery**:

   **For New/Complex Content**:
   - Read and execute `rules/content-discovery-full.md`
   - Research reference materials, audience needs, existing content landscape
   - Dispatch subagents for reference material deep analysis and audience research

   **For Extensions**:
   - Read and execute `rules/content-discovery-light.md`
   - Focus on existing structure, reference freshness, integration points

3. **Retain findings** for synthesis

### Step 3: Synthesis

- Read and apply `rules/content-synthesis.md`
- Structure optimization, hands-on integration, image planning
- Execute in main context (needs full picture)

### Step 4: Generate Design Draft

Following the design template:

1. **Overview**: Purpose, audience, scope
2. **Structure Design**: Chapter > Section MECE decomposition
   - Each Section: title, type (Concept/Hands-on/Mixed), goal, dependencies
   - MECE validation (exhaustive, non-overlapping, consistent abstraction, 2-4 per level)
3. **Writing Rules**: Tone, persona, terminology table, emoji conventions, Section templates
4. **Image Plan**: Which Sections need `{{image: name}}`, with criteria justification
5. **Reference Material Mapping**: Which references map to which Sections
6. **Connection Design**: How each Section connects to the next

Keep as draft until review gate passes.

### Step 5: Review Design Draft

- Apply `rules/content-design-review-gate.md`
- Check MECE compliance, Section type appropriateness, dependency validity, writing rules completeness
- Max 2 repair passes
- If real requirements gap found, stop and return to requirements

### Step 6: Finalize

- Write `.kiro/specs/{content}/design.md` after review gate passes
- Write research.md with discovery findings
- Update content-spec.json metadata

## Output Description
1. **Status**: Confirm design.md generated
2. **Discovery Type**: Full/light/minimal
3. **Structure Summary**: X Chapters, Y Sections (Z Concept, W Hands-on, V Mixed)
4. **Review Gate**: Confirm passed
5. **Next Action**: `/kiro-spec-tasks {content}` or `/kiro-validate-design {content}`

## Safety & Fallback
- **Requirements Not Approved**: Stop, suggest `-y` flag
- **Missing Requirements**: Stop, suggest `/kiro-spec-requirements`
- **Spec Gap Found**: Stop, return to requirements
