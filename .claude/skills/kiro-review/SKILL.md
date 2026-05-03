---
name: kiro-review
description: Review written content against approved specs, task boundaries, and quality evidence. Use after a writer finishes a task, after remediation, or before accepting a task as complete.
allowed-tools: Read, Bash, Grep, Glob
argument-hint: <task-id>
---

# kiro-review

## Overview

This skill performs task-local adversarial review for content. It verifies that written content is real, complete, bounded, aligned with approved requirements and design, and supported by mechanical verification evidence.

## When to Use

- After a writer reports `READY_FOR_REVIEW`
- After remediation for a rejected review
- Before marking a task `[x]`
- Before accepting a task into content-level validation

## Inputs

Provide:
- Task ID and exact task text from `tasks.md`
- Relevant requirement section numbers (learning objectives)
- Relevant design section numbers (structure, writing rules)
- Spec file paths (`requirements.md`, `design.md`, optionally `tasks.md`)
- The writer's status report
- The task `_Boundary:_` scope
- Relevant steering excerpts when applicable
- Relevant `## Implementation Notes` entries

## Outputs

Return one of:
- `APPROVED`
- `REJECTED`

Also return: mechanical results, findings with severity, required remediation, one-sentence summary.

Use the language specified in `content-spec.json`.

## First Action

Read the actual Section file. Do not trust the writer's report as source of truth.

## Core Principle

Read the spec yourself. Read the content yourself. Verify mechanically where possible. Reject on concrete failures rather than interpretive optimism.

## Mechanical Checks

### 1. Writing Rule Compliance
Run Grep-based checks on content files:
- `**bold**` followed by no space (including full-width `（`)
- Bare code blocks without language annotation (` ``` ` alone)
- Dash characters (`——`, `—`, `–`)
- Undefined emoji (only allow: 🎯✨💡⚠️📝🔑🏃🧠📌📖✅)
- Absolute paths (`/Users/`, `/home/`)
- Missing `## 🎯` or `## ✨` sections
- Prerequisites (`📝 **前提知識**`) for Sections with `Depends` field
- Connection text keyword coverage: does the end text contain the next Section's goal keywords?

### 2. No Incomplete Markers
- Check for `TBD`, `TODO`, `FIXME` in the Section file
- Reject if new markers introduced without explicit justification

### 3. No Sensitive Data
- Check for API keys, passwords, real credentials in examples
- Reject if concrete sensitive patterns found

### 4. Boundary Respect
- Compare content topics against the task `_Boundary:_` scope
- Reject if content drifts into adjacent Sections' territory

### 5. Reference Evidence
- Verify writer's status report includes `REFERENCES_CONSULTED`
- Reject if no references were consulted for content that requires them

### 6. Structural Block Validation
- Code/config/command blocks have appropriate language annotations
- File paths and identifiers referenced in content exist or are clearly marked as examples
- Entity names match their source of truth
- Simplified excerpts are noted as such

## Judgment Checks

### 7. Reality Check
- Content is substantive, not placeholder text, thin summary, or boilerplate
- Section contains enough depth for the stated learning objectives

### 8. Learning Objective Coverage
- All 🎯 objectives listed at the Section top are addressed in the body
- No objective is mentioned but not actually taught

### 9. Requirements Alignment
- Content matches the persona, concept, and goals from `requirements.md`
- Tone and depth are appropriate for the stated audience

### 10. Design Alignment
- Section follows its type template (Concept/Hands-on/Mixed)
- Heading structure matches design conventions
- Writing rules (terminology, emoji, persona) are followed

### 10.5 Boundary Audit
- Content doesn't quietly absorb adjacent Section topics
- No unexplained overlap with other Sections

### 11. Connection Quality
- Section-end connection text naturally bridges to the next Section
- Connection contains the next Section's goal keywords from design.md
- Chapter-end Sections include Chapter-level reflection

### 12. Stumbling Point Coverage
- Common misconceptions and errors are addressed with ⚠️
- Anticipated reader confusion points are preemptively clarified

### 13. Structural Block Validation
(Detailed in Mechanical Check #6)

### 14. Procedural Reproducibility
For Hands-on and Mixed Sections:
- Each step's post-conditions match the next step's pre-conditions
- Instructions produce expected results given the current state
- Pre-conditions are explicitly stated (📌 checklist)
- Side-effect cleanup steps are included

## Severity Model

- `Critical`: Wrong information, missing learning objectives, scope violation
- `Important`: Required fixes before acceptance
- `Suggestion`: Non-blocking improvements
- `FYI`: Informational notes

## Stop / Escalate

Escalate when:
- The approved spec is ambiguous in a content-critical way
- The design structure conflicts with what the reference materials support
- Required references cannot be accessed
- Content only works by violating the approved scope

## Output Format

```md
## Review Verdict
- VERDICT: APPROVED | REJECTED
- TASK: <task-id>
- MECHANICAL_RESULTS:
  - Writing rules: COMPLIANT | <violations>
  - Incomplete markers: CLEAN | <count>
  - Sensitive data: CLEAN | <findings>
  - Boundary: WITHIN | <drift areas>
  - References: EVIDENCED | MISSING
  - Structural blocks: VALID | <issues>
  - Connection flow: CONNECTED | <broken keywords>
- FINDINGS:
  1. <specific finding with Section/spec refs>
- REMEDIATION: <mandatory if REJECTED>
- SUMMARY: <one sentence>
```
