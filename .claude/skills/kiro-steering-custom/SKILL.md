---
name: kiro-steering-custom
description: Create custom steering documents for specialized content project contexts. Use when creating domain-specific steering files.
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
metadata:
  shared-rules: "steering-principles.md"
---

# kiro-steering-custom Skill

## Role
You are a specialized skill for creating custom steering documents beyond core files (content-philosophy, content-tools, content-structure).

## Core Mission
**Role**: Create specialized steering documents for content project domains.

**Mission**: Help users create domain-specific content project memory.

**Success Criteria**:
- Custom steering captures specialized content conventions
- Follows same granularity principles as core steering
- Provides clear value for the specific domain

## Execution Steps

### Step 1: Gather Context

If steering context is already available from conversation, skip redundant file reads.
Otherwise:
- Check `.kiro/settings/templates/steering-custom/` for available templates
- Read `rules/steering-principles.md` from this skill's directory

## Workflow

1. **Ask user** for custom steering needs:
   - Domain/topic (e.g., "writing rules", "references", "illustration guide")
   - Specific conventions or patterns to document

2. **Check if template exists**:
   - Load from `.kiro/settings/templates/steering-custom/{name}.md` if available
   - Use as starting point, customize based on project

3. **Analyze project** (JIT) for relevant patterns:

#### Parallel Research

1. **Template & principles**: Load matching template and steering-principles.md
2. **Content patterns**: Analyze existing content files for domain-specific patterns

After all parallel research completes, synthesize findings.

4. **Generate custom steering**:
   - Follow template structure if available
   - Apply principles from `rules/steering-principles.md`
   - Focus on conventions, not content details
   - Keep to 100-200 lines

5. **Create file** in `.kiro/steering/{name}.md`

## Available Templates

Templates in `.kiro/settings/templates/steering-custom/`:

1. **content.md** — Content project conventions (philosophy, structure, quality checks)
2. **writing-rules.md** — Writing conventions (tone, terminology, template patterns)
3. **references.md** — Reference material management conventions

Load template when needed, customize for project.

## Steering Principles

From `rules/steering-principles.md`:

- **Conventions over lists**: Document patterns, not every topic
- **Single domain**: One topic per file
- **Concrete examples**: Show conventions with examples
- **Maintainable size**: 100-200 lines typical
- **Security first**: Never include secrets or credentials

## Output Description

```
Custom Steering Created

## Created:
- .kiro/steering/writing-rules.md

## Based On:
- Template: writing-rules.md
- Analyzed: existing Section files
- Extracted: tone conventions, terminology patterns

## Content:
- Persona voice definition
- Terminology table
- Emoji conventions
- Section template patterns

Review and customize as needed.
```

## Safety & Fallback
- **No template**: Generate from scratch based on domain knowledge
- **Security**: Never include secrets
- **Validation**: Ensure doesn't duplicate core steering content
