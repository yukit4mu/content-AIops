# Content Task Generation Rules

## Core Principles

### 1. Task Types
Every task falls into one of these types:
- **Write**: Create a new Section from scratch
- **Update**: Modify an existing Section
- **Illustrate**: Generate an image with kiro-illustrate
- **Review**: Quality check a Chapter or set of Sections

### 2. Task Ordering
- Respect Section dependencies (if Section 2-2 depends on 2-1, write 2-1 first)
- Group leader Sections first (they define the Chapter overview)
- Illustration tasks after the Section they belong to
- Review tasks after all Sections in their scope are written

### 3. Observable Completion
Each task must state what "done" looks like:
- Write: "Section file exists at `curriculums/chapter-XX/X-X_title.md`, follows template, self-check passes"
- Update: "Section updated, changes verified against reference"
- Illustrate: "Image file exists at `assets/diagrams/output/name.jpg`, `{{image: name}}` reference in Section"
- Review: "Review report generated, all findings addressed or documented"

### 4. Boundary Annotations
Every task includes `_Boundary:_` indicating its scope:
- `_Boundary: Section 2-1_`
- `_Boundary: Chapter 3 (review)_`
- `_Boundary: Image event-loop-concept_`

### 5. Dependencies
Cross-Section dependencies declared with `_Depends: X.X_`:
- If Section 2-3 requires concepts from 2-1, the write task for 2-3 depends on 2-1's task
- Illustration tasks depend on their Section's write task

### 6. Sizing
- Each Write task covers exactly one Section
- Large Sections (complex topics, extensive hands-on) are still one task but noted as larger scope
- Illustration tasks are separate from write tasks

### 7. Requirements Coverage
- Every learning objective must appear in at least one task
- Map objectives to tasks explicitly (e.g., "Requirements: 3.1, 3.2")

## Task Plan Review Gate

Before writing tasks.md, verify:
- Every learning objective is mapped to at least one task
- Every Section in design.md has a write/update task
- Dependencies form a valid DAG (no cycles)
- Parallel markers `(P)` only on truly independent tasks
- No implicit prerequisites (if setup needed, it's a separate task)
