# Prompt Style Guide

Rules for composing prompts when generating conceptual diagrams with Gemini Pro.

## Basic Rules

| Item | Rule |
|------|------|
| Language | **Labels and keywords in the target language** specified in spec.json. English technical terms (Event Loop, API, etc.) may be used as-is |
| Style | Flat design, infographic style. Avoid shadows, gradients, and photorealistic rendering |
| Background | White background (#FFFFFF) |
| Color scheme | Blue (#3B82F6) and orange (#F97316) as accent colors. For comparison diagrams, use different colors for left/right |
| Line art | Clean outlines. Do not use hand-drawn style |
| Information density | One concept per image. Limit elements to 5-8 |
| Text | Large, readable labels only. No long sentences |

## Prompt Template

```
Create a [type of image].

[Content]
- [What to depict. If using metaphors, explain the correspondence explicitly]

[Style]
- Flat design, infographic style
- White background, blue (#3B82F6) and orange (#F97316) accent colors
- Clean line art, labels in [target language]
- 16:9 landscape layout
```

**Key point**: The [Content] section must be specific. Not "a diagram of the event loop" but "a circular conveyor belt in the center, microtask queue and task queue on the left, Web APIs workspace on the right" — specify the composition clearly.

## Type-Specific Guides

### Mental Model

Replace abstract concepts with everyday objects (factories, buildings, vehicles, etc.) to convey "how to think about it."

- Place the main concept at the center, related elements around it
- Label the metaphor correspondences explicitly (e.g., "Worker = Single Thread")
- Show both technical terms and metaphors side by side

**Examples**: Event loop → rotating conveyor belt and worker, type erasure → construction scaffolding

### Before/After (Comparison)

Visually convey "why this is needed" through problem-vs-solution contrast.

- Split left/right: problem (dark/messy) on the left, solution (bright/organized) on the right
- Use arrows to show evolution/transformation
- Use different color schemes for left/right (left: gray-leaning, right: blue/orange accents)

**Examples**: Fat Controller → Clean Architecture, SSR → SPA

### Bird's-Eye View (Architecture Poster)

Capture a complex system's full picture as a "map" in one image. Use when Mermaid would have too many elements.

- Use isometric (looking down at an angle) perspective
- Simplify enough that the overall "shape" is graspable
- Add everyday metaphor labels to each element (e.g., CloudFront = toll gate)

**Examples**: AWS full architecture → city bird's-eye view, notification system → city map

### Metaphor / Analogy

Visually show the correspondence between a technical concept and an everyday concept. Ideal for illustrating metaphors used in narrative sections.

- Label both the technical side and the everyday side
- Use a composition where the correspondence is immediately obvious

**Examples**: Generics → cookie cutter, sidecar pattern → motorcycle sidecar
