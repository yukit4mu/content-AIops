# Steering Principles for Content Projects

Steering files are **content project memory**, not exhaustive specifications.

---

## Content Granularity

### Golden Rule
> "If new content follows existing conventions, steering shouldn't need updating."

### Do Document
- Content philosophy decisions (why this audience, why this approach)
- Writing conventions (tone, persona, terminology patterns)
- Structural patterns (how Chapters and Sections are organized)
- Tool decisions (which tools for diagrams, images, references)
- Quality standards (what defines "done" for a Section)

### Do NOT Document
- Every Section title or topic
- Specific content from individual Sections
- Reference material URLs (these belong in design.md)
- Temporary project state or in-progress decisions
- `.kiro/settings/` contents (settings are metadata, not project knowledge)

### Example Comparison

**Bad** (Inventory-like):
```markdown
- Section 1-1: Docker とは
- Section 1-2: Docker のインストール
- Section 1-3: 最初のコンテナ
... (20+ topics)
```

**Good** (Project Memory):
```markdown
## Content Structure (`curriculums/`)
2-layer hierarchy: Chapter > Section
- Chapters grouped by theme, Sections are atomic learning units
- Each Section has a type: Concept, Hands-on, or Mixed
- Dependencies between Sections are explicit (Depends field)
```

---

## Security

Never include:
- API keys, passwords, credentials
- Database URLs, internal IPs
- Secrets or sensitive data

---

## Quality Standards

- **Single domain**: One topic per file
- **Concrete examples**: Show conventions with examples
- **Explain rationale**: Why decisions were made
- **Maintainable size**: 100-200 lines typical

---

## Preservation (when updating)

- Preserve user sections and custom examples
- Additive by default (add, don't replace)
- Add `updated_at` timestamp
- Note why changes were made

---

## Notes

- Templates are starting points, customize as needed
- All steering files loaded as project memory
- Light references to `.kiro/specs/` and `.kiro/steering/` are acceptable
- Custom files equally important as core files

---

## File-Specific Focus

- **product.md**: Content philosophy, audience, learning outcomes (not topic lists)
- **tech.md**: Reference materials, tools, quality standards (not every URL)
- **structure.md**: Organization conventions, naming patterns (not directory trees)
- **Custom files**: Specialized conventions (writing-rules, references, illustration-guide)
