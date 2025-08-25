"use server";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { newNovelRepository } from "@/src/lib/repository/novel-repository";
import { toNumber } from "@/src/utils/converter";
import { getServerSession } from "next-auth";
import { cookies } from "next/headers";

interface FormState {
  error?: string;
  success?: string;
  data?: {
    novel_id: number;
    title: string;
    pen_name: string;
    country_code: string;
    source_main_genre_id: number;
  };
  errors?: Array<{ field: string; message: string }>;
}
export async function createNovelAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken) {
    return {
      error: "Please sign in to create a novel",
      errors: [{ field: "session", message: "User not authenticated" }],
    };
  }

  const title = formData.get("title") as string;
  const penName = formData.get("pen_name") as string;
  const countryData = formData.get("country") as string;
  const novelStatus = formData.get("novel_status") as "ongoing" | "completed";
  const genderTarget = formData.get("gender_target") as
    | "male"
    | "female"
    | "neutral";
  const isCollaborative = formData.get("is_collaborative") === "on";
  const genres = formData.getAll("genres").map(Number);
  const rateAge = formData.get("rate_age") as string;
  const mainGenre = formData.get("main_genre") as string;

  // Validasi input
  const errors: Array<{ field: string; message: string }> = [];
  if (!title) {
    errors.push({
      field: "title",
      message: title
        ? "Title must be 40 characters or less"
        : "Title is required",
    });
  }
  if (!penName || penName.length < 3 || penName.length > 100) {
    errors.push({
      field: "pen_name",
      message: penName
        ? "Pen name must be between 3 and 100 characters"
        : "Pen name is required",
    });
  }
  if (!countryData) {
    errors.push({
      field: "country",
      message: "Please select a country and language",
    });
  }
  if (!mainGenre) {
    errors.push({
      field: "Main Genre",
      message: "Please select a Main Genre of novel you may want to add",
    });
  }
  if (!novelStatus) {
    errors.push({
      field: "novel_status",
      message: "Please select a novel status",
    });
  }
  if (!genderTarget) {
    errors.push({
      field: "gender_target",
      message: "Please select a gender target",
    });
  }
  if (genres.length === 0) {
    errors.push({
      field: "genres",
      message: "Please select at least one genre",
    });
  }
  if (!rateAge || isNaN(Number(rateAge))) {
    errors.push({
      field: "rate_age",
      message: "Please select a rate age with correctly format",
    });
  }
  if (errors.length > 0) {
    return {
      error: "Please fix the errors in the form",
      errors,
    };
  }
  if (errors.length > 0) {
    return {
      error: "Please fix the errors in the form",
      errors,
    };
  }

  const [country_code] = countryData.split("|");

  try {
    const repo = newNovelRepository();

    const response = await repo.createNovel(
      cookies(),
      {
        title,
        pen_name: penName,
        country_code: country_code.toLowerCase(),
        novel_status: novelStatus,
        gender_target: genderTarget,
        is_collaborative: isCollaborative,
        rate_age: Number(rateAge),
        main_genre_id: toNumber(mainGenre),
        genres,
      },
      session
    );
    // console.log("🚀 ~ response:", response);
    if (response.status === "success" && response.payload.data) {
      // revalidatePath(`/dashboard/novels/${session.user.id}/repository`);
      // revalidateTag(`novels-${session.user.id}`);
      return {
        success: "Novel created successfully!",
        data: {
          novel_id: response.payload.data.novel_id,
          title: response.payload.data.title,
          pen_name: response.payload.data.pen_name,
          country_code: response.payload.data.country_code,
          source_main_genre_id: response.payload.data.source_main_genre_id,
        },
      };
    }

    const status = response.status_code;
    const message = response.message;
    const errors = response.payload.errors;

    let friendlyError = "";

    switch (status) {
      case 400:
        friendlyError = "Permintaan tidak valid. Periksa kembali input Anda.";
        break;
      case 401:
        friendlyError = "Anda tidak memiliki izin untuk melakukan aksi ini.";
        break;
      case 409:
        // Menangani duplicate key
        if (message.includes("title")) {
          friendlyError = "Judul novel sudah digunakan. Gunakan judul lain.";
        } else {
          friendlyError = "Data duplikat ditemukan.";
        }
        break;
      case 422:
        friendlyError = "Validasi gagal. Periksa kolom yang harus diisi.";
        break;
      case 500:
        friendlyError = "Terjadi kesalahan di server. Coba lagi nanti.";
        break;
      default:
        friendlyError = message || "Terjadi kesalahan tak terduga.";
        break;
    }

    return {
      error: friendlyError,
    };
  } catch (error) {
    console.error("Create novel error:", error);
    return {
      error: "Failed to create novel due to an unexpected error",
      errors: [{ field: "general", message: "Unexpected server error" }],
    };
  }
}
