// import { isFirestoreTimestamp, toDate } from "../utils/timeAgo";
// import Constant from "../constants";
// export type GenreNovel =
//   | "fantasy"
//   | "science-fiction"
//   | "mystery"
//   | "thriller"
//   | "romance"
//   | "horror"
//   | "historical-fiction"
//   | "young-adult"
//   | "dystopian"
//   | "adventure"
//   | "literary-fiction"
//   | "non-fiction"
//   | "biography"
//   | "self-help"
//   | "poetry"
//   | "graphic-novel"
//   | "children"
//   | "classic"
//   | "magical-realism"
//   | "urban-fantasy"
//   | "crime";

// export type NovelStatus =
//   | "active"
//   | "archived"
//   | "deleted"
//   | "published"
//   | "in_review"
//   | "approved";

export type SubmissionStatus =
  | "submitted"
  | "approved"
  | "rejected"
  | "pending_revision"
  | "none"
  | "in_review";
export type ReviewStatus =
  | "approved"
  | "rejected"
  | "pending_revision"
  | "in_review";

export type NotificationType =
  | "submission_submitted"
  | "submission_approved"
  | "submission_rejected"
  | "submission_needs_clarification"
  | "submission_published";

// export interface Novel {
//   id: string;
//   title: string;
//   createdBy: string;
//   createdAt: Date;
//   updatedBy: string;
//   updatedAt: Date;
//   status: NovelStatus;
//   isCollaborative: boolean;
//   collaborators: string[];
//   teamId: string | null;
//   coverImage: string;
//   synopsis: string;
//   language: string;
//   penName: string;
//   genre?: GenreNovel[];
//   totalWords: number;
//   countryCode: KEY_COUNTRY_CODE;
//   totalChapters: number;
//   currentSubmissionId?: string;
//   submissionStatus?: SubmissionStatus;
//   publicationDate?: Date;
//   authorCurrentName?: string;
//   isPublishedToApp: boolean;
//   isPublishedToAppAt?: Date;
// }

// export type KEY_COUNTRY_CODE = keyof typeof Constant.COUNTRY_CODES;
// export interface NovelJson {
//   id: string;
//   title: string;
//   created_by: string;
//   created_at: { seconds: number; nanoseconds: number } | FieldValue;
//   updated_by: string;
//   updated_at: { seconds: number; nanoseconds: number } | FieldValue;
//   status: NovelStatus;
//   is_collaborative: boolean;
//   collaborators: string[];
//   team_id: string | null;
//   language: string;
//   cover_image: string;
//   synopsis: string;
//   genre: GenreNovel[];
//   total_chapters: number;
//   total_words: number;
//   current_submission_id?: string;
//   country_code: KEY_COUNTRY_CODE;
//   submission_status?: SubmissionStatus;
//   publication_date?: { seconds: number; nanoseconds: number } | FieldValue;
//   author_current_name?: string;
//   is_published_to_app: boolean;
//   is_published_to_app_at?:
//     | { seconds: number; nanoseconds: number }
//     | FieldValue;
//   pen_name?: string;
// }

// export interface Submission {
//   id: string;
//   submissionId: string;
//   submissionNotes: string;
//   submissionStatus: SubmissionStatus;
//   submittedBy: string;
//   submittedAt: Date;
//   parentSubmissionId: string | null;
// }

// export interface SubmissionJson {
//   submission_id: string;
//   submission_notes: string;
//   submission_status: SubmissionStatus;
//   submitted_by: string;
//   submitted_at: { seconds: number; nanoseconds: number } | FieldValue;
//   parent_submission_id: string | null;
// }

// export interface Review {
//   id: string;
//   reviewId: string;
//   reviewerId: string;
//   status: ReviewStatus;
//   notes: string;
//   createdAt: Date;
//   updatedAt: Date;
//   submissionId: string;
// }

// export interface ReviewJson {
//   review_id: string;
//   reviewer_id: string;
//   status: ReviewStatus;
//   notes: string;
//   created_at: { seconds: number; nanoseconds: number } | FieldValue;
//   updated_at: { seconds: number; nanoseconds: number } | FieldValue;
//   submission_id: string;
// }

// export type GenrePayloadFirestoreMobile = {
//   value: string;
//   text: string;
//   selected: boolean;
// };
// export interface Notification {
//   id: string;
//   notificationId: string;
//   message: string;
//   type: NotificationType;
//   novelId: string;
//   submissionId: string;
//   reviewId: string | null;
//   createdAt: Date;
//   read: boolean;
// }

// export interface NotificationJson {
//   notification_id: string;
//   message: string;
//   type: NotificationType;
//   novel_id: string;
//   submission_id: string;
//   review_id: string | null;
//   created_at: { seconds: number; nanoseconds: number } | FieldValue;
//   read: boolean;
// }

// export class NovelConverter {
//   static async fromJson(json: NovelJson): Promise<Novel> {
//     // Convert Firestore timestamp to Date if necessary
//     console.log("DATA SEBELUM DINCOVERTE", json);
//     const createdAt =
//       json.created_at instanceof Date
//         ? json.created_at
//         : isFirestoreTimestamp(json.created_at)
//           ? toDate(json.created_at)
//           : new Date();

//     const updatedAt =
//       json.updated_at instanceof Date
//         ? json.updated_at
//         : isFirestoreTimestamp(json.updated_at)
//           ? toDate(json.updated_at)
//           : new Date();
//     const isPublishedToAppAt =
//       json.is_published_to_app_at && json.is_published_to_app_at instanceof Date
//         ? json.is_published_to_app_at
//         : isFirestoreTimestamp(json.is_published_to_app_at)
//           ? toDate(json.is_published_to_app_at)
//           : undefined;
//     return {
//       id: json.id,
//       title: json.title,
//       createdBy: json.created_by,
//       createdAt,
//       updatedBy: json.updated_by,
//       updatedAt,
//       status: json.status,
//       isCollaborative: json.is_collaborative,
//       collaborators: json.collaborators,
//       teamId: json.team_id,
//       coverImage: json.cover_image,
//       language: json.language,
//       submissionStatus: json.submission_status,
//       // submissionNotes: json.submission_notes,
//       synopsis: json.synopsis,
//       // revisionNotes: json.revision_notes,
//       genre: json.genre,
//       totalChapters: json.total_chapters,
//       totalWords: json.total_words,
//       authorCurrentName: json.author_current_name,
//       currentSubmissionId: json.current_submission_id,
//       isPublishedToApp: json.is_published_to_app ?? false,
//       isPublishedToAppAt: isPublishedToAppAt,
//       penName: json.pen_name ?? "",
//       countryCode: json.country_code,
//     };
//   }

//   static toJson(novel: Novel): NovelJson {
//     return {
//       id: novel.id,
//       title: novel.title,
//       created_by: novel.createdBy,
//       // Convert Date to Firestore timestamp format
//       created_at: {
//         seconds: Math.floor(novel.createdAt.getTime() / 1000),
//         nanoseconds: (novel.createdAt.getTime() % 1000) * 1000000,
//       },
//       updated_by: novel.updatedBy,
//       updated_at: {
//         seconds: Math.floor(novel.updatedAt.getTime() / 1000),
//         nanoseconds: (novel.updatedAt.getTime() % 1000) * 1000000,
//       },
//       status: novel.status,
//       is_collaborative: novel.isCollaborative,
//       collaborators: novel.collaborators,
//       team_id: novel.teamId,
//       cover_image: novel.coverImage,
//       language: novel.language,

//       synopsis: novel.synopsis,
//       genre: novel.genre ?? [],
//       total_chapters: novel.totalChapters,
//       total_words: novel.totalWords,
//       author_current_name: novel.authorCurrentName,
//       // is_published_to_app_at: novel.isPublishedToAppAt,
//       is_published_to_app: novel.isPublishedToApp,
//       country_code: novel.countryCode,
//     };
//   }
// }

// export interface Team {
//   id: string;
//   team_name: string;
//   created_by: string;
//   created_at: Date;
//   updated_by: string;
//   updated_at: Date;
//   members: string[];
//   novels: string[];
// }

// export interface PaginatedNovels {
//   novels: Novel[];
//   lastVisible?: string; // ID dokumen terakhir untuk pagination
//   hasMore: boolean; // Menunjukkan apakah ada data lagi
// }
// // types/novel.ts
