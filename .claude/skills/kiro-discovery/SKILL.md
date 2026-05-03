---
name: kiro-discovery
description: Entry point for new content work. Determines the best action path (update existing content, create new spec, multi-spec decomposition, or no spec needed) and refines ideas through structured dialogue.
disable-model-invocation: true
allowed-tools: Read, Write, Glob, Grep, Agent, WebSearch, WebFetch, AskUserQuestion
argument-hint: <content-idea-or-request>
---

# kiro-discovery Skill

## Core Mission
- **Success Criteria**:
  - Correct action path identified based on existing content state
  - User's intent clarified through questions, not assumptions
  - TOPIC and scope confirmed before proceeding
  - Output is an actionable next step

## Execution Steps

### Step 1: Lightweight Scan

Gather **only metadata** to determine the action path. Do NOT read full file contents yet.

- **Specs inventory**: Glob `.kiro/specs/*/content-spec.json`, read each for `name`, `phase`, `approvals` status
- **Steering existence**: Check which files exist in `.kiro/steering/`
- **Roadmap check**: If `.kiro/steering/roadmap.md` exists, read it for project-level context
- **Content inventory**: List `curriculums/` or project content directory for existing content files
- **Asset check**: List `assets/diagrams/output/` for existing images

### Step 2: Determine Action Path

**Path A: Existing content spec covers this**
- The request is an update, extension, or fix within an existing content spec's scope
- Skip remaining steps, recommend updating existing spec

**Path B: No spec needed**
- The request is a minor edit, typo fix, or simple wording change
- Skip remaining steps, recommend direct edit

**Path C: New single-scope content**
- The request is new content that fits in one spec (e.g., a single Chapter or tutorial)

**Path D: Multi-scope decomposition needed**
- The request spans multiple Chapters or would produce 20+ writing tasks in a single spec (e.g., full curriculum)

**Path E: Mixed decomposition**
- Mix of existing content updates and new content creation

For Path C/D/E, confirm with user before proceeding.

### Step 3: Deep Context Loading

**Only for Path C, D, and E.**

**In main context:**
- Read steering documents (content-philosophy, content-tools) if they exist
- Read relevant existing content specs to understand scope boundaries

**Delegate to subagent:**
- Explore existing content files and return structured summary: topics covered, structure patterns, quality level, gaps
- For Path D/E: identify natural Chapter boundaries, existing dependencies, reusable content

### Step 4: Understand the Content Idea

Ask clarifying questions **sequentially**, focusing on scope and audience:

1. **TOPIC**: What is being taught/documented? (e.g., Docker, TypeScript, Vercel deployment)
2. **Scope boundaries**: What's included and excluded? (e.g., "Frontend deployment only. Backend is out of scope")
3. **Target audience**: Who is the reader? What do they already know?
4. **Desired outcome**: What should the reader be able to do after completing this content?
5. **Reference materials**: What official docs, books, or resources should be referenced?
6. **Existing content**: Are there existing materials to build on or replace?
7. **Constraints**: Technology versions, viewing platform, timeline?

**Scope drift detection**: If later answers contradict earlier scope, return to clarify.

### Step 5: Propose Approaches

Propose **2-3 approaches** with trade-offs:
- **Approach name**: One-line summary
- **How it works**: Structure approach (e.g., "3 Chapters with 12 Sections total")
- **Pros/Cons**: Trade-offs
- **Scope estimate**: Small / medium / large

### Step 6: Refine and Confirm

- Address questions, narrow scope if needed
- For Path D/E: propose content decomposition with dependency ordering
  - Each Chapter-level boundary = one spec
  - Dependencies between specs are explicit
- Confirm final direction

### Step 7: Write Files to Disk

**For Path C (single content spec)**:
Write `.kiro/specs/<content-name>/brief.md`:

```
# Brief: <content-name>

## Topic
[what is being taught/documented]

## Current State
[what exists today, what's the gap]

## Target Audience
[who is the reader, their prerequisites and motivation]

## Desired Outcome
[what readers can do after completing this content]

## Approach
[chosen approach and why]

## Scope
- **In**: [included topics]
- **Out**: [excluded topics]

## Reference Materials
[official docs, books, URLs]

## Constraints
[technology versions, platform, timeline]
```

**For Path D (multi-spec)**:
Write `.kiro/steering/roadmap.md` + `.kiro/specs/<content>/brief.md` for each content piece.

**For Path E (mixed)**:
Same as Path D with additional `## Existing Content Updates` and `## Direct Edit Candidates` sections.

### Step 8: Suggest Next Steps

- Path A: `/kiro-spec-requirements {content}` to update existing spec
- Path B: Recommend direct edit without spec
- Path C: `/kiro-spec-init <content-name>`
- Path D: `/kiro-spec-batch`
- Path E: Based on decomposition

## Critical Constraints
- **Files on disk are the source of continuity**: Create brief.md and roadmap.md before suggesting next command
- **TOPIC confirmation is mandatory**: Do not proceed without clear TOPIC and scope
