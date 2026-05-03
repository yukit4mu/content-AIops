---
name: kiro-spec-requirements
description: Generate content requirements (WHO/WHY/WHAT) through deep dialogue. Use when defining content requirements from a content description.
allowed-tools: Read, Write, Edit, Glob, Grep, Agent, WebSearch, WebFetch, AskUserQuestion
metadata:
  shared-rules: "content-requirements-format.md, content-requirements-review.md"
argument-hint: <content-name>
---

# kiro-spec-requirements Skill

## Core Mission
- **Success Criteria**:
  - Complete content requirements aligned with steering context
  - Persona, learning objectives, and scope defined through deep dialogue
  - Reference materials identified and assessed
  - Update metadata to track generation status

## Execution Steps

### Step 1: Gather Context

If steering/spec context is already available from conversation, skip redundant file reads.
Otherwise, load all necessary context:
- Read `.kiro/specs/{content}/content-spec.json` for language and metadata
- Read `.kiro/specs/{content}/brief.md` if it exists (discovery context: topic, audience, scope)
- Read `.kiro/specs/{content}/requirements.md` for content description
- Core steering context: content-philosophy, content-tools, content-structure

### Step 2: Read Guidelines
- Read `rules/content-requirements-format.md` for requirements format
- Read `rules/content-requirements-review.md` for review criteria
- Read `.kiro/settings/templates/specs/requirements.md` for document structure

#### Parallel Research (subagent dispatch)

- **Existing content scan**: Dispatch subagent to explore existing content files, summarize coverage and quality
- **Reference material survey**: Dispatch subagent to check reference URLs, assess freshness, find new resources via WebSearch
- **Audience analysis**: If existing content targets a similar audience, analyze alignment

### Step 3: Deep Dialogue for Requirements

**Use questions to draw out deep insights from the user.**

- **Start open, then drill down**: Let the user speak freely, then probe specifics
- **Present options**: When multiple directions exist, offer 2-3 concrete choices
- **Always ask "why"**: For surface-level answers, dig deeper
- **Build on previous answers**: Don't follow a template order — follow the thread
- **Don't tolerate vagueness**: "Beginner-friendly" needs concrete criteria

Gather:
1. **Persona (WHO)**: Reader profile, prerequisites, motivation, technology stack
2. **Concept (WHY)**: Why this content is needed, unique value, philosophy
3. **Goals (WHAT)**: Behavioral-level learning objectives ("can do", not "knows about")
4. **Scope**: Included/excluded topics, boundary with related content
5. **References**: Materials, URLs, books with their purpose

Keep this as a draft until the review gate passes.

### Step 4: Review Requirements Draft
- Run review gate from `rules/content-requirements-review.md`
- Check persona specificity, goal measurability, scope clarity, reference completeness
- Max 2 repair passes
- If real scope ambiguity found, ask user to clarify instead of guessing

### Step 5: Finalize and Update Metadata
- Write `.kiro/specs/{content}/requirements.md` only after review gate passes
- Update content-spec.json: `phase: "requirements-generated"`, `approvals.requirements.generated: true`

## Important Constraints

### Requirements Scope: WHAT, not HOW
- **Ask about**: Target audience, learning objectives, scope boundaries, reference materials, constraints
- **Do not decide**: Chapter structure, Section types, writing rules, image placement — defer to design phase
- **Litmus test**: If a requirement can be stated without mentioning structure or style, it belongs here

## Output Description
1. **Requirements Summary**: Overview of persona, goals, scope (3-5 bullets)
2. **Document Status**: Confirm requirements.md and content-spec.json updated
3. **Review Gate**: Confirm passed
4. **Next Steps**: `/kiro-spec-design {content}` or `/kiro-spec-design {content} -y`

## Safety & Fallback
- **Missing Description**: Ask user for content details
- **Template Missing**: Use inline fallback with warning
- **Next Phase**: `/kiro-spec-design {content}` (optional: `/kiro-validate-gap {content}` first)
