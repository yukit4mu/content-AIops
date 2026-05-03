---
name: kiro-spec-batch
description: Create complete content specs for all content pieces in roadmap.md using parallel subagent dispatch by dependency wave.
allowed-tools: Read, Glob, Grep, Agent
---

# kiro-spec-batch Skill

## Core Mission
- **Success Criteria**:
  - All content pieces have complete spec files (content-spec.json, requirements.md, design.md, tasks.md)
  - Dependency ordering respected (upstream content complete before downstream)
  - Independent content processed in parallel via subagent dispatch
  - Cross-content consistency verified (terminology, audience alignment, reference sharing)
  - Controller context stays lightweight

## Execution Steps

### Step 1: Read Roadmap and Validate

1. Read `.kiro/steering/roadmap.md`
2. Parse `## Specs (dependency order)` to extract: content names, descriptions, dependencies, completion status
3. Also read for context: `## Existing Content Updates`, `## Direct Edit Candidates`
4. Verify `.kiro/specs/<content>/brief.md` exists for each pending content piece

### Step 2: Build Dependency Waves

Group pending content into waves:
- **Wave 1**: Content with no dependencies
- **Wave 2**: Content whose dependencies are all in Wave 1 or completed
- **Wave N**: Content whose dependencies are all in earlier waves

### Step 3: Execute Waves

For each wave, dispatch all content as **parallel subagents**.

**Each subagent**:
1. Read brief.md and roadmap.md for context
2. Execute full spec pipeline (init → requirements → design → tasks)
3. Set all approvals to true (auto-approve mode)
4. Report completion

### Step 4: Cross-Content Review

Dispatch a **single subagent** for consistency review:

Check:
1. **Terminology consistency**: Same concepts use same terms across all content
2. **Audience alignment**: All content targets the same persona level
3. **No duplicate topics**: No topic explained in multiple content pieces
4. **Dependency completeness**: All cross-references are valid
5. **Reference sharing**: Shared reference materials are consistent
6. **Structure consistency**: Similar Chapters follow similar patterns
7. **Section type distribution**: Concept/Hands-on/Mixed balance is appropriate

### Step 5: Finalize

1. Verify all content specs exist
2. Update roadmap.md: mark completed specs as `[x]`
3. Display summary with task counts

## Critical Constraints
- **Wave ordering is strict**: Never start a wave until previous waves complete
- **Parallel within waves**: All content in same wave dispatched in parallel
- **Skip completed**: Content with `[x]` is skipped

## Safety & Fallback
- **Subagent failure**: Log error, continue with remaining content
- **Circular dependencies**: Report and stop
- **Roadmap not found**: "Run `/kiro-discovery` first"
