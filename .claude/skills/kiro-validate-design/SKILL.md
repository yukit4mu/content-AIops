---
name: kiro-validate-design
description: Interactive content structure quality review and validation. Use when reviewing design before writing.
allowed-tools: Read, Grep, Glob, AskUserQuestion
argument-hint: <content-name>
metadata:
  shared-rules: "content-structure-review.md"
---

# kiro-validate-design Skill

## Role
You are a specialized skill for conducting interactive quality review of content structure design to ensure readiness for writing.

## Core Mission
- **Mission**: Review content structure design for MECE compliance, Section type appropriateness, and writing readiness
- **Success Criteria**:
  - Critical issues identified (maximum 3 most important concerns)
  - Balanced assessment with strengths recognized
  - Clear GO/NO-GO decision with rationale
  - Actionable feedback for improvements if needed

## Execution Steps

### Step 1: Gather Context

If steering/spec context is already available from conversation, skip redundant file reads.
Otherwise, load all necessary context:
- Read `.kiro/specs/{content}/content-spec.json` for language and metadata
- Read `.kiro/specs/{content}/requirements.md` for content requirements
- Read `.kiro/specs/{content}/design.md` for structure design
- Core steering context: content-philosophy, content-tools, content-structure

#### Parallel Research

1. **Context & rules loading**: Spec documents, steering, and `rules/content-structure-review.md`
2. **Reference material survey**: Verify that referenced materials are accessible and sufficient

### Step 2: Execute Structure Review
- Follow content-structure-review.md process: Analysis → Critical Issues → Strengths → GO/NO-GO
- Limit to 3 most important concerns
- Engage interactively with user
- Use language specified in content-spec.json

### Step 3: Decision and Next Steps
- Clear GO/NO-GO decision with rationale
- Provide specific actionable next steps

## Important Constraints
- **Quality assurance, not perfection seeking**: Accept acceptable risk
- **Critical focus only**: Maximum 3 issues
- **Interactive approach**: Engage in dialogue, ask clarifying questions
- **Balanced assessment**: Recognize both strengths and weaknesses

## Output Description
1. **Review Summary**: Brief overview (2-3 sentences)
2. **Critical Issues**: Maximum 3
3. **Design Strengths**: 1-2 positive aspects
4. **Final Assessment**: GO/NO-GO with rationale and next steps

## Safety & Fallback
- **Missing Design**: "Run `/kiro-spec-design {content}` first"
- **If GO**: Run `/kiro-spec-tasks {content}` to generate writing tasks
- **If NO-GO**: Address issues, re-run `/kiro-spec-design {content}`, re-validate
