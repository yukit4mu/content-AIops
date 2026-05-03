---
name: kiro-check-updates
description: |
  Compare deliverables against reference materials (official docs, changelogs, books, etc.) and report sections that need updating.
  Run periodically to maintain content freshness. Does not auto-fix — reports only.
argument-hint: "[scope (optional - defaults to full check)]"
---

# kiro-check-updates - Reference Material Freshness Check

Compare deliverables against their reference materials and report sections that require updating. No auto-fixes — report only.

**Input**: $ARGUMENTS

**Scope rule**: When a scope is specified, check only that range. When omitted, check all deliverables. Scope interpretation follows the same rules as `kiro-impl`.

**Prerequisite**: Reference materials listed in the spec's design or requirements documents serve as the comparison baseline. Only check deliverables that already exist.

## Step 1: Fetch Reference Sources

Identify reference materials from the spec documents (requirements.md, design.md) and fetch them **in parallel**:

- **Local file paths**: Read via the Read tool (check latest state of referenced code/configs)
- **URLs**: Fetch via WebFetch (official docs, changelogs, API references, etc.)
- **Non-URL sources** (books, papers, etc.): Search via WebSearch for latest editions, errata, and revision info

If WebFetch fails for a URL, record the failed URL and reason, then continue with successfully fetched sources.

## Step 2: Diff Check Against References

Compare fetched information against spec documents and deliverables:

- **Content changes**: Sections where the deliverable's description has become outdated
- **New additions**: Content present in reference materials but missing from deliverables → candidates for addition to existing sections or new sections
- **Removals / merges**: Content removed from reference materials
- **Breaking changes**: Changes that make existing explanations incorrect (report with highest priority)

## Step 3: Reference URL Validity Check

For reference materials with URLs:
- Check for broken links and redirects
- Report any URL changes

## Step 4: Report

Report the following:

```markdown
## Freshness Check Report

**Date**: YYYY-MM-DD
**Scope**: [checked scope]

### Source Fetch Status

| Source | Status | Notes |
|--------|--------|-------|
| [source name] | OK / FAILED / REDIRECTED | [details] |

### Breaking Changes

| # | Severity | Section | Description | Reference |
|---|----------|---------|-------------|-----------|
| 1 | [severity] | [section] | [what changed] | [source] |

### Unreflected Changes

| # | Severity | Section | Description | Reference |
|---|----------|---------|-------------|-----------|

### Reference Status

| Source | Current State | Action Needed |
|--------|--------------|---------------|

### Recommended Actions

1. [action with priority]
```

Severity levels:
- **CRITICAL**: Existing explanation becomes incorrect (breaking change)
- **IMPORTANT**: Major change that should be reflected
- **MINOR**: Minor improvement or addition

## Maintenance Cadence

- For online reference materials: run `/kiro-check-updates` **monthly**. Run immediately on major upstream updates
- Breaking changes → immediately fix via implementation workflow
- Structural changes needed → re-run spec setup/design phase
