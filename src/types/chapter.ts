import { isFirestoreTimestamp, toDate } from "../utils/timeAgo";

export interface Chapter {
  id: string;
  name: string;
  path: string;
  documents?: any; // Bisa diperketat jika struktur Editor.js diketahui
  updatedAt: Date;
  createdAt: Date;
  wordCount: number; // Ubah dari NumberConstructor ke number
  paragraphCount: number;
}

// Helper interface for Firestore JSON data (snake_case)
export interface ChapterJson {
  id: string;
  name: string;
  path: string;
  documents?: any;
  updated_at: { seconds: number; nanoseconds: number } | Date; // Mendukung serverTimestamp
  word_count: number;
  paragraph_count: number;
  created_at: { seconds: number; nanoseconds: number } | Date;
}

export class ChapterConverter {
  static fromJson(json: ChapterJson): Chapter {
    const createdAt =
      json.created_at instanceof Date
        ? json.created_at
        : isFirestoreTimestamp(json.created_at)
        ? toDate(json.created_at)
        : new Date();

    const updatedAt =
      json.updated_at instanceof Date
        ? json.updated_at
        : isFirestoreTimestamp(json.updated_at)
        ? toDate(json.created_at)
        : new Date();

    return {
      id: json.id,
      name: json.name,
      path: json.path,
      documents: json.documents,
      updatedAt,
      createdAt,
      wordCount: json.word_count,
      paragraphCount: json.paragraph_count,
    };
  }

  static toJson(chapter: Chapter): ChapterJson {
    return {
      id: chapter.id,
      name: chapter.name,
      path: chapter.path,
      documents: chapter.documents,
      updated_at: {
        seconds: Math.floor(chapter.updatedAt.getTime() / 1000),
        nanoseconds: (chapter.updatedAt.getTime() % 1000) * 1000000,
      },
      word_count: chapter.wordCount,
      paragraph_count: chapter.paragraphCount,
      created_at: {
        seconds: Math.floor(chapter.createdAt.getTime() / 1000),
        nanoseconds: (chapter.createdAt.getTime() % 1000) * 1000000,
      },
    };
  }
}
