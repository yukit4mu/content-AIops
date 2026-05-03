# Content Requirements Format

## Overview
Content requirements define WHO the content serves, WHY it's needed, and WHAT learners will achieve. They are the foundation for structure design and writing tasks.

## Sections

### 1. Persona (WHO)
Define the target reader concretely:
- **Reader profile**: Role, experience level, position (e.g., "Backend engineer with 2 years of experience, first time using Docker")
- **Prerequisites**: Knowledge categories with specific items (e.g., "Linux basics: terminal commands, file permissions")
- **Motivation**: Why the reader seeks this content (e.g., "Needs to containerize existing app for team deployment")
- **Technology stack**: Tools and versions the reader uses (e.g., "macOS, VS Code, Node.js 20+")

### 2. Concept (WHY)
Articulate the unique value:
- Why this content is needed now
- What gap it fills that existing materials don't
- The teaching philosophy or approach that differentiates it

### 3. Goals (WHAT)
Define behavioral-level learning objectives:
- Each goal starts with an action verb: "can deploy", "can configure", "can debug"
- NOT knowledge-level: avoid "understands", "knows about", "is familiar with"
- Each goal is testable: you can verify whether a reader achieved it
- Goals are prioritized if not equally weighted

### 4. Scope
Define boundaries:
- **Included**: Topics explicitly covered
- **Excluded**: Topics explicitly not covered, even if related
- **Adjacent content**: Other materials the reader should consult for excluded topics

### 5. References
List source materials:
- Official documentation with URLs
- Books with edition/version
- APIs or tools with versions
- Each reference has a stated purpose (e.g., "Primary source for Docker CLI commands")

## Quality Criteria

| Criterion | Check |
|-----------|-------|
| **Persona specificity** | Could you distinguish this reader from a different audience? If "anyone interested in X" → too vague |
| **Goal measurability** | Can you design a test for each goal? If not → rewrite as behavioral |
| **Scope clarity** | Would two people independently agree on what's in/out? If ambiguous → add explicit boundary |
| **Reference completeness** | Are all major topic areas backed by a reference? If gaps → identify needed sources |
| **Consistency** | Do goals align with persona's prerequisites? Do references cover all goals? |
