---
name: kiro-spec-tasks
description: Generate content writing tasks from requirements and design. Use when creating actionable task lists for content creation.
allowed-tools: Read, Write, Edit, Glob, Grep, Agent
argument-hint: <content-name> [-y] [--sequential]
metadata:
  shared-rules: "content-tasks-generation.md, tasks-parallel-analysis.md"
---

# kiro-spec-tasks Skill

## Core Mission
- **Success Criteria**:
  - All learning objectives mapped to specific writing tasks
  - Tasks properly scoped (one Section or one image per task)
  - Clear task progression with proper hierarchy
  - Dependencies between Sections respected
  - Sanity review confirms task graph is executable

## Execution Steps

### Step 1: Gather Context

If context is already available, skip redundant reads.
Otherwise:
- `.kiro/specs/{content}/content-spec.json`, `requirements.md`, `design.md`
- `.kiro/specs/{content}/tasks.md` (if exists, for merge mode)
- Core steering context

**Validate approvals**: Auto-approve with `-y` or verify both requirements and design approved.

### Step 2: Generate Writing Tasks

- Read `rules/content-tasks-generation.md` for principles
- Read `rules/tasks-parallel-analysis.md` for parallel analysis
- Read `.kiro/settings/templates/specs/tasks.md` for format

**Generate task list**:
- Use language specified in content-spec.json
- Map all learning objectives to tasks
- Task types: Write (new Section), Update (existing Section), Illustrate (image), Review (quality)
- Each task includes: target Section, type, goal, references, dependencies
- Apply `(P)` markers for independent Sections (unless `--sequential`)
- Annotate each task with `_Boundary:_` (which Section/Chapter it covers)

### Step 3: Review Task Plan

- Run task plan review gate
- Verify: every learning objective mapped, every Section has a task, dependencies valid
- Max 2 repair passes
- If requirements/design gap found, stop and return

### Step 3.5: Task-Graph Sanity Review

- Spawn fresh review subagent if available
- Check: hidden prerequisites, ordering mistakes, boundary overlap, tasks too vague
- Return: PASS / NEEDS_FIXES / RETURN_TO_DESIGN

### Step 4: Finalize

- Write `.kiro/specs/{content}/tasks.md`
- Update content-spec.json: phase, approvals, timestamp
- Handle approval (interactive or auto with `-y`)

## Critical Constraints
- **Task types**: Write, Update, Illustrate, Review — each produces a verifiable deliverable
- **Boundary annotations**: Required — `_Boundary: Section X-Y_` or `_Boundary: Chapter X_`
- **Observable completion**: Each task states what "done" looks like (file exists, template followed, checks pass)
- **No implicit prerequisites**: If a Section depends on another, the dependency task must come first

## Output Description
1. **Status**: Confirm tasks generated
2. **Task Summary**: X major tasks, Y sub-tasks, all objectives covered
3. **Quality**: Review gate passed, sanity review passed
4. **Next Action**: `/kiro-impl {content}` or review tasks first

## Safety & Fallback
- **Requirements/Design Not Approved**: Stop, suggest `-y`
- **Missing Files**: Stop, suggest completing previous phases
- **Spec Gap Found**: Stop, return to design
