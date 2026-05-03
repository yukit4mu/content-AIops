---
name: kiro-impl
description: Write content based on approved tasks. Runs all pending tasks autonomously via subagent dispatch, or selected tasks manually.
disable-model-invocation: true
allowed-tools: Read, Write, Edit, MultiEdit, Bash, Glob, Grep, Agent, WebSearch, WebFetch
argument-hint: <content-name> [task-numbers]
---

# kiro-impl Skill

## Role
You operate in two modes:
- **Autonomous mode** (no task numbers): Dispatch a fresh subagent per task, with independent review after each
- **Manual mode** (task numbers provided): Execute selected tasks directly in the main context

## Core Mission
- **Success Criteria**:
  - Content written following design.md structure and writing rules
  - Reference materials consulted fresh (not from memory)
  - Self-check passes (mechanical + design alignment + reference accuracy)
  - Independent reviewer approves each task before completion
  - Tasks marked as completed in tasks.md

## Execution Steps

### Step 1: Gather Context

If context is already available, skip redundant reads.
Otherwise:
- `.kiro/specs/{content}/content-spec.json`, `requirements.md`, `design.md`, `tasks.md`
- Core steering: content-philosophy, content-tools, content-structure
- Writing rules from design.md

#### Preflight

**Validate approvals**: Verify tasks are approved in content-spec.json.

**Establish baseline**: Run `git status --porcelain` for pre-existing changes.

### Step 1.5: Alignment Check

Present to the user:
- **Scope summary**: Which tasks will be executed and in what order
- **Experience design**: What the content should look/feel like when done
- **Key decisions**: Ambiguities or judgment calls from context gathering
- **Open questions**: Anything needing user input

**Wait for confirmation** before proceeding.

### Step 2: Select Tasks & Determine Mode

- Extract content name from first argument
- If task numbers provided: **manual mode**
- If no task numbers: **autonomous mode** (all pending tasks)
- Build task queue, check dependencies, skip blocked tasks

### Step 3: Execute Writing

#### Autonomous Mode (subagent dispatch)

**One sub-task per iteration.** Re-read tasks.md at each iteration start.

For each task:

**a) Dispatch writer subagent**:
- Read `templates/writer-prompt.md`
- Include: task description, Section scope, reference materials, writing rules, previous learnings

**b) Handle writer status**:
- **READY_FOR_REVIEW** → proceed to review
- **BLOCKED** → dispatch debug subagent
- **NEEDS_CONTEXT** → re-dispatch with additional context

**c) Dispatch reviewer subagent**:
- Read `templates/content-reviewer-prompt.md`
- Reviewer applies `kiro-review` protocol for content

**d) Handle reviewer verdict**:
- **APPROVED** → apply `kiro-verify-completion`, mark task `[x]`, selective git commit
- **REJECTED (round 1-2)** → re-dispatch writer with feedback
- **REJECTED (round 3)** → dispatch debug subagent

**e) Commit**: Stage only changed files + tasks.md. NEVER `git add -A`.

**f) Record learnings**: Append cross-cutting insights to `## Implementation Notes`.

**g) Debug subagent**: Fresh-context investigation. Read `templates/content-debugger-prompt.md`. Handle NEXT_ACTION: RETRY_TASK, BLOCK_TASK, or STOP_FOR_HUMAN. Max 2 debug rounds per task.

#### Manual Mode (main context)

For each selected task:

**1. Build Task Brief**:
- Acceptance criteria (learning objectives met)
- Completion definition (Section file exists, template followed)
- Writing constraints (rules from design.md)
- Verification method (self-check passes)

**2. PREPARE**: Fetch reference materials fresh (WebFetch/Read). Organize facts, specs, numbers as bullet points. Write from these organized notes, NOT from memory. Verify numbers against source.

**3. ALIGN**: Present heading structure and approach to user. Wait for confirmation.

**4. WRITE**: Follow design.md writing rules and Section templates (🎯→Introduction→Body→✨Summary). Follow Section type conventions (Concept/Hands-on/Mixed).

**5. SELF-CHECK**:
- Mechanical (Grep): bold spacing, bare blocks, dash chars, emoji compliance, missing 🎯/✨
- Design alignment: connection text keywords, prerequisites, goal coverage
- Reference accuracy: numbers and specs match source

**6. REVIEW**: Apply kiro-review. Wait for APPROVED.

**7. MARK COMPLETE**: Update tasks.md checkbox.

### Step 4: Final Validation

**Autonomous mode**: Run `/kiro-validate-impl {content}` as GO/NO-GO gate.
**Manual mode**: Suggest running validation but don't auto-execute.

## Critical Constraints
- **Strict Handoff Parsing**: Only exact `STATUS:` and `VERDICT:` fields count
- **No Destructive Reset**: Never use `git checkout .` or `git reset --hard`
- **Selective Staging**: NEVER `git add -A` or `git add .`
- **Fresh References Only**: Never reconstruct reference material from memory
- **Source Verification**: Numbers, specs, and code examples must be verified against source
- **Bounded Rounds**: Max 2 writer re-dispatches per rejection, max 2 debug rounds per task
