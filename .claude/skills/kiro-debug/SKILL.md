---
name: kiro-debug
description: Investigate content failures using root-cause-first debugging. Use when a writer is blocked, review fails repeatedly, or content quality doesn't converge.
allowed-tools: Read, Bash, Grep, Glob, WebSearch, WebFetch
argument-hint: <failure-summary>
---

# kiro-debug

## Overview

This skill is for fresh-context root cause investigation of content issues. It combines content analysis, reference verification, and structural investigation. It is not a quick-fix generator.

## When to Use

- Writer reports `BLOCKED`
- Reviewer rejection repeats after remediation
- Content validation fails unexpectedly
- A Section appears to conflict with reference materials or design structure
- The same content issue survives more than one revision

## Inputs

Provide:
- Exact failure symptom or blocker statement
- Reviewer feedback if from review rejection
- The Section file content or summary
- Task brief: what was being written
- Spec file paths (`requirements.md`, `design.md`)
- Relevant `## Implementation Notes`

## Outputs

Return:
- `ROOT_CAUSE`
- `CATEGORY`
- `FIX_PLAN`
- `VERIFICATION`
- `NEXT_ACTION: RETRY_TASK | BLOCK_TASK | STOP_FOR_HUMAN`
- `CONFIDENCE: HIGH | MEDIUM | LOW`
- `NOTES`

Use the language specified in `content-spec.json`.

## Method

### 1. Read the Issue Carefully
Extract:
- Exact reviewer feedback or blocker statement
- Which specific parts of the content are problematic
- Whether this is a pattern or isolated issue

### 2. Inspect Content State
- Read the Section file
- Compare against design.md structure and writing rules
- Compare against requirements.md persona and goals
- Check connection flow with adjacent Sections
- Review existing Section files for consistency

### 3. Check Reference Materials
If web access is available:
- Verify reference URLs are still accessible
- Check for updated information
- Search for alternative references if current ones are insufficient

### 4. Classify the Root Cause
Use one category:
- `INACCURACY` — factually wrong information based on reference materials
- `STRUCTURE` — Section doesn't follow template or MECE structure is broken
- `CLARITY` — explanation is confusing, too abstract, or poorly ordered
- `SCOPE_DRIFT` — content covers topics outside its Section boundary
- `MISSING_CONTENT` — key concepts, steps, or explanations are absent
- `REFERENCE_OUTDATED` — reference material has changed since content was written
- `TEMPLATE_VIOLATION` — writing rules, emoji, or format not followed
- `DEPENDENCY_BROKEN` — prerequisite Section content changed or is missing
- `TOOLING` — image generation failed, file path issues, build problems

### 5. Determine Fixability
- Can the issue be fixed by editing this Section alone?
- Does it require changes to design.md or requirements.md?
- Does it require updating or replacing reference materials?
- Is the fix within the current task's boundary?

### 6. Determine Task Plan Validity
- Is the current task ordering still correct?
- Should this Section be split or merged?
- Are dependencies between Sections still valid?
- Is the problem actually in an upstream Section?

## Critical Rule

Do not propose a multi-fix shotgun approach. Identify the root cause first, then produce the smallest fix. If the problem is a design or requirements issue, say so directly.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Just rewrite the paragraph" | Rewriting without understanding the root cause creates rework. |
| "Add more explanation" | More words don't fix structural or accuracy issues. |
| "The reference is probably fine" | Reference verification often reveals the shortest path to root cause. |
| "The design is probably wrong, I'll adapt" | Design conflicts must be surfaced, not silently worked around. |

## Output Format

```md
## Debug Report
- ROOT_CAUSE: <1-2 sentence root cause>
- CATEGORY: INACCURACY | STRUCTURE | CLARITY | SCOPE_DRIFT | MISSING_CONTENT | REFERENCE_OUTDATED | TEMPLATE_VIOLATION | DEPENDENCY_BROKEN | TOOLING
- FIX_PLAN:
  1. <specific action>
  2. <specific action>
- VERIFICATION: <how to confirm the fix>
- NEXT_ACTION: RETRY_TASK | BLOCK_TASK | STOP_FOR_HUMAN
- CONFIDENCE: HIGH | MEDIUM | LOW
- NOTES: <context the next writer should know>
```
