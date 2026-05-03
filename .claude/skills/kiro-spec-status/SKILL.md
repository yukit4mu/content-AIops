---
name: kiro-spec-status
description: Show content specification status and progress
allowed-tools: Read, Glob, Grep
argument-hint: <content-name>
---

# kiro-spec-status Skill

## Core Mission
- **Success Criteria**:
  - Show current phase and completion status
  - Identify next actions and blockers
  - Provide clear visibility into content creation progress
  - Surface scope boundaries and dependency context when available

## Execution Steps

### Step 1: Load Spec Context
- Read `.kiro/specs/$ARGUMENTS/content-spec.json` for metadata and phase status
- Read `.kiro/specs/$ARGUMENTS/brief.md` if it exists
- Read existing files: `requirements.md`, `design.md`, `tasks.md` (if they exist)
- Check `.kiro/specs/$ARGUMENTS/` directory for available files

### Step 2: Analyze Status

**Parse each phase**:
- **Requirements**: Count learning objectives and persona completeness
- **Design**: Check for Chapter/Section structure, writing rules, image plan
- **Tasks**: Count completed vs total tasks (parse `- [x]` vs `- [ ]`)
- **Approvals**: Check approval status in content-spec.json
- **Scope context**:
  - From brief.md: note scope boundaries and audience
  - From design.md: note Chapter structure, Section count, dependencies
- **Content health**:
  - Identify Sections with TODO/TBD markers
  - Check image reference completeness ({{image: name}} vs. actual files)

### Step 3: Generate Report

Create report in the language specified in content-spec.json covering:
1. **Current Phase & Progress**: Where the content is in the workflow
2. **Completion Status**: Percentage complete for each phase
3. **Task Breakdown**: Completed/remaining counts by type (Write/Illustrate/Review)
4. **Scope Context**: Audience, boundaries, reference materials
5. **Content Health**: TODO markers, image reference status
6. **Next Actions**: What needs to be done next
7. **Blockers**: Any issues preventing progress

**Format**: Clear, scannable format with emojis for status

## Safety & Fallback

### Error Scenarios
- **Spec Not Found**: "No content spec found for `$ARGUMENTS`. Check `.kiro/specs/`"
- **Incomplete Spec**: Identify missing files, suggest next phase command

### List All Content Specs
- Run with no argument to see all specs in `.kiro/specs/` with status
