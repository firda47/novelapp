// utils/contentAnalyzer.ts
interface ContentAnalysis {
  wordCount: number;
  paragraphCount: number;
  headerCount: number;
  forbiddenWords: { word: string; sentences: string[] }[];
  sensitiveContent: { sentence: string; reason: string }[];
}

export function analyzeChapterContent(
  documents: string,
  forbiddenWords: string[] = []
): ContentAnalysis {
  try {
    const parsed = JSON.parse(documents);
    if (!parsed.blocks || !Array.isArray(parsed.blocks)) {
      return {
        wordCount: 0,
        paragraphCount: 0,
        headerCount: 0,
        forbiddenWords: [],
        sensitiveContent: [],
      };
    }

    let wordCount = 0;
    let paragraphCount = 0;
    let headerCount = 0;
    const forbiddenWordsFound: { word: string; sentences: string[] }[] = [];
    const sensitiveContent: { sentence: string; reason: string }[] = [];

    // Daftar kata ujaran kebencian sederhana (bisa diperluas)
    const hateSpeechWords = ["hate", "violence", "racist", "discriminate"];
    const allForbiddenWords = [...forbiddenWords, ...hateSpeechWords].map((w) =>
      w.toLowerCase()
    );

    parsed.blocks.forEach((block: any) => {
      if (block.type === "header") {
        headerCount++;
        const text = block.data.text || "";
        wordCount += text.split(/\s+/).length;
      } else if (block.type === "paragraph") {
        paragraphCount++;
        const text = block.data.text || "";
        wordCount += text.split(/\s+/).length;

        // Pisahkan teks menjadi kalimat
        const sentences = text.split(/[.!?]+/).filter((s: string) => s.trim());

        sentences.forEach((sentence: string) => {
          const sentenceLower = sentence.toLowerCase();
          allForbiddenWords.forEach((word) => {
            if (sentenceLower.includes(word)) {
              const reason = forbiddenWords.includes(word)
                ? "Forbidden word detected"
                : "Potential hate speech detected";
              sensitiveContent.push({ sentence, reason });

              let wordEntry = forbiddenWordsFound.find(
                (entry) => entry.word === word
              );
              if (!wordEntry) {
                wordEntry = { word, sentences: [] };
                forbiddenWordsFound.push(wordEntry);
              }
              wordEntry.sentences.push(sentence);
            }
          });
        });
      }
    });

    return {
      wordCount,
      paragraphCount,
      headerCount,
      forbiddenWords: forbiddenWordsFound,
      sensitiveContent,
    };
  } catch (error) {
    console.error("Error analyzing chapter content:", error);
    return {
      wordCount: 0,
      paragraphCount: 0,
      headerCount: 0,
      forbiddenWords: [],
      sensitiveContent: [],
    };
  }
}

export function transformEditorJsToText(document: string) {
  if (!document) return "";

  let content = "";
  try {
    const parsed = JSON.parse(document);
    for (const block of parsed.blocks) {
      if (block.type === "paragraph") {
        let text = block.data.text
          .replace(/<mark[^>]*>/g, "")
          .replace(/<\/mark>/g, "")
          .replace(/<i[^>]*>/g, "")
          .replace(/<\/i>/g, "")
          .replace(/<em[^>]*>/g, "")
          .replace(/<\/em>/g, "")
          .replace(/&nbsp;/g, " ");
        content += text + "\n\n";
      }
    }
  } catch (err) {
    console.error("Gagal parse Editor.js document:", err);
  }
  return content.trim();
}
