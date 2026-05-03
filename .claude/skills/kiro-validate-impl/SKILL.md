---
name: kiro-validate-impl
description: Validate content-level integration after all Sections are written. Checks cross-Section consistency, writing rule compliance, and overall coverage.
allowed-tools: Read, Bash, Grep, Glob, Agent
argument-hint: <content-name> [task-numbers]
---

# kiro-validate-impl Skill

## Role
Individual Sections have already been reviewed by the per-task reviewer during writing. Your job is to catch problems that only become visible when looking across all Sections together.

## Core Mission
- **Success Criteria**:
  - All tasks marked `[x]` in tasks.md
  - Writing rule compliance across all Sections (consistent tone, terminology, emoji usage)
  - Cross-Section flow works (connections between Sections are natural, terminology is consistent)
  - Requirements coverage is complete (all learning objectives addressed)
  - Design structure is reflected (Section types match, dependencies respected)
  - No orphaned content, conflicting explanations, or scope drift
  - Image references valid: all `{{image: name}}` have corresponding files in `assets/diagrams/output/`

## What This Skill Does NOT Do
Per-Section checks are the reviewer's responsibility during `/kiro-impl`. This skill does **not** re-check:
- Individual Section writing quality
- Single-Section design alignment
- Per-Section reference accuracy

This skill's main question is: when all written Sections are viewed together, do they form a coherent, consistent, complete whole?

## Execution Steps

### Step 1: Detect Validation Target

**If no arguments**: Scan `.kiro/specs/` for content with completed tasks `[x]`
**If content provided**: Detect all completed tasks in `.kiro/specs/{content}/tasks.md`
**If both content and tasks provided**: Validate specified tasks only

### Step 2: Gather Context

- Read content-spec.json, requirements.md, design.md, tasks.md
- Core steering: content-philosophy, content-tools, content-structure
- Read all written Section files

### Step 3: Execute Integration Validation

#### Subagent Dispatch (parallel)

Dispatch independent validation dimensions as subagents:

**Typical validation dimensions:**
- **Writing rule compliance**: Grep-based checks across all Sections (bold spacing, emoji, dash chars, etc.)
- **Requirements coverage**: Map every learning objective to written content
- **Design alignment**: Verify Chapter/Section structure matches design.md
- **Cross-Section consistency**: Terminology, tone, connection flow

#### Mechanical Checks

**A. Writing Rule Compliance (Full Sweep)**
- Run Grep-based checks across ALL Section files:
  - `**bold**` spacing issues
  - Bare code blocks without language annotation
  - Dash characters (——, —, –)
  - Undefined emoji
  - Missing 🎯 or ✨ sections
- If violations found → flag as Warning

**B. Incomplete Markers**
- Grep for TODO, TBD, FIXME across all Sections
- If found → flag as Warning

**C. Image Reference Validity**
- Extract all `{{image: name}}` references from content
- Verify each has a corresponding file in `assets/diagrams/output/`
- If missing files → flag as Critical

**D. Connection Flow**
- Read the last paragraph of each Section
- Verify connection text references the next Section's goal keywords from design.md
- If broken connections → flag as Warning

#### Judgment Checks

**E. Cross-Section Consistency**
- Terminology used consistently (same concept = same term everywhere)
- Tone consistent across Sections (same persona voice, same formality level)
- No conflicting explanations of the same concept
- Prerequisites referenced correctly between Sections

**F. Requirements Coverage Gaps**
- Map every learning objective (from requirements.md) to at least one Section
- Identify objectives not fully covered
- Identify objectives partially covered but not completely addressed

**G. Design Structure Alignment**
- Verify Chapter/Section hierarchy matches design.md
- Check Section types match (Concept Sections don't have 🏃, Hands-on have 📌 and ✅)
- Verify dependency order is respected in file organization

**H. Blocked Tasks & Notes**
- Check for tasks still marked `_Blocked:_`
- Review `## Implementation Notes` for unresolved cross-cutting issues

### Step 4: Generate Report

```
## Validation Report
- DECISION: GO | NO-GO | MANUAL_VERIFY_REQUIRED
- MECHANICAL_RESULTS:
  - Writing rules: COMPLIANT | <count> violations
  - Incomplete markers: CLEAN | <count> matches
  - Image references: VALID | <count> missing files
  - Connection flow: CONNECTED | <count> broken connections
- CONSISTENCY:
  - Terminology: <status>
  - Tone: <status>
  - Cross-Section conflicts: <findings>
- COVERAGE:
  - Requirements mapped: <X/Y objectives covered>
  - Coverage gaps: <list of uncovered objectives>
- DESIGN:
  - Structure match: <findings>
  - Section types: <compliance status>
  - Dependencies: <violations if any>
- BLOCKED_TASKS: <list and impact>
- REMEDIATION: <if NO-GO: specific steps to fix>
```

## Safety & Fallback
- **No Written Content Found**: "No completed Sections detected"
- **Missing Spec Files**: Stop with error
- **If GO**: Content validated and ready for publication
- **If NO-GO**: Address REMEDIATION items, re-run `/kiro-impl` for fixes
- **If MANUAL_VERIFY_REQUIRED**: Provide the exact missing validation step
