---
name: kiro-verify-completion
description: Verify completion and success claims with fresh evidence. Use before claiming a Section is complete, a content fix works, or content is ready for GO.
allowed-tools: Read, Bash, Grep, Glob
argument-hint: <claim-type> <claim>
---

# kiro-verify-completion

## Overview

This skill prevents false completion claims. A Section, fix, or content piece is only complete when supported by fresh evidence that matches the scope of the claim.

## When to Use

- Before saying a Section is complete
- Before saying a content issue is fixed
- Before saying mechanical checks pass
- Before moving to the next task in autonomous execution
- Before reporting `GO` from content-level validation
- Before trusting another subagent's success report

## Inputs

Provide:
- The exact claim to verify
- Claim type:
  - `TASK` — "Section X-Y written and self-checked"
  - `FIX` — "Content issue resolved"
  - `MECHANICAL_CHECK` — "Writing rule checks pass"
  - `CONTENT_GO` — "Chapter/Content fully complete"
- Fresh evidence (file reads, Grep results)
- Relevant task IDs, requirement refs, design refs

For content-level claims:
- Requirements coverage status
- Design alignment status
- Cross-Section consistency status
- Image reference validity status

## Outputs

Return one of:
- `VERIFIED`
- `NOT_VERIFIED`
- `MANUAL_VERIFY_REQUIRED`

Also return: claim reviewed, evidence used, scope/evidence mismatch.

Use the language specified in `content-spec.json`.

## Gate Function

1. Identify the exact claim.
2. Identify the exact check that proves that claim.
3. Require fresh evidence from the current content state.
4. Check for missing coverage, skipped Sections, broken references.
5. Reject claims broader than the evidence.
6. If mandatory validation cannot be completed → `MANUAL_VERIFY_REQUIRED`.

## Claim-Specific Rules

### TASK
Require:
- Section file exists and follows template
- Self-check passes (mechanical checks clean)
- No unresolved findings from review

### FIX
Require:
- Evidence that the original issue is resolved
- No new issues introduced in the fix

### MECHANICAL_CHECK
Require:
- Actual Grep/search output showing clean results
- No inference from unrelated checks

### CONTENT_GO
Require:
- Writing rule compliance across all Sections
- Requirements coverage assessment
- Cross-Section consistency assessment
- Image reference validity (all {{image: name}} have files)
- Connection flow assessment
- Blocked tasks assessment

Writing rule compliance alone is not enough for `CONTENT_GO`.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "The subagent said it's done" | Reported success is not verification evidence. |
| "Checks passed earlier" | Fresh evidence only. |
| "The Section file exists" | Existence does not prove quality or completeness. |
| "All tasks are checked off" | `CONTENT_GO` also requires coverage, consistency, and design alignment. |

## Output Format

```md
## Verification Result
- STATUS: VERIFIED | NOT_VERIFIED | MANUAL_VERIFY_REQUIRED
- CLAIM_TYPE: TASK | FIX | MECHANICAL_CHECK | CONTENT_GO
- CLAIM: <exact claim>
- EVIDENCE: <check and result>
- GAPS: <scope/evidence mismatch or missing validation>
- NOTES: <next action if not verified>
```
