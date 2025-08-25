import { ChapterResponse } from "../lib/dtos/novel-dto";

function normalizeTextPreserveLeadingSpaces(text: string) {
  // Ganti semua &nbsp; dengan spasi biasa
  let replaced = text.replace(/&nbsp;/g, " ");
  // Trim trailing spaces tapi pertahankan leading spaces
  replaced = replaced.replace(/\s+$/, "");
  return replaced;
}
function isSignificantChange(oldData: any, newData: any): boolean {
  const oldBlocks = oldData.blocks || [];
  const newBlocks = newData.blocks || [];

  if (oldBlocks.length !== newBlocks.length) return true;

  for (let i = 0; i < newBlocks.length; i++) {
    const oldBlock = oldBlocks[i];
    const newBlock = newBlocks[i];

    if (oldBlock.type !== newBlock.type) return true;

    const oldText = normalizeTextPreserveLeadingSpaces(
      oldBlock?.data?.text || ""
    );
    const newText = normalizeTextPreserveLeadingSpaces(
      newBlock?.data?.text || ""
    );

    if (oldText !== newText) return true;
  }

  return false; // No meaningful change
}

function parserHeader(parsed: string) {
  if (!parsed) {
    return -1;
  }
  const content = JSON.parse(parsed);
  return content.blocks.filter((block: any) => block.type === "header");
}

export interface EditorJSBlock {
  id: string;
  type: "header" | "paragraph";
  data: { text: string; level?: number };
}

export interface EditorJSPayload {
  time: number;
  blocks: EditorJSBlock[];
  version: string;
}

/**
 * Converts EditorJS content to plain text, mimicking the Go implementation.
 * Ensures exactly one header block and processes paragraphs, removing HTML tags.
 */
export function convertEditorJSToPlainText(content: string): string {
  try {
    const payload: EditorJSPayload = JSON.parse(content);

    // Validate exactly one header block
    const headerCount = payload.blocks.filter(
      (block) => block.type === "header"
    ).length;
    if (headerCount !== 1) {
      throw new Error("Exactly one header block is required");
    }

    // Regex to remove HTML tags
    const htmlTagRegex = /<[^>]+>/g;

    // Convert paragraphs to plain text
    const paragraphs = payload.blocks
      .filter((block) => block.type === "paragraph")
      .map((block) => {
        const text = block.data.text || "";
        // Remove HTML tags and trim whitespace
        return text.replace(htmlTagRegex, "").trim();
      })
      .filter((text) => text !== "");

    return paragraphs.join("\n\n");
  } catch (error: any) {
    throw new Error(`Invalid EditorJS JSON: ${error.message}`);
  }
}

/**
 * Validates if the content is a valid EditorJS string or just a plain string.
 * Returns 'editorjs' if valid EditorJS, 'string' if plain string, or throws an error if invalid.
 */
export function validateContentType(content: string): "editorjs" | "string" {
  try {
    // Check if content is empty or not a string
    if (typeof content !== "string" || content.trim() === "") {
      throw new Error("Content must be a non-empty string");
    }

    // Try parsing as JSON
    const parsed = JSON.parse(content);

    // Check if it matches EditorJS structure
    if (
      parsed &&
      typeof parsed === "object" &&
      "time" in parsed &&
      "blocks" in parsed &&
      Array.isArray(parsed.blocks) &&
      "version" in parsed
    ) {
      return "editorjs";
    }

    // If JSON parsing succeeds but doesn't match EditorJS structure, it's invalid
    throw new Error("Invalid EditorJS format");
  } catch (error) {
    // If JSON parsing fails, assume it's a plain string
    return "string";
  }
}

/**
 * Converts plain text and title to EditorJS format for a chapter.
 * Splits text by newlines to create separate paragraph blocks.
 */
export function convertToEditorJS(chapter: ChapterResponse): string {
  const paragraphs = chapter.content.split("\n").filter((p) => p.trim() !== "");
  const blocks: EditorJSBlock[] = [
    {
      id: crypto.randomUUID().slice(0, 11),
      type: "header",
      data: { text: chapter.title, level: 1 },
    },
    ...paragraphs.map(
      (text) =>
        ({
          id: crypto.randomUUID().slice(0, 11),
          type: "paragraph",
          data: { text: text.trim() },
        }) as EditorJSBlock
    ),
  ];

  const payload: EditorJSPayload = {
    time: Date.now(),
    blocks,
    version: "2.31.0-rc.7",
  };

  return JSON.stringify(payload);
}

/**
 * Updates word_count and paragraph_count for a chapter based on content.
 */
export function updateChapterCounts(chapter: ChapterResponse): ChapterResponse {
  let word_count = 0;
  let paragraph_count = 0;
  let content = chapter.content;

  const contentType = validateContentType(chapter.content);
  if (contentType === "editorjs") {
    content = convertEditorJSToPlainText(chapter.content);
  }

  // Split content into paragraphs
  const paragraphs = content.split("\n").filter((p) => p.trim() !== "");
  paragraph_count = paragraphs.length;

  // Calculate word count
  word_count = paragraphs
    .map((p) => p.split(/\s+/).filter((word) => word.length > 0).length)
    .reduce((sum, count) => sum + count, 0);

  return {
    ...chapter,
    word_count,
    paragraph_count,
  };
}

/**
 * Sanitizes input text to prevent XSS by escaping HTML characters.
 */
export function sanitizeInput(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Merges multiple chapters' content into a single plain text string.
 * Optionally includes chapter titles as headers in the output.
 */
export function mergeChaptersToPlainText(
  chapters: ChapterResponse[],
  includeTitles: boolean = true
): string {
  const result: string[] = [];

  for (const chapter of chapters) {
    const contentType = validateContentType(chapter.content);
    let plainText =
      contentType === "editorjs"
        ? convertEditorJSToPlainText(chapter.content)
        : chapter.content;

    if (includeTitles) {
      result.push(chapter.title);
    }
    result.push(plainText);
  }

  return result.join("\n\n");
}

/**
 * Splits a plain text string into multiple chapters based on a delimiter.
 * Assumes the first line of each section is the chapter title.
 */
export function splitPlainTextToChapters(
  text: string,
  delimiter: string = "\n\n"
): ChapterResponse[] {
  const sections = text.split(delimiter).filter((s) => s.trim() !== "");
  const chapters: ChapterResponse[] = [];
  const now = new Date().toISOString();

  for (const section of sections) {
    const lines = section.split("\n").filter((line) => line.trim() !== "");
    if (lines.length === 0) continue;

    const title = lines[0];
    const content = lines.slice(1).join("\n");
    const editorJSContent = convertToEditorJS({
      chapter_id: 0, // Placeholder, should be set by DB
      title,
      content,
      word_count: 0,
      paragraph_count: 0,
      created_at: now,
      updated_at: now,
      is_published: false,
    });

    const chapter = updateChapterCounts({
      chapter_id: chapters.length + 1,
      title,
      content: editorJSContent,
      word_count: 0,
      paragraph_count: 0,
      created_at: now,
      updated_at: now,
      is_published: false,
    });

    chapters.push(chapter);
  }

  return chapters;
}

export {
  isSignificantChange,
  parserHeader,
  normalizeTextPreserveLeadingSpaces,
};
