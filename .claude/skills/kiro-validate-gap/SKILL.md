---
name: kiro-validate-gap
description: Analyze gap between content requirements and existing content. Use when planning updates or extensions to existing materials.
allowed-tools: Read, Write, Grep, Glob, WebSearch, WebFetch
argument-hint: <content-name>
metadata:
  shared-rules: "content-gap-analysis.md"
---

# kiro-validate-gap Skill

## Role
You are a specialized skill for analyzing the gap between content requirements and existing content to inform structure design strategy.

## Core Mission
- **Mission**: Analyze the gap between requirements and existing content to inform design strategy
- **Success Criteria**:
  - Comprehensive understanding of existing content state and quality
  - Clear identification of missing topics, outdated sections, and structural issues
  - Multiple viable approaches evaluated (extend, create new, restructure)
  - Reference material freshness assessed

## Execution Steps

### Step 1: Gather Context

If steering/spec context is already available from conversation, skip redundant file reads.
Otherwise, load all necessary context:
- Read `.kiro/specs/{content}/content-spec.json` for language and metadata
- Read `.kiro/specs/{content}/requirements.md` for content requirements (WHO/WHY/WHAT)
- Core steering context: content-philosophy, content-tools, content-structure
- Additional steering files only when directly relevant to writing conventions or reference materials

### Step 2: Read Analysis Guidelines
- Read `rules/content-gap-analysis.md` from this skill's directory

### Step 3: Execute Gap Analysis

#### Parallel Research

The following research areas are independent and can be executed in parallel:
1. **Existing content analysis**: Current content files, structure, quality, coverage (using Grep/Glob/Read)
2. **Reference material check**: Reference freshness, availability, new resources (using WebSearch/WebFetch when needed)
3. **Context loading**: Requirements, steering, and gap-analysis rules

After all parallel research completes, synthesize findings.

- Follow content-gap-analysis.md framework
- Evaluate multiple approaches (extend/create new/restructure)
- Use language specified in content-spec.json for output

### Step 4: Generate Analysis Document
- Create comprehensive gap analysis following output guidelines
- Present multiple viable options with trade-offs
- Flag areas requiring further research or reference material updates

### Step 5: Write Gap Analysis to Disk

- Write to `.kiro/specs/{content}/research.md`
- If the file already exists, append (separated by `---`) rather than overwriting
- Verify the file was written by reading it back

## Important Constraints
- **Information over Decisions**: Provide analysis and options, not final choices
- **Multiple Options**: Present viable alternatives when applicable
- **Thorough Investigation**: Read existing content thoroughly
- **Explicit Gaps**: Clearly flag missing topics, outdated sections, structural issues

## Output Description
Provide output in the language specified in content-spec.json with:

1. **Analysis Summary**: Brief overview (3-5 bullets) of scope, challenges, and recommendations
2. **Document Status**: Confirm analysis approach used
3. **Next Steps**: Guide user on proceeding to design phase

## Safety & Fallback

### Error Scenarios
- **Missing Requirements**: "Run `/kiro-spec-requirements {content}` first"
- **Requirements Not Approved**: Warn but proceed (gap analysis can inform revisions)
- **No Existing Content**: Note as greenfield project, focus on reference material assessment

### Next Phase: Design Generation
- If gap analysis complete: Run `/kiro-spec-design {content}` to create structure design
- Gap analysis is optional but recommended for existing content projects
