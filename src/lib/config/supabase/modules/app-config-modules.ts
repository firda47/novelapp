import {
  GiftConfigResponse,
  MobileAppConfigResponse,
  PaymentConsumableConfigResponse,
  PaymentEventConfigResponse,
  PaymentSubscriptionConfigResponse,
  SupportConfigResponse,
} from "@/src/lib/dtos/app-mobile-config-dto";
import { GenreResponse, MainGenres } from "@/src/lib/dtos/novel-dto";
import {
  BannerAdsConfigResponse,
  FollowSocialMediaConfigResponse,
  PaymentCountdownConfigResponse,
  PopUpOtherAppConfigResponse,
  RewardedAdsConfigResponse,
  UpdateBannerAdsConfigRequest,
  UpdatePopUpOtherAppConfigRequest,
} from "@/src/lib/validations/app-mobile-config-validation";
import { SupabaseServerInstance } from "@/src/types";
import { PostgrestError } from "@supabase/supabase-js";
export interface ApplicationConfigModules {
  updateGenre(
    genre_id: number,
    update: Partial<Omit<GenreResponse, "genre_id">>,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: GenreResponse | null;
    error: PostgrestError | null;
  }>;

  createGenre(
    genre: Omit<GenreResponse, "genre_id">,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: GenreResponse | null;
    error: PostgrestError | null;
  }>;

  deleteGenre(
    genre_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    error: PostgrestError | null;
  }>;

  getGenreById(
    genre_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: GenreResponse | null;
    error: PostgrestError | null;
  }>;

  getGiftConfig(supabase: SupabaseServerInstance): Promise<{
    data: GiftConfigResponse | null;
    error: PostgrestError | null;
  }>;

  updateGiftConfig(
    updates: Partial<
      Omit<GiftConfigResponse, "id" | "created_at" | "updated_at">
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: GiftConfigResponse | null;
    error: PostgrestError | null;
  }>;

  getMobileAppConfig(supabase: SupabaseServerInstance): Promise<{
    data: MobileAppConfigResponse | null;
    error: PostgrestError | null;
  }>;

  updateMobileAppConfig(
    updates: Partial<Omit<MobileAppConfigResponse, "id" | "updated_at">>,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: MobileAppConfigResponse | null;
    error: PostgrestError | null;
  }>;

  getPaymentConsumableConfig(supabase: SupabaseServerInstance): Promise<{
    data: PaymentConsumableConfigResponse | null;
    error: PostgrestError | null;
  }>;

  updatePaymentConsumableConfig(
    updates: Partial<
      Omit<PaymentConsumableConfigResponse, "id" | "created_at" | "updated_at">
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: PaymentConsumableConfigResponse | null;
    error: PostgrestError | null;
  }>;

  getPaymentEventConfig(supabase: SupabaseServerInstance): Promise<{
    data: PaymentEventConfigResponse | null;
    error: PostgrestError | null;
  }>;

  updatePaymentEventConfig(
    updates: Partial<
      Omit<PaymentEventConfigResponse, "id" | "created_at" | "updated_at">
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: PaymentEventConfigResponse | null;
    error: PostgrestError | null;
  }>;

  getPaymentSubscriptionConfig(supabase: SupabaseServerInstance): Promise<{
    data: PaymentSubscriptionConfigResponse | null;
    error: PostgrestError | null;
  }>;

  updatePaymentSubscriptionConfig(
    updates: Partial<
      Omit<
        PaymentSubscriptionConfigResponse,
        "id" | "created_at" | "updated_at"
      >
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: PaymentSubscriptionConfigResponse | null;
    error: PostgrestError | null;
  }>;

  getSupportConfig(supabase: SupabaseServerInstance): Promise<{
    data: SupportConfigResponse | null;
    error: PostgrestError | null;
  }>;

  updateSupportConfig(
    updates: Partial<
      Omit<SupportConfigResponse, "id" | "created_at" | "updated_at">
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SupportConfigResponse | null;
    error: PostgrestError | null;
  }>;
  createMainGenre(
    genre: Omit<MainGenres, "main_genre_id">,
    supabase: SupabaseServerInstance
  ): Promise<{ data: MainGenres | null; error: PostgrestError | null }>;
  updateMainGenre(
    main_genre_id: number,
    update: Partial<Omit<MainGenres, "main_genre_id">>,
    supabase: SupabaseServerInstance
  ): Promise<{ data: MainGenres | null; error: PostgrestError | null }>;
  deleteMainGenre(
    main_genre_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ error: PostgrestError | null; blocked?: boolean }>;

  getFollowSocialMediaConfig(supabase: SupabaseServerInstance): Promise<{
    data: FollowSocialMediaConfigResponse | null;
    error: PostgrestError | null;
  }>;

  updateFollowSocialMediaConfig(
    updates: Partial<
      Omit<FollowSocialMediaConfigResponse, "id" | "created_at" | "updated_at">
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: FollowSocialMediaConfigResponse | null;
    error: PostgrestError | null;
  }>;

  getPaymentCountdownConfig(supabase: SupabaseServerInstance): Promise<{
    data: PaymentCountdownConfigResponse | null;
    error: PostgrestError | null;
  }>;
  updatePaymentCountdownConfig(
    updates: Partial<
      Omit<PaymentCountdownConfigResponse, "id" | "created_at" | "updated_at">
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: PaymentCountdownConfigResponse | null;
    error: PostgrestError | null;
  }>;
  getRewardedAdsConfig(supabase: SupabaseServerInstance): Promise<{
    data: RewardedAdsConfigResponse | null;
    error: PostgrestError | null;
  }>;
  updateRewardedAdsConfig(
    updates: Partial<
      Omit<RewardedAdsConfigResponse, "id" | "created_at" | "updated_at">
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: RewardedAdsConfigResponse | null;
    error: PostgrestError | null;
  }>;
  getPopUpOtherAppConfig(supabase: SupabaseServerInstance): Promise<{
    data: PopUpOtherAppConfigResponse | null;
    error: any | null;
  }>;
  updatePopUpOtherAppConfig(
    data: UpdatePopUpOtherAppConfigRequest,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: PopUpOtherAppConfigResponse | null;
    error: any | null;
  }>;
  getBannerAdsConfig(supabase: SupabaseServerInstance): Promise<{
    data: BannerAdsConfigResponse | null;
    error: any | null;
  }>;
  updateBannerAdsConfig(
    data: UpdateBannerAdsConfigRequest,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: BannerAdsConfigResponse | null;
    error: any | null;
  }>;
  getPopUpOtherAppConfig(supabase: SupabaseServerInstance): Promise<{
    data: PopUpOtherAppConfigResponse | null;
    error: any | null;
  }>;
  updatePopUpOtherAppConfig(
    data: UpdatePopUpOtherAppConfigRequest,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: PopUpOtherAppConfigResponse | null;
    error: any | null;
  }>;
  getBannerAdsConfig(supabase: SupabaseServerInstance): Promise<{
    data: BannerAdsConfigResponse | null;
    error: any | null;
  }>;
  updateBannerAdsConfig(
    data: UpdateBannerAdsConfigRequest,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: BannerAdsConfigResponse | null;
    error: any | null;
  }>;
}
export class ApplicationConfig implements ApplicationConfigModules {
  async getPopUpOtherAppConfig(supabase: SupabaseServerInstance): Promise<{
    data: PopUpOtherAppConfigResponse | null;
    error: any | null;
  }> {
    const { data, error } = await (await supabase)
      .from("pop_up_other_app_config")
      .select("*")
      .single();
    return { data, error };
  }

  async updatePopUpOtherAppConfig(
    data: UpdatePopUpOtherAppConfigRequest,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: PopUpOtherAppConfigResponse | null;
    error: any | null;
  }> {
    const { data: updatedData, error } = await (
      await supabase
    )
      .from("pop_up_other_app_config")
      .update({
        other_app_url_ios: data.other_app_url_ios,
        other_app_url_android: data.other_app_url_android,
        other_app_image_ios: data.other_app_image_ios,
        other_app_image_android: data.other_app_image_android,
        other_app_ios: data.other_app_ios,
        other_app_android: data.other_app_android,
        updated_at: new Date().toISOString(),
      })
      .eq("id", 1)
      .select()
      .single();
    return { data: updatedData, error };
  }

  async getBannerAdsConfig(supabase: SupabaseServerInstance): Promise<{
    data: BannerAdsConfigResponse | null;
    error: any | null;
  }> {
    const { data, error } = await (await supabase)
      .from("banner_ads_config")
      .select("*")
      .single();
    return { data, error };
  }

  async updateBannerAdsConfig(
    data: UpdateBannerAdsConfigRequest,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: BannerAdsConfigResponse | null;
    error: any | null;
  }> {
    const { data: updatedData, error } = await (
      await supabase
    )
      .from("banner_ads_config")
      .update({
        banner_ads_unit_id_android: data.banner_ads_unit_id_android,
        banner_ads_unit_id_ios: data.banner_ads_unit_id_ios,
        banner_ads_android: data.banner_ads_android,
        banner_ads_ios: data.banner_ads_ios,
        updated_at: new Date().toISOString(),
      })
      .eq("id", 1)
      .select()
      .single();
    return { data: updatedData, error };
  }
  async getPaymentEventConfig(supabase: SupabaseServerInstance): Promise<{
    data: PaymentEventConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("payment_event_config")
      .select("*")
      .single();
    return { data, error };
  }
  async createMainGenre(
    genre: Omit<MainGenres, "main_genre_id">,
    supabase: SupabaseServerInstance
  ): Promise<{ data: MainGenres | null; error: PostgrestError | null }> {
    const { data, error } = await (await supabase)
      .from("main_genres")
      .insert([genre])
      .select()
      .single();
    return { data, error };
  }

  // ✅ Update
  async updateMainGenre(
    main_genre_id: number,
    update: Partial<Omit<MainGenres, "main_genre_id">>,
    supabase: SupabaseServerInstance
  ): Promise<{ data: MainGenres | null; error: PostgrestError | null }> {
    const { data, error } = await (await supabase)
      .from("main_genres")
      .update(update)
      .eq("main_genre_id", main_genre_id)
      .select()
      .single();
    return { data, error };
  }

  // ✅ Delete
  async deleteMainGenre(
    main_genre_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ error: PostgrestError | null; blocked?: boolean }> {
    const { data: used, error: checkError } = await (await supabase)
      .from("novels")
      .select("novel_id")
      .eq("source_main_genre_id", main_genre_id)
      .limit(1);

    if (checkError) return { error: checkError };

    if (used && used.length > 0) {
      return {
        error: {
          message: "Main genre is used in novels and cannot be deleted.",
          code: "DEPENDENCY_EXISTS",
          details: "DEPENDENCY_EXISTS",
          hint: "DEPENDENCY_EXISTS",
          name: "DEPENDENCY_EXISTS",
        },
        blocked: true,
      };
    }

    const { error } = await (await supabase)
      .from("main_genres")
      .delete()
      .eq("main_genre_id", main_genre_id);

    return { error };
  }

  async updateGenre(
    genre_id: number,
    update: Partial<Omit<GenreResponse, "genre_id">>,
    supabase: SupabaseServerInstance
  ): Promise<{ data: GenreResponse | null; error: PostgrestError | null }> {
    const { data, error } = await (await supabase)
      .from("genres")
      .update(update)
      .eq("genre_id", genre_id)
      .select()
      .single();
    return { data, error };
  }
  async createGenre(
    genre: Omit<GenreResponse, "genre_id">,
    supabase: SupabaseServerInstance
  ): Promise<{ data: GenreResponse | null; error: PostgrestError | null }> {
    const { data, error } = await (await supabase)
      .from("genres")
      .insert(genre)
      .select()
      .single();
    return { data, error };
  }

  async deleteGenre(
    genre_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ error: PostgrestError | null }> {
    const { data: used, error: checkError } = await (await supabase)
      .from("novel_genres")
      .select("source_novel_id")
      .eq("source_genre_id", genre_id)
      .limit(1);

    if (checkError) return { error: checkError };

    if (used && used.length > 0) {
      return {
        error: {
          message: "genre is used in novels and cannot be deleted.",
          code: "DEPENDENCY_EXISTS",
          details: "DEPENDENCY_EXISTS",
          hint: "DEPENDENCY_EXISTS",
          name: "DEPENDENCY_EXISTS",
        },
      };
    }
    const { error } = await (await supabase)
      .from("genres")
      .delete()
      .eq("genre_id", genre_id);
    return { error };
  }

  async getGenreById(
    genre_id: number,
    supabase: SupabaseServerInstance
  ): Promise<{ data: GenreResponse | null; error: PostgrestError | null }> {
    const { data, error } = await (await supabase)
      .from("genres")
      .select("*")
      .eq("genre_id", genre_id)
      .single();
    return { data, error };
  }

  async getGiftConfig(supabase: SupabaseServerInstance): Promise<{
    data: GiftConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("gift_config")
      .select("*")
      .single();
    return { data, error };
  }

  async updateGiftConfig(
    updates: Partial<
      Omit<GiftConfigResponse, "id" | "created_at" | "updated_at">
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: GiftConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (
      await supabase
    )
      .from("gift_config")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", 1)
      .select("*")
      .single();
    return { data, error };
  }

  async getMobileAppConfig(supabase: SupabaseServerInstance): Promise<{
    data: MobileAppConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("mobile_app_config")
      .select("*")
      .single();
    return { data, error };
  }

  async updateMobileAppConfig(
    updates: Partial<Omit<MobileAppConfigResponse, "id" | "updated_at">>,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: MobileAppConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data: config, error: errConf } = await (await supabase)
      .from("mobile_app_config")
      .select("*")
      .single();

    if (errConf || !config) return { data: null, error: errConf };

    const { data, error } = await (
      await supabase
    )
      .from("mobile_app_config")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", config.id)
      .select("*")
      .single();

    return { data, error };
  }

  async getPaymentConsumableConfig(supabase: SupabaseServerInstance): Promise<{
    data: PaymentConsumableConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("payment_consumable_config")
      .select("*")
      .single();
    return { data, error };
  }

  async updatePaymentConsumableConfig(
    updates: Partial<
      Omit<PaymentConsumableConfigResponse, "id" | "created_at" | "updated_at">
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: PaymentConsumableConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data: payment, error: errPayment } = await (await supabase)
      .from("payment_consumable_config")
      .select("*")
      .single();

    if (errPayment || !payment) return { data: null, error: errPayment };

    const { data, error } = await (
      await supabase
    )
      .from("payment_consumable_config")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", payment.id)
      .select("*")
      .single();
    return { data, error };
  }

  async updatePaymentEventConfig(
    updates: Partial<
      Omit<PaymentEventConfigResponse, "id" | "created_at" | "updated_at">
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: PaymentEventConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data: payment, error: errPayment } = await (await supabase)
      .from("payment_event_config")
      .select("*")
      .single();

    if (errPayment || !payment) return { data: null, error: errPayment };
    const { data, error } = await (
      await supabase
    )
      .from("payment_event_config")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", payment.id)
      .select("*")
      .single();
    return { data, error };
  }

  async getPaymentSubscriptionConfig(
    supabase: SupabaseServerInstance
  ): Promise<{
    data: PaymentSubscriptionConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("payment_subscription_config")
      .select("*")
      .single();
    return { data, error };
  }

  async updatePaymentSubscriptionConfig(
    updates: Partial<
      Omit<
        PaymentSubscriptionConfigResponse,
        "id" | "created_at" | "updated_at"
      >
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: PaymentSubscriptionConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data: currentData, error: fetchError } = await (await supabase)
      .from("payment_subscription_config")
      .select("*")
      .limit(1)
      .single();

    if (fetchError || !currentData?.id) {
      return { data: null, error: fetchError };
    }

    const { data, error } = await (
      await supabase
    )
      .from("payment_subscription_config")
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq("id", currentData.id) // gunakan id yang sudah diambil sebelumnya
      .select("*")
      .single();

    return { data, error };
  }

  async getSupportConfig(supabase: SupabaseServerInstance): Promise<{
    data: SupportConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("support_config")
      .select("*")
      .single();
    return { data, error };
  }

  async updateSupportConfig(
    updates: Partial<
      Omit<SupportConfigResponse, "id" | "created_at" | "updated_at">
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: SupportConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data: supp, error: errSupp } = await (await supabase)
      .from("support_config")
      .select("*")
      .single();

    if (errSupp || !supp) return { data: null, error: errSupp };

    const { data, error } = await (
      await supabase
    )
      .from("support_config")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", supp.id)
      .select("*")
      .single();
    return { data, error };
  }
  async getFollowSocialMediaConfig(supabase: SupabaseServerInstance): Promise<{
    data: FollowSocialMediaConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("follow_social_media_config")
      .select("*")
      .single();
    return { data, error };
  }

  async updateFollowSocialMediaConfig(
    updates: Partial<
      Omit<FollowSocialMediaConfigResponse, "id" | "created_at" | "updated_at">
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: FollowSocialMediaConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data: currentConfig, error: fetchError } = await (await supabase)
      .from("follow_social_media_config")
      .select("*")
      .single();

    if (fetchError || !currentConfig) return { data: null, error: fetchError };

    const { data, error } = await (
      await supabase
    )
      .from("follow_social_media_config")
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq("id", currentConfig.id)
      .select("*")
      .single();

    return { data, error };
  }

  async getPaymentCountdownConfig(supabase: SupabaseServerInstance): Promise<{
    data: PaymentCountdownConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("payment_countdown_config")
      .select("*")
      .single();
    return { data, error };
  }

  async updatePaymentCountdownConfig(
    updates: Partial<
      Omit<PaymentCountdownConfigResponse, "id" | "created_at" | "updated_at">
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: PaymentCountdownConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data: currentConfig, error: fetchError } = await (await supabase)
      .from("payment_countdown_config")
      .select("*")
      .single();

    if (fetchError || !currentConfig) return { data: null, error: fetchError };

    const { data, error } = await (
      await supabase
    )
      .from("payment_countdown_config")
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq("id", currentConfig.id)
      .select("*")
      .single();

    return { data, error };
  }
  async getRewardedAdsConfig(supabase: SupabaseServerInstance): Promise<{
    data: RewardedAdsConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await (await supabase)
      .from("rewarded_ads_config")
      .select("*")
      .single();
    return { data, error };
  }

  async updateRewardedAdsConfig(
    updates: Partial<
      Omit<RewardedAdsConfigResponse, "id" | "created_at" | "updated_at">
    >,
    supabase: SupabaseServerInstance
  ): Promise<{
    data: RewardedAdsConfigResponse | null;
    error: PostgrestError | null;
  }> {
    const { data: currentConfig, error: fetchError } = await (await supabase)
      .from("rewarded_ads_config")
      .select("*")
      .single();

    if (fetchError || !currentConfig) return { data: null, error: fetchError };

    const { data, error } = await (
      await supabase
    )
      .from("rewarded_ads_config")
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq("id", currentConfig.id)
      .select("*")
      .single();

    return { data, error };
  }
}

export function newApplicationConfigModules(): ApplicationConfigModules {
  return new ApplicationConfig();
}
