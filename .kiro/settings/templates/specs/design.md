# Content Structure Design

---
**Purpose**: Define the content structure with enough detail to ensure writing consistency across different authors, preventing interpretation drift.

**Approach**:
- MECE decomposition: exhaustive, non-overlapping, consistent abstraction level
- 2-layer hierarchy: Chapter > Section
- Each Section has a clear type (Concept / Hands-on / Mixed)
- Writing rules ensure consistent tone and format
- Image plan identifies where conceptual diagrams add value

**Warning**: Approaching 50 Sections indicates excessive scope that may require content simplification or splitting into multiple specs.
---

## Overview
**Purpose**: This content teaches [specific skills/concepts] to [target audience].
**Audience**: [Target persona] with [prerequisites].
**Scope**: Covers [boundaries] as defined in requirements.

### Goals
- Primary learning outcome 1
- Primary learning outcome 2
- Success criteria for content effectiveness

### Non-Goals
- Topics explicitly excluded
- Depth levels deferred to advanced content
- Adjacent subjects covered elsewhere

## Structure Design

### Chapter 1: {{CHAPTER_TITLE}}
**Focus**: {{CHAPTER_FOCUS}}

| Section | Title | Type | Description | Depends |
|---------|-------|------|-------------|---------|
| 1-1 | {{SECTION_TITLE}} | Concept | {{WHAT_LEARNER_UNDERSTANDS}} | — |
| 1-2 | {{SECTION_TITLE}} | Hands-on | {{WHAT_LEARNER_BUILDS}} | 1-1 |
| 1-3 | {{SECTION_TITLE}} | Mixed | {{CONCEPT_PLUS_PRACTICE}} | 1-1, 1-2 |

### Chapter 2: {{CHAPTER_TITLE}}
**Focus**: {{CHAPTER_FOCUS}}

| Section | Title | Type | Description | Depends |
|---------|-------|------|-------------|---------|
| 2-1 | {{SECTION_TITLE}} | {{TYPE}} | {{DESCRIPTION}} | {{DEPENDS}} |
| 2-2 | {{SECTION_TITLE}} | {{TYPE}} | {{DESCRIPTION}} | {{DEPENDS}} |

<!-- Additional chapters follow the same pattern -->

## Section Dependencies

Summarize non-obvious cross-chapter dependencies here. Within-chapter dependencies are captured in the Depends column above.

- Section X-Y requires concepts from Section A-B because {{REASON}}

## Writing Rules

### Tone & Persona
- **Voice**: {{VOICE_DESCRIPTION}} (e.g., "experienced colleague explaining over coffee")
- **Formality**: {{LEVEL}} (e.g., casual-professional)
- **Person**: {{PERSON}} (e.g., first-person plural "we")

### Terminology
| Term | Usage | Avoid |
|------|-------|-------|
| {{PREFERRED_TERM}} | {{WHEN_TO_USE}} | {{AVOID_ALTERNATIVES}} |

### Emoji & Formatting
- {{EMOJI_RULES}} (e.g., "Section-header emoji only, no inline emoji")
- {{FORMATTING_CONVENTIONS}} (e.g., "Bold for first occurrence of key terms")

### Section Templates

#### Concept Section
```
🎯 Goal: [behavioral objective]

[Introduction: why this matters]

[Core explanation with examples]

[{{image: concept-name}} — when visual aids help]

✨ Summary
- Key takeaway 1
- Key takeaway 2

Next: [connection to next Section's goal keywords]
```

#### Hands-on Section
```
🎯 Goal: [what the learner builds/does]

[Introduction: what we're building and why]

[Step-by-step instructions with code/actions]

[Verification: how to confirm it works]

✨ Summary
- What was accomplished
- Key patterns learned

Next: [connection to next Section's goal keywords]
```

#### Mixed Section
```
🎯 Goal: [concept + practice objective]

[Introduction: concept overview]

[Conceptual explanation]

[{{image: concept-name}} — visual model]

[Hands-on application of the concept]

[Verification]

✨ Summary
- Concept takeaways
- Practice takeaways

Next: [connection to next Section's goal keywords]
```

## Image Plan

| Section | Image Name | Purpose | Type |
|---------|------------|---------|------|
| {{SECTION_ID}} | {{image: descriptive-name}} | {{WHAT_IT_ILLUSTRATES}} | Conceptual / Architecture / Flow |

> Images are generated via `kiro-illustrate` using Gemini Pro. Use Mermaid for "how it works" diagrams in body text; use AI images for "how to think about it" conceptual illustrations after introductions.

## Reference Material Mapping

| Section | Reference | What to Extract |
|---------|-----------|-----------------|
| {{SECTION_ID}} | {{REFERENCE_NAME}} | {{SPECIFIC_CONTENT_TO_REFERENCE}} |

---
_Focus on structure and writing consistency, not prose drafts_
