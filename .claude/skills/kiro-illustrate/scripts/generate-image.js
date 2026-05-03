#!/usr/bin/env node
/**
 * Gemini image generation script (for conceptual diagrams)
 *
 * Default: Pro model / 16:9 / 4K
 * Output: assets/diagrams/output/
 * Prompts: assets/diagrams/prompts/
 *
 * Usage:
 *   node generate-image.js "Event loop concept diagram" --name event-loop
 *   node generate-image.js "Clean Architecture layers" --name clean-architecture-layers
 */

const fs = require("fs");
const path = require("path");

const MODELS = {
  flash: "gemini-2.0-flash-preview-image-generation",
  pro: "gemini-3-pro-image-preview",
};

// Detect project root (look for .git directory)
function findProjectRoot(startDir) {
  let dir = startDir || process.cwd();
  while (dir !== path.dirname(dir)) {
    if (fs.existsSync(path.join(dir, ".git"))) return dir;
    dir = path.dirname(dir);
  }
  return process.cwd();
}

function getGeminiApiKey() {
  const envKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (envKey) return envKey;

  throw new Error(
    "Gemini API key not found. Please set the GEMINI_API_KEY environment variable."
  );
}

/**
 * Save prompt as a Markdown file
 */
function savePrompt(promptsDir, name, prompt, options) {
  const filename = `${name}.md`;
  const filepath = path.join(promptsDir, filename);

  const content = `# ${name}

**Model**: ${options.model || "pro"} | **Aspect ratio**: ${options.aspectRatio || "16:9"} | **Resolution**: ${options.resolution || "4k"}

## Prompt

\`\`\`
${prompt}
\`\`\`

## Generated

${new Date().toISOString().slice(0, 10)}
`;

  fs.writeFileSync(filepath, content);
  console.log(`Prompt saved: ${filepath}`);
}

async function generateImage(options) {
  const {
    prompt,
    aspectRatio = "16:9",
    outputPath,
    model = "pro",
    resolution = "4k",
    name,
  } = options;

  const apiKey = getGeminiApiKey();
  const modelId = MODELS[model] || MODELS.pro;
  const modelLabel = model === "pro" ? "Pro" : "Flash";

  console.log(`[${modelLabel}] Generating: "${prompt.substring(0, 80)}..."`);
  console.log(`Aspect ratio: ${aspectRatio}`);
  console.log(`Resolution: ${resolution}`);

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${apiKey}`;

  // Enhance prompt
  let enhancedPrompt = prompt;
  if (model === "pro") {
    if (prompt.length < 50) {
      enhancedPrompt = `Create a high-quality, detailed image: ${prompt}. Pay attention to composition, lighting, and fine details.`;
    }
    if (resolution === "4k") {
      enhancedPrompt +=
        " Render at maximum 4K quality with exceptional detail.";
    }
  }

  const requestBody = {
    contents: [{ parts: [{ text: enhancedPrompt }] }],
    generationConfig: {
      responseModalities: ["TEXT", "IMAGE"],
      imageConfig: {
        aspectRatio: aspectRatio,
        imageSize:
          { "4k": "4K", "2k": "2K", "1k": "1K", high: "1K" }[
            resolution.toLowerCase()
          ] || "4K",
      },
    },
  };

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API Error: ${response.status} - ${errorText}`);
  }

  const result = await response.json();

  if (!result.candidates || !result.candidates[0]?.content?.parts) {
    console.error("API response:", JSON.stringify(result, null, 2));
    throw new Error("No image was generated");
  }

  const images = [];
  for (const part of result.candidates[0].content.parts) {
    if (part.inlineData && part.inlineData.mimeType?.startsWith("image/")) {
      images.push({
        data: Buffer.from(part.inlineData.data, "base64"),
        mimeType: part.inlineData.mimeType,
      });
    }
  }

  if (images.length === 0) {
    console.error(
      "Parts:",
      JSON.stringify(result.candidates[0].content.parts, null, 2)
    );
    throw new Error("No image was generated (no image parts)");
  }

  // Determine output directory
  const projectRoot = findProjectRoot();
  const defaultOutputDir = path.join(projectRoot, "assets/diagrams/output");
  const promptsDir = path.join(projectRoot, "assets/diagrams/prompts");

  const outputDir =
    outputPath &&
    fs.statSync(outputPath, { throwIfNoEntry: false })?.isDirectory()
      ? outputPath
      : outputPath
        ? path.dirname(outputPath)
        : defaultOutputDir;

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Save prompt
  if (name) {
    if (!fs.existsSync(promptsDir)) {
      fs.mkdirSync(promptsDir, { recursive: true });
    }
    savePrompt(promptsDir, name, prompt, { model, aspectRatio, resolution });
  }

  const savedPaths = [];
  const timestamp = new Date()
    .toISOString()
    .replace(/[:.]/g, "-")
    .slice(0, 19);

  for (let i = 0; i < images.length; i++) {
    const ext = images[i].mimeType === "image/png" ? "png" : "jpg";
    let filename;

    if (
      outputPath &&
      !fs.statSync(outputPath, { throwIfNoEntry: false })?.isDirectory()
    ) {
      filename = path.basename(outputPath);
    } else if (name) {
      filename =
        images.length === 1 ? `${name}.${ext}` : `${name}_${i + 1}.${ext}`;
    } else {
      filename = `image_${timestamp}_${i + 1}.${ext}`;
    }

    const fullPath = path.join(outputDir, filename);

    fs.writeFileSync(fullPath, images[i].data);
    savedPaths.push(fullPath);
    console.log(`Saved: ${fullPath}`);
  }

  return savedPaths;
}

// CLI execution
if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    console.log(`Usage: node generate-image.js <prompt> [options]

Options:
  --name <name>    Filename (English, hyphen-separated) [recommended]
  --aspect <ratio> Aspect ratio (default: 16:9)
  --resolution <r> Resolution (default: 4k)
  --output <path>  Output path (default: assets/diagrams/output/)
  --flash          Use Flash model (faster, lower quality)

Examples:
  node generate-image.js "Event loop concept" --name event-loop
  node generate-image.js "Clean Architecture layers" --name clean-architecture-layers
  node generate-image.js "SPA vs MPA comparison" --name spa-vs-mpa
`);
    process.exit(1);
  }

  // Default: Pro / 16:9 / 4K
  const options = { model: "pro", aspectRatio: "16:9", resolution: "4k" };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--flash") {
      options.model = "flash";
    } else if (args[i] === "--pro") {
      options.model = "pro";
    } else if (args[i] === "--aspect" && args[i + 1]) {
      options.aspectRatio = args[++i];
    } else if (args[i] === "--resolution" && args[i + 1]) {
      options.resolution = args[++i];
    } else if (args[i] === "--output" && args[i + 1]) {
      options.outputPath = args[++i];
    } else if (args[i] === "--name" && args[i + 1]) {
      options.name = args[++i];
    } else if (!args[i].startsWith("--")) {
      options.prompt = args[i];
    }
  }

  if (!options.prompt) {
    console.error("Error: Please specify a prompt");
    process.exit(1);
  }

  generateImage(options)
    .then((paths) => console.log("\nGeneration complete:", paths.join(", ")))
    .catch((err) => {
      console.error("Error:", err.message);
      process.exit(1);
    });
}

module.exports = { generateImage };
