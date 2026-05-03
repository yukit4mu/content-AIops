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
