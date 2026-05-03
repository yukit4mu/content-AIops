---
name: kiro-spec-init
description: Initialize a new content specification with detailed content description
allowed-tools: Bash, Read, Write, Glob, AskUserQuestion
argument-hint: <content-description>
---

# Content Spec Initialization

<instructions>
## Core Task
Generate a unique content name from the description ($ARGUMENTS) and initialize the specification structure.

## Execution Steps
1. **Check for Brief**: If `.kiro/specs/{content-name}/brief.md` exists (created by `/kiro-discovery`), read it. Use this to pre-fill the description and skip clarification questions.
2. **Clarify Intent**: The Content Description in requirements.md must contain: (a) who is the target audience, (b) current situation (existing content or gap), (c) what the content should achieve. If brief.md covers these, skip to step 3. Otherwise, ask the user.
3. **Check Uniqueness**: Verify `.kiro/specs/` for naming conflicts. If directory exists with only `brief.md`, use it.
4. **Create Directory**: `.kiro/specs/[content-name]/`
5. **Initialize Files Using Templates**:
   - Read `.kiro/settings/templates/specs/init.json`
   - Read `.kiro/settings/templates/specs/requirements-init.md`
   - Replace placeholders:
     - `{{CONTENT_NAME}}` → generated content name
     - `{{TIMESTAMP}}` → current ISO 8601 timestamp
     - `{{CONTENT_DESCRIPTION}}` → from brief.md or $ARGUMENTS
     - `ja` → language code (detect from user's input language, default to `ja`)
   - Write `content-spec.json` and `requirements.md` to spec directory

## Important Constraints
- Do NOT generate requirements, design, or tasks. This skill only creates content-spec.json and requirements.md.
</instructions>

## Output Description
1. **Generated Content Name**: `content-name` format with rationale
2. **Content Summary**: 1 sentence
3. **Created Files**: Bullet list with full paths
4. **Next Step**: `/kiro-spec-requirements <content-name>`

## Safety & Fallback
- **Ambiguous Name**: Propose 2-3 options and ask user
- **Template Missing**: Report error with specific path
- **Directory Conflict**: Append numeric suffix
