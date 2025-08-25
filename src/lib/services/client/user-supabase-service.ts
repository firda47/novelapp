import {
  APIResponse,
  MISSING_SESSION,
  mapSupabaseError,
} from "@/src/types/api";
import { Session } from "next-auth";
import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";
import { createClientWitoutCookies } from "../../config/supabase/server";
import { UpdateUserRequest } from "../../dtos/user-dto";
import { UpdateUserRequestSchema } from "../../validations/user-validation";
import { createClient } from "../../config/supabase/client";
import { newUserModules } from "../../config/supabase/modules/client/user-client-modules";

export const updateUser = async (
  session: Session,
  data: UpdateUserRequest,
  deviceId: string
): Promise<APIResponse<UserDynamicResponse | null>> => {
  try {
    const validatedData = UpdateUserRequestSchema.parse(data);
    const supabase = createClient();
    const mod = newUserModules();
    const userId = session?.user?.user_id;

    if (!userId) return MISSING_SESSION as APIResponse<null>;

    // Ambil data user

    const { data: user, error: userError } = await mod.findUserById(
      userId,
      supabase
    );
    if (userError || !user) {
      return mapSupabaseError(userError, "User not found");
    }

    // Validasi akses
    if (user.role !== "admin" && user.user_id !== userId) {
      return {
        message: "Unauthorized: cannot update other users",
        payload: {
          data: null,
          errors: [{ message: "Unauthorized", field: "user_id" }],
        },
        status: "error",
        status_code: 403,
      };
    }

    // Siapkan update profile umum
    const updates: Record<string, any> = {};
    if (validatedData.display_name)
      updates.display_name = validatedData.display_name;
    if (validatedData.photo_url) updates.photo_url = validatedData.photo_url;
    if (validatedData.fcm_token) updates.fcm_token = validatedData.fcm_token;
    if (validatedData.role) updates.role = validatedData.role;
    updates.updated_at = new Date().toISOString();

    // Gabungkan update auth (email/password)
    const authUpdates: { email?: string; password?: string } = {};

    // Jika ingin ganti password
    if (validatedData.old_password && validatedData.new_password) {
      const { data: security, error: secError } =
        await mod.findSecurityByUserId(userId, supabase);

      if (secError || !security) {
        return mapSupabaseError(secError, "Failed to find user security");
      }

      //   const isSamePassword = await bcrypt.compare(
      //     validatedData.old_password,
      //     security.password_hash
      //   );

      //   if (!isSamePassword) {
      //     return {
      //       message: "Old password is incorrect",
      //       payload: {
      //         data: null,
      //         errors: [
      //           {
      //             message: "Old password is incorrect",
      //             field: "old_password",
      //           },
      //         ],
      //       },
      //       status: "error",
      //       status_code: 400,
      //     };
      //   }

      // Tambahkan password ke authUpdates
      authUpdates.password = validatedData.new_password;

      // Simpan hash baru jika Anda punya tabel keamanan
      //   const { data, error } = await mod.updateUserSecurity(
      //     userId,
      //     { password_hash: newHashPassword },
      //     supabase
      //   );
      //   if (error) {
      //     return mapSupabaseError(error, "Failed to update user security");
      //   }
    }

    // Jika ingin update email
    if (validatedData.email) {
      authUpdates.email = validatedData.email;
    }

    // Jalankan update auth hanya jika perlu
    if (Object.keys(authUpdates).length > 0) {
      // console.log("🚀 ~ authUpdates:", authUpdates);
      const { error: authError } = await (
        await supabase
      ).auth.updateUser(authUpdates);
      // console.log("🚀 ~ authError:", authError);

      if (authError) {
        return {
          message: "Failed to update auth data",
          payload: {
            data: null,
            errors: [{ message: authError.message, field: "auth" }],
          },
          status: "error",
          status_code: 400,
        };
      }
    }

    // Update data user umum
    const { data: updatedUser, error } = await mod.updateUser(
      userId,
      updates,
      supabase
    );
    if (error || !updatedUser) {
      return mapSupabaseError(error, "Failed to update user");
    }

    // Anonim? Sembunyikan email
    if (
      updatedUser.is_anonymous ||
      updatedUser.account_status === "anonymous"
    ) {
      updatedUser.email = undefined;
    }

    return {
      message: "User updated successfully",
      payload: {
        data: updatedUser,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Failed to update user");
  }
};
