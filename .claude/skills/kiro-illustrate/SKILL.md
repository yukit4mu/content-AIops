---
name: kiro-illustrate
description: |
  Generate conceptual diagrams using Gemini Pro and insert image references into content.
  Supports scan (identify insertion points), generate (create images), and full (scan + generate) workflows.
  Images are stored in the assets folder; content references them via {{image: name}} template variables.
argument-hint: "<scope|scan|generate> [target]"
---

# kiro-illustrate - Conceptual Diagram Generation

Generate conceptual diagrams with Gemini Pro's image generation API and insert `{{image: name}}` references into content.
Visualize intuitive mental models that are difficult to express with Mermaid.

## Prerequisites

### API Key

Check that the `GEMINI_API_KEY` environment variable is set before execution. If not set, guide the user:

1. Create an API key at [Google AI Studio](https://aistudio.google.com/apikey)
2. Add to `~/.zshrc` (or `~/.bashrc`):
   ```bash
   export GEMINI_API_KEY="your-key-here"
   ```
3. Run `source ~/.zshrc` to apply

### Directory Setup

On first execution, auto-create the following directory if it doesn't exist:

```
assets/diagrams/
├── output/    # Generated images (.jpg/.png)
└── prompts/   # Prompt records (.md) for regeneration/improvement
```

## Modes

### 1. scan (Identify Insertion Points)

```
/kiro-illustrate scan Chapter 2
/kiro-illustrate scan 2-1
```

Read the target Sections, identify where AI-generated images would be most effective, and report findings. No image generation occurs in this mode.

**Steps:**

1. Read all target Section files
2. Evaluate each Section against the 5 criteria in `references/criteria.md`
3. Check existing Mermaid diagrams; exclude locations where Mermaid is sufficient
4. Report for each insertion point:
   - Section name
   - Insertion position (after the introductory narrative)
   - Why an image is needed (which criterion applies)
   - Proposed image name (English, hyphen-separated)
   - Prompt outline (content summary only)

### 2. generate (Image Generation)

```
/kiro-illustrate generate event-loop
/kiro-illustrate generate "Event loop concept diagram" --name event-loop
```

Generate the specified image and insert a `{{image: name}}` reference into the target Section.

**Steps:**

1. Read `references/style-guide.md` and compose the prompt following style rules
2. Execute the generation script:
   ```bash
   node .claude/skills/kiro-illustrate/scripts/generate-image.js "<prompt>" --name <name>
   ```
3. Verify the generated image (use Read tool to display)
4. If quality is acceptable, insert the template variable reference at the appropriate position in the target Section:
   ```markdown
   {{image: <name>}}
   ```
   - The `<name>` must exactly match the filename (without extension) in `assets/diagrams/output/`

### 3. Full Workflow (scan + generate)

```
/kiro-illustrate Chapter 2
/kiro-illustrate 2-1
```

Execute scan, get user confirmation, then generate in sequence.

**Steps:**

1. Run scan mode to identify insertion points and present the list
2. Ask the user: "Select which images to generate (or all)"
3. Generate selected images via generate mode, one by one

## Image Reference Format

Content files use template variable syntax to reference images:

```markdown
{{image: event-loop-concept}}
```

- The value must match the filename (without extension) in `assets/diagrams/output/`
- The actual image files in the folder serve as the catalog — no manifest file is needed
- Build tools or rendering pipelines can later resolve `{{image: name}}` to the appropriate path and format

## Generation Script

```bash
node .claude/skills/kiro-illustrate/scripts/generate-image.js "<prompt>" [options]
```

| Option | Default | Description |
|--------|---------|-------------|
| --name | (none) | Filename (English, hyphen-separated). Also auto-saves the prompt |
| --aspect | 16:9 | Aspect ratio |
| --resolution | 4k | Resolution |
| --output | assets/diagrams/output/ | Output path |
| --flash | (none) | Use Flash model (faster, lower quality) |

## Mermaid vs. AI Image

| Purpose | Tool | Placement |
|---------|------|-----------|
| Accurate process flows, structural relationships (How it works) | Mermaid | In the body text |
| Mental models, bird's-eye views, metaphor visualization (How to think about it) | kiro-illustrate | After the introductory narrative |

When in doubt, consult `references/criteria.md`.

## References

| File | Content | When to read |
|------|---------|--------------|
| `references/style-guide.md` | Prompt composition rules, templates, color scheme, type-specific guides | During generate |
| `references/criteria.md` | 5 criteria for image insertion, Mermaid distinction flowchart | During scan |
