# Content Design Principles

## Core Principles

### 1. MECE First
The structure must be Mutually Exclusive and Collectively Exhaustive:
- **Hierarchical decomposition**: Each level breaks down its parent completely
- **Consistent abstraction**: Siblings are at the same abstraction level
- **2-4 items per level**: 5+ items suggest insufficient grouping
- **Single decomposition axis**: Siblings share the same grouping criterion

### 2. Section Type Selection
| Criterion | → Type |
|-----------|--------|
| No hands-on elements (theory, background, comparison) | **Concept** |
| Practicing what was learned in a prior Concept Section | **Hands-on** |
| Concept and practice inseparable (setup, first experience) | **Mixed** |

### 3. Why → What → How Flow
Headings within each Section follow abstract-to-concrete:
- Why does this matter? (motivation, pain point)
- What is it? (definition, mechanism)
- How does it work? (details, examples, practice)

### 4. Connection Design
Each Section connects to the next:
- Connection text at Section end references next Section's goal keywords
- Chapter-end Sections include Chapter-level reflection
- Final Section wraps up the entire content

### 5. Image Placement
- **Mermaid** = How it works (accurate process flow) → body text
- **AI Image** = How to think about it (mental model) → after introduction
- 1-2 images per Chapter maximum
- Use `{{image: name}}` template variable syntax

### 6. Writing Rules Definition
Design must include:
- Persona voice (narrative sections personality)
- Terminology table (topic-specific terms and conventions)
- Emoji conventions (🎯, ✨, 💡, ⚠️, 📝, 🔑, 🏃, 🧠, 📌, ✅, 📖)
- Section templates for each type (Concept, Hands-on, Mixed)
- Target length per Section

### 7. Dependency Integrity
- Dependencies are explicit (`Depends: [X-X]`)
- No circular dependencies
- Learning flow is achievable (no Section requires uncovered knowledge)
- Prerequisites match the persona's stated knowledge

## Documentation Standards

- Use the Section numbering format: X-Y (Chapter-Section)
- Each Section entry includes: title, type, goal, dependencies, references
- Numeric verification: verify counts against reference materials
