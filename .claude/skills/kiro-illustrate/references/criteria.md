# Image Insertion Criteria

Criteria for scanning Sections and identifying where AI-generated images are truly needed.

## 5 Criteria

Consider inserting an AI image when any of the following apply:

| # | Criterion | Description | Examples |
|---|-----------|-------------|----------|
| 1 | **Mental Model Visualization** | Convey an abstract concept through an intuitive image | Event loop, virtual DOM, dependency inversion |
| 2 | **Bird's-Eye Architecture** | Provide a "map" overview of a complex system | AWS architecture, notification system |
| 3 | **Before/After Contrast** | Show "why" through a problem-to-solution comparison | Fat Controller → Clean Architecture |
| 4 | **Metaphor / Analogy** | Turn a metaphor used in narrative sections into a picture | Props = one-way package delivery |
| 5 | **Paradigm Shift** | Capture a reader's conceptual turning point in one image | Page-based → Component-based thinking |

## Mermaid vs. AI Image Decision Flowchart

When unsure whether a concept should be illustrated:

1. **Need to show accurate processing order or data flow?** → **Mermaid** (likely already exists)
2. **Want to convey an intuition: "think of it this way"?** → **AI Image**
3. **Want to show "why this matters" via Before/After?** → **AI Image**
4. **Want a first-time reader to instantly grasp what they'll learn?** → **AI Image**
5. **Likely to be updated frequently?** → **Mermaid** (manageable as text)

**In short:**
- Mermaid = **How it works** (accurate technical diagram) → placed in body text
- AI Image = **How to think about it** (intuitive conceptual grasp) → placed after introductory narrative

## Volume Guidelines

Not every Section needs an image. Focus on "concepts that would genuinely trip up readers without visualization."

- Guideline: 1-2 images per Chapter
- Prioritize concepts completely new to the reader (outside their prerequisite knowledge)
- Skip locations where existing Mermaid diagrams communicate sufficiently

## Scan Report Format

```markdown
### [Section Number] [Section Title]

- **Insertion position**: After the introductory narrative
- **Criterion**: [Which of the 5 criteria]
- **Reason**: [Why an image is needed, 1-2 sentences]
- **Image name**: `image-name`
- **Prompt outline**: [Summary of what to depict]
```
