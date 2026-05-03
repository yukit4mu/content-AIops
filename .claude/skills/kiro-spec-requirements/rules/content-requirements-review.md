# Content Requirements Review Gate

Before writing `requirements.md`, review the draft and repair local issues until the draft passes or a true scope ambiguity is discovered.

## Review Checklist

### 1. Persona Check
- Reader profile is specific enough to guide writing decisions
- Prerequisites are categorized and concrete (not "basic knowledge of X")
- Motivation connects to the content's goals

### 2. Goals Check
- Every goal uses an action verb (can do, can configure, can deploy)
- No knowledge-level goals (understands, knows, is familiar with)
- Each goal is independently testable
- Goals collectively cover the stated scope

### 3. Scope Check
- Included/excluded boundaries are explicit
- No ambiguous "gray areas" where two writers might disagree
- Adjacent content is referenced for excluded topics
- Scope aligns with persona's needs and prerequisites

### 4. Reference Check
- Major topic areas have at least one reference
- URLs are plausible (not obviously broken)
- References cover all goals
- No orphan references (referenced but not used by any goal)

### 5. Consistency Check
- Goals don't exceed scope boundaries
- Prerequisites don't include topics the content itself covers
- Persona's motivation aligns with the stated goals
- Reference coverage matches scope

## Bounded Review

- Max 2 repair passes for draft-local issues
- If a real scope ambiguity is found (two valid interpretations of what's in/out), stop and ask the user — do not resolve ambiguity by assumption
- If goals conflict with each other, stop and ask the user

## Output

After review:
- If passed: proceed to write requirements.md
- If failed (draft-local): repair and re-review (max 2 times)
- If failed (scope ambiguity): stop and present the ambiguity to the user
