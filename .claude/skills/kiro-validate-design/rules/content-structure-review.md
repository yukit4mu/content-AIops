# Content Structure Review

## Review Philosophy
- Quality assurance, not perfection seeking
- Focus on structural soundness that enables good writing
- Maximum 3 critical issues — prioritize what matters most
- Interactive dialogue preferred over one-shot assessment

## Core Review Criteria

### 1. MECE Compliance
- Hierarchical decomposition is exhaustive and non-overlapping
- Sibling Sections are at consistent abstraction level
- Each level has 2-4 items (5+ suggests insufficient grouping)
- Single decomposition axis per level
- No gaps between what requirements demand and what Sections cover

### 2. Section Type Appropriateness
- Concept Sections contain no hands-on elements
- Hands-on Sections reference prior Concept Sections for the skills they practice
- Mixed Sections genuinely need both — not just defaulting to Mixed when unsure
- Type selection matches the learning flow (concept before practice)

### 3. Dependency Graph Validity
- No circular dependencies between Sections
- Dependencies point to Sections that actually exist
- Prerequisites are explicit and complete
- Learning flow is achievable (no Section requires knowledge not yet covered)

### 4. Writing Rules Completeness
- Persona voice is defined with enough specificity to write consistently
- Terminology table covers key topic-specific terms
- Section templates are defined for each type (Concept, Hands-on, Mixed)
- Emoji conventions are specified
- Target length per Section is set

### 5. Image Plan Feasibility
- {{image: name}} references are limited to 1-2 per Chapter
- Image subjects match criteria (mental models, before/after, bird's-eye, metaphors, paradigm shifts)
- No images planned for topics where Mermaid would suffice

### 6. Connection Design
- Each Section's goal contains keywords that the previous Section's connection text can reference
- Chapter-end Sections include Chapter-level reflection
- Final Section includes overall wrap-up

## Analysis Process

1. **Read design.md thoroughly** — understand the full structure before judging parts
2. **Check MECE** — most critical, as structural flaws cascade into writing
3. **Verify dependencies** — ensure the learning path works
4. **Assess writing readiness** — are rules specific enough to write from?
5. **Spot-check image plan** — is it practical and well-targeted?

## Output Format

```markdown
## Structure Review

### Critical Issues (max 3)
1. **[Category]**: [Issue description with specific Section references]
   - **Impact**: [What goes wrong if not fixed]
   - **Suggestion**: [Concrete fix]

### Strengths
- [Positive aspect 1]
- [Positive aspect 2]

### Decision
- **VERDICT**: GO | NO-GO
- **RATIONALE**: [Why]
- **NEXT STEPS**: [What to do]
```
