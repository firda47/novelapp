// import { User } from "firebase/auth";
// import { isFirestoreTimestamp } from "../utils/timeAgo";
// import { FieldValue } from "firebase-admin/firestore";
// export type UserRole = "user" | "admin";
// // export interface UserProfile {
// //   displayName?: string;
// //   email?: string;
// //   createdAt?: Date; // ISO string
// //   keepLoggedIn?: boolean;
// //   role: UserRole;
// //   totalNovels?: number;
// //   publishedNovels?: number;
// //   draftNovels?: number;
// //   novelIds?: string[];
// //   lastNovelCreatedAt?: string; // ISO string
// //   archiveNovels?: number;
// //   id: string;
// //   inReviewNovels?: number;
// //   photoUrl: string;

// //   fullName: string;
// // }
// // // types/user.ts
// // export interface UserProfileJson {
// //   display_name: string;
// //   email: string;
// //   created_at: Date | { seconds: number; nanoseconds: number };
// //   keep_logged_in: boolean;
// //   total_novels: number;
// //   published_novels: number;
// //   draft_novels: number;
// //   novel_ids?: string[];
// //   last_novel_created_at?: Date | { seconds: number; nanoseconds: number };
// //   archive_novels?: number;
// //   role: UserRole;
// //   id: string;
// //   full_name: string;
// //   in_review_novels?: number;
// //   photo_url: string;
// //   // Field tambahan sesuai saran
// // }

// // TODO;

// export interface UserProfile {
//   id: string;
//   displayName?: string;
//   email?: string;
//   fullName?: string;
//   createdAt?: Date; // ISO string
//   keepLoggedIn?: boolean;
//   role: UserRole;
//   totalNovels?: number;
//   publishedNovels?: number;
//   draftNovels?: number;
//   inReviewNovels?: number;
//   archiveNovels?: number;
//   novelIds?: string[];
//   lastNovelCreatedAt?: string; // ISO string
//   phone: string;
//   photoUrl?: string;
//   bio?: string;
//   socialLinks?: {
//     facebook?: string;
//     x?: string;
//     linkedin?: string;
//     instagram?: string;
//   };
//   address?: {
//     country?: string;
//     cityState?: string;
//     postalCode?: string;
//     taxId?: string;
//   };
//   hasLoggedIn: boolean;
// }

// export interface UserProfileJson {
//   id: string;
//   display_name?: string;
//   email?: string;
//   full_name?: string;
//   created_at?: { seconds: number; nanoseconds: number } | FieldValue;
//   keep_logged_in?: boolean;
//   role: UserRole;
//   total_novels?: number;
//   published_novels?: number;
//   draft_novels?: number;
//   in_review_novels?: number;
//   archive_novels?: number;
//   novel_ids?: string[];
//   last_novel_created_at?: { seconds: number; nanoseconds: number } | FieldValue;
//   photo_url?: string;
//   bio?: string;
//   phone?: string;
//   social_links?: {
//     facebook?: string;
//     x?: string;
//     linkedin?: string;
//     instagram?: string;
//   };
//   address?: {
//     country?: string;
//     city_state?: string;
//     postal_code?: string;
//     tax_id?: string;
//   };
//   has_logged_in: boolean;
// }

// export interface ExtendedUser {
//   auth: User | null; // Data dari Firebase Auth
//   profile: UserProfile | null; // Data dari Firestore
// }

// export class UserProfileConverter {
//   static fromJson(json: UserProfileJson): UserProfile {
//     const createdAt =
//       json.created_at instanceof Date
//         ? json.created_at
//         : isFirestoreTimestamp(json.created_at)
//         ? new Date(
//             json.created_at.seconds * 1000 +
//               json.created_at.nanoseconds / 1000000
//           )
//         : new Date();

//     return {
//       displayName: json.display_name,
//       email: json.email,
//       keepLoggedIn: json.keep_logged_in,
//       createdAt,
//       role: json.role,
//       id: json.id,
//       fullName: json.full_name,
//       photoUrl: json.photo_url,
//       inReviewNovels: json.in_review_novels,
//       phone: json.phone ?? "",
//       hasLoggedIn: json.has_logged_in,
//       // Tambahkan mapping lain jika diperlukan
//     };
//   }

//   static toJson(profile: UserProfile): UserProfileJson {
//     const createdDate = profile.createdAt
//       ? new Date(profile.createdAt)
//       : new Date();

//     return {
//       display_name: profile.displayName ?? "",
//       email: profile.email ?? "",
//       keep_logged_in: profile.keepLoggedIn ?? false,
//       created_at: {
//         seconds: Math.floor(createdDate.getTime() / 1000),
//         nanoseconds: (createdDate.getTime() % 1000) * 1_000_000,
//       },
//       total_novels: profile.totalNovels || 0, // Default jika tidak tersedia
//       published_novels: profile.publishedNovels || 0,
//       draft_novels: profile.draftNovels || 0,
//       archive_novels: profile.archiveNovels || 0,
//       novel_ids: [],
//       // last_novel_created_at: createdDate,
//       role: profile.role,
//       id: profile.id,
//       full_name: profile.fullName,
//       has_logged_in: profile.hasLoggedIn,
//       photo_url: profile.photoUrl,
//     };
//   }
// }

// // TODO
