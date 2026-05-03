# Writing Plan

## Task Format Template

Use whichever pattern fits the work breakdown:

### Writing task only
- [ ] {{NUMBER}}. {{TASK_DESCRIPTION}}{{PARALLEL_MARK}}
  - {{DETAIL_ITEM_1}} *(Include details only when needed. If the task stands alone, omit bullet items.)*
  - _Objectives: {{OBJECTIVE_IDS}}_

### Writing + sub-task structure
- [ ] {{MAJOR_NUMBER}}. {{CHAPTER_OR_SECTION_SUMMARY}}
- [ ] {{MAJOR_NUMBER}}.{{SUB_NUMBER}} Write Section {{SECTION_ID}}: {{SECTION_TITLE}}{{SUB_PARALLEL_MARK}}
  - Type: {{SECTION_TYPE}} (Concept / Hands-on / Mixed)
  - Follow {{SECTION_TYPE}} template from design writing rules
  - {{KEY_CONTENT_POINTS}}
  - Verify: {{OBSERVABLE_COMPLETION_CONDITION}} *(e.g., "learner can X after reading")*
  - _Objectives: {{OBJECTIVE_IDS}}_ *(IDs only; do not add descriptions.)*
  - _Depends: {{TASK_IDS}}_ *(Only for non-obvious cross-chapter dependencies. Most tasks omit this.)*
- [ ] {{MAJOR_NUMBER}}.{{SUB_NUMBER}} Create illustration for {{CONCEPT}}{{SUB_PARALLEL_MARK}}
  - Insert `{{image: descriptive-name}}` reference at {{LOCATION}}
  - Purpose: {{WHAT_IT_ILLUSTRATES}}
  - _Depends: {{WRITING_TASK_ID}}_ *(Write content first, then illustrate)*
- [ ] {{MAJOR_NUMBER}}.{{SUB_NUMBER}} Review Chapter {{CHAPTER_NUMBER}} for consistency
  - Check tone alignment with writing rules
  - Verify Section connections (next-Section references)
  - Validate terminology consistency
  - _Depends: {{ALL_CHAPTER_WRITING_TASKS}}_

> **Parallel marker**: Append ` (P)` only to tasks that can be executed in parallel (e.g., independent Sections across chapters). Omit the marker when running in `--sequential` mode.
>
> **Task types**: Writing tasks produce Section content. Illustration tasks generate images via `kiro-illustrate`. Review tasks verify consistency across a Chapter or the full content.
