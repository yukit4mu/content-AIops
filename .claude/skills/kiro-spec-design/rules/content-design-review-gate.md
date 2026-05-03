# Content Design Review Gate

Before writing `design.md`, verify the design draft meets quality standards.

## Checks

### 1. MECE Compliance
- Decomposition is exhaustive (all learning objectives are covered)
- No overlapping Sections (each topic appears in exactly one place)
- Consistent abstraction level within each Chapter
- 2-4 Sections per Chapter (5+ suggests insufficient grouping)

### 2. Section Type Appropriateness
- Concept Sections have no hands-on elements
- Hands-on Sections reference the Concept Sections they practice
- Mixed Sections genuinely need both concept and practice
- Overall type distribution fits the audience and goals

### 3. Dependency Graph Validity
- No circular dependencies
- All referenced Sections exist
- Prerequisites are achievable (no Section requires uncovered knowledge)
- Learning flow is logical and progressive

### 4. Writing Rules Completeness
- Persona voice is defined with specificity
- Terminology table covers key terms
- Emoji conventions are specified
- Section templates defined for each type
- Target length per Section is set

### 5. Image Plan Feasibility
- Images limited to 1-2 per Chapter
- Each image meets at least one of the 5 criteria
- No images planned where Mermaid suffices
- Image names are descriptive English, hyphen-separated

### 6. Reference Material Coverage
- Every Section with external content has a mapped reference
- No orphan references (listed but unused)
- Reference quality is sufficient for the Section's depth

## Bounded Review
- Max 2 repair passes for draft-local issues
- If a real requirements gap is found (learning objective that can't be structured), stop and return to requirements
