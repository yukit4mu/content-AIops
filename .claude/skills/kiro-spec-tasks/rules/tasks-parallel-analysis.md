# Parallel Task Analysis Rules

## Purpose
Provide a consistent way to identify content writing tasks that can be safely executed in parallel while generating `tasks.md`.

## When to Mark (P)

A content task may be marked `(P)` when ALL of the following are true:

1. **No content dependency**: The Section does not depend on concepts introduced in another pending Section
2. **No shared state**: The task does not modify files that another parallel task also modifies
3. **No sequential prerequisite**: The task does not require review or approval of another pending task's output
4. **Foundation complete**: All prerequisite Sections (per `Depends` field) are already completed or in an earlier wave
5. **Non-overlapping boundary**: The task's `_Boundary:_` scope does not overlap with any other parallel task's boundary

## Common Patterns

### Safe for Parallel
- Independent Sections in different Chapters (no cross-references)
- Illustration tasks for different Sections (different output files)
- Sections within the same Chapter that have no mutual dependencies

### NOT Safe for Parallel
- A Section that references concepts from another pending Section
- Two Sections that share the same hands-on project state
- A Section and its dependent Section (Depends field)
- An illustration task and the Section it belongs to (illustration depends on written content)

## Quality Checklist

Before finalizing `(P)` markers:
- [ ] Each `(P)` task has been checked against all 5 conditions
- [ ] No two `(P)` tasks in the same wave modify the same file
- [ ] Connection text between parallel Sections can be written independently
- [ ] Terminology introduced in one `(P)` task is not needed by another `(P)` task
