import { createClient } from "../../config/supabase/client";
import { SignupRequestSchema } from "../../validations/auth-validation";
import bcrypt from "bcrypt";

export async function signUpSupabaseClient(request: SignupRequest) {
  const supabase = createClient();

  // Validasi input
  const validatedData = SignupRequestSchema.parse(request);

  // Daftarkan pengguna di Supabase Auth
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: validatedData.email,
    password: validatedData.password,
  });

  if (authError) {
    return {
      data: null,
      error: authError,
    };
  }

  // Pastikan pengguna berhasil dibuat
  const user = authData.user;
  if (!user) {
    return {
      data: null,
      error: new Error("User not created"),
    };
  }

  // Insert ke user_profiles
  const { data: profileData, error: profileError } = await supabase
    .from("user_profiles")
    .insert({
      email: validatedData.email,
      display_name: validatedData.display_name,
    })
    .select()
    .single();

  if (profileError) {
    return {
      data: null,
      error: profileError,
    };
  }

  // Dapatkan user_id dari profileData
  const userId = profileData.user_id;
  const hashedPassword = await bcrypt.hash(validatedData.password, 10);
  // Insert ke user_securitys (tanpa password_hash karena ditangani Supabase Auth)
  const { data: securityData, error: securityError } = await supabase
    .from("user_securitys")
    .insert({
      source_user_id: userId,
      password_hash: hashedPassword,
      created_at: new Date().toISOString(),

      // Jika Anda ingin merefleksikan display_name atau data lain, tambahkan di sini
      // Contoh: display_name: validatedData.display_name
    })
    .select()
    .single();

  if (securityError) {
    return {
      data: null,
      error: securityError,
    };
  }

  return {
    data: {
      user: authData.user,
      profile: profileData,
      security: securityData,
    },
    error: null,
  };
}
