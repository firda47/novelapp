import { APIResponse } from "@/src/types/api";
import { MODE } from "../config/config";
import {
  UpdateGenreRequest,
  GenreResponse,
  CreateGenreRequest,
  MainGenres,
} from "../dtos/novel-dto";
import { ApplicationConfigInterface } from "../interface/app-config-interface";
import {
  updateGenre as updateGenreRest,
  deleteGenre as deleteGenreRest,
  createGenre as createGenreRest,
} from "../services/server/novel-service";
import { CookiesInstance } from "@/src/types";
import { Session } from "next-auth";
import {
  updateGenre as updateGenreSupabase,
  createGenre as createGenreSupabase,
  deleteGenre as deleteGenreSupabase,
  getGiftConfig as getGiftConfigSupabase,
  getMobileAppConfig as getMobileAppConfigSupabase,
  getPaymentConsumableConfig as getPaymentConsumableConfigSupabase,
  getPaymentEventConfig as getPaymentEventConfigSupabase,
  getPaymentSubscriptionConfig as getPaymentSubscriptionConfigSupabase,
  getSupportConfig as getSupportConfigSupabase,
  updateGiftConfig as updateGiftConfigSupabase,
  updateMobileAppConfig as updateMobileAppConfigSupabase,
  updatePaymentConsumableConfig as updatePaymentConsumableConfigSupabase,
  updatePaymentEventConfig as updatePaymentEventConfigSupabase,
  updatePaymentSubscriptionConfig as updatePaymentSubscriptionConfigSupabase,
  updateSupportConfig as updateSupportConfigSupabase,
  createMainGenre as createMainGenreSupabase,
  updateMainGenre as updateMainGenreSupabase,
  deleteMainGenre as deleteMainGenreSupabase,
  updateFollowSocialMediaConfig as updateFollowSocialMediaConfigSupabase,
  getFollowSocialMediaConfig as getFollowSocialMediaConfigSupabase,
  updateRewardedAdsConfig as updateRewardedAdsConfigSupabase,
  getRewardedAdsConfig as getRewardedAdsConfigSupabase,
  updatePaymentCountdownConfig as updatePaymentCountdownConfigSupabase,
  getPaymentCountdownConfig as getPaymentCountdownConfigSupabase,
  getBannerAdsConfig,
  getPopUpOtherAppConfig,
  updateBannerAdsConfig,
  updatePopUpOtherAppConfig,
} from "../services/server/app-config-supabase-service";
import { withCache } from "@/src/utils/withCache";
import {
  GiftConfigResponse,
  UpdateGiftConfigRequest,
  MobileAppConfigResponse,
  UpdateMobileAppConfigRequest,
  PaymentConsumableConfigResponse,
  UpdatePaymentConsumableConfigRequest,
  PaymentEventConfigResponse,
  UpdatePaymentEventConfigRequest,
  PaymentSubscriptionConfigResponse,
  UpdatePaymentSubscriptionConfigRequest,
  SupportConfigResponse,
  UpdateSupportConfigRequest,
  CreateMainGenreRequest,
  UpdateMainGenreRequest,
} from "../dtos/app-mobile-config-dto";
import { create } from "domain";
import {
  FollowSocialMediaConfigResponse,
  UpdateFollowSocialMediaConfigRequest,
  RewardedAdsConfigResponse,
  UpdateRewardedAdsConfigRequest,
  PaymentCountdownConfigResponse,
  UpdatePaymentCountdownConfigRequest,
  BannerAdsConfigResponse,
  PopUpOtherAppConfigResponse,
  UpdateBannerAdsConfigRequest,
  UpdatePopUpOtherAppConfigRequest,
} from "../validations/app-mobile-config-validation";

class RestApplicationConfigRepository implements ApplicationConfigInterface {
  getPopUpOtherAppConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<PopUpOtherAppConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  updatePopUpOtherAppConfig(
    cookies: CookiesInstance,
    session: Session,
    data: UpdatePopUpOtherAppConfigRequest
  ): Promise<APIResponse<PopUpOtherAppConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  getBannerAdsConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<BannerAdsConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  updateBannerAdsConfig(
    cookies: CookiesInstance,
    session: Session,
    data: UpdateBannerAdsConfigRequest
  ): Promise<APIResponse<BannerAdsConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  getFollowSocialMediaConfig(
    ck: CookiesInstance,
    session: Session
  ): Promise<APIResponse<FollowSocialMediaConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  updateFollowSocialMediaConfig(
    ck: CookiesInstance,
    data: UpdateFollowSocialMediaConfigRequest,
    session: Session
  ): Promise<APIResponse<FollowSocialMediaConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  getRewardedAdsConfig(
    ck: CookiesInstance,
    session: Session
  ): Promise<APIResponse<RewardedAdsConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  updateRewardedAdsConfig(
    ck: CookiesInstance,
    data: UpdateRewardedAdsConfigRequest,
    session: Session
  ): Promise<APIResponse<RewardedAdsConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  getPaymentCountdownConfig(
    ck: CookiesInstance,
    session: Session
  ): Promise<APIResponse<PaymentCountdownConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  updatePaymentCountdownConfig(
    ck: CookiesInstance,
    data: UpdatePaymentCountdownConfigRequest,
    session: Session
  ): Promise<APIResponse<PaymentCountdownConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  createMainGenre(
    ck: CookiesInstance,
    data: CreateMainGenreRequest,
    session: Session
  ): Promise<APIResponse<MainGenres | null>> {
    throw new Error("Method not implemented.");
  }
  updateMainGenre(
    ck: CookiesInstance,
    genre_id: number,
    data: UpdateMainGenreRequest,
    session: Session
  ): Promise<APIResponse<MainGenres | null>> {
    throw new Error("Method not implemented.");
  }
  deleteMainGenre(
    ck: CookiesInstance,
    genre_id: number,
    session: Session
  ): Promise<APIResponse<null>> {
    throw new Error("Method not implemented.");
  }
  getPaymentConsumableConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<PaymentConsumableConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  getGiftConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<GiftConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  updateGiftConfig(
    cookies: CookiesInstance,
    data: UpdateGiftConfigRequest,
    session: Session
  ): Promise<APIResponse<GiftConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  getMobileAppConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<MobileAppConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  updateMobileAppConfig(
    cookies: CookiesInstance,
    data: UpdateMobileAppConfigRequest,
    session: Session
  ): Promise<APIResponse<MobileAppConfigResponse | null>>;
  updateMobileAppConfig(
    cookies: CookiesInstance,
    data: UpdateMobileAppConfigRequest,
    session: Session
  ): Promise<APIResponse<MobileAppConfigResponse | null>>;
  updateMobileAppConfig(
    cookies: unknown,
    data: unknown,
    session: unknown
  ): Promise<APIResponse<MobileAppConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  updatePaymentEventConfig(
    cookies: CookiesInstance,
    data: UpdatePaymentEventConfigRequest,
    session: Session
  ): Promise<APIResponse<PaymentEventConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  getPaymentEventConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<PaymentEventConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  getPaymentSubscriptionConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<PaymentSubscriptionConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  updatePaymentConsumableConfig(
    cookies: CookiesInstance,
    data: UpdatePaymentConsumableConfigRequest,
    session: Session
  ): Promise<APIResponse<PaymentConsumableConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  updatePaymentSubscriptionConfig(
    cookies: CookiesInstance,
    data: UpdatePaymentSubscriptionConfigRequest,
    session: Session
  ): Promise<APIResponse<PaymentSubscriptionConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  getSupportConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<SupportConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  updateSupportConfig(
    cookies: CookiesInstance,
    data: UpdateSupportConfigRequest,
    session: Session
  ): Promise<APIResponse<SupportConfigResponse | null>> {
    throw new Error("Method not implemented.");
  }
  async deleteGenre(
    cookies: CookiesInstance,
    genre_id: number,
    session: Session
  ): Promise<APIResponse<null>> {
    return await deleteGenreRest(genre_id, session.accessToken!);
  }
  async updateGenre(
    ck: CookiesInstance,
    genreId: number,
    data: UpdateGenreRequest,
    session: Session
  ): Promise<APIResponse<GenreResponse | null>> {
    return await updateGenreRest(genreId, data, session.accessToken!);
  }
  async createGenre(
    ck: CookiesInstance,
    data: CreateGenreRequest,
    session: Session
  ): Promise<APIResponse<GenreResponse | null>> {
    return await createGenreRest(data, session.accessToken ?? "");
  }
}

class SupabaseApplicationConfigRepository
  implements ApplicationConfigInterface
{
  async getPopUpOtherAppConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<PopUpOtherAppConfigResponse | null>> {
    return getPopUpOtherAppConfig(cookies, session);
  }

  async updatePopUpOtherAppConfig(
    cookies: CookiesInstance,
    session: Session,
    data: UpdatePopUpOtherAppConfigRequest
  ): Promise<APIResponse<PopUpOtherAppConfigResponse | null>> {
    return updatePopUpOtherAppConfig(cookies, data, session);
  }

  async getBannerAdsConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<BannerAdsConfigResponse | null>> {
    return getBannerAdsConfig(cookies, session);
  }

  async updateBannerAdsConfig(
    cookies: CookiesInstance,
    session: Session,
    data: UpdateBannerAdsConfigRequest
  ): Promise<APIResponse<BannerAdsConfigResponse | null>> {
    return updateBannerAdsConfig(cookies, data, session);
  }
  async getFollowSocialMediaConfig(
    ck: CookiesInstance,
    session: Session
  ): Promise<APIResponse<FollowSocialMediaConfigResponse | null>> {
    return await getFollowSocialMediaConfigSupabase(ck, session);
  }
  async updateFollowSocialMediaConfig(
    ck: CookiesInstance,
    data: UpdateFollowSocialMediaConfigRequest,
    session: Session
  ): Promise<APIResponse<FollowSocialMediaConfigResponse | null>> {
    return await updateFollowSocialMediaConfigSupabase(ck, data, session);
  }
  async getRewardedAdsConfig(
    ck: CookiesInstance,
    session: Session
  ): Promise<APIResponse<RewardedAdsConfigResponse | null>> {
    return await getRewardedAdsConfigSupabase(ck, session);
  }
  async updateRewardedAdsConfig(
    ck: CookiesInstance,
    data: UpdateRewardedAdsConfigRequest,
    session: Session
  ): Promise<APIResponse<RewardedAdsConfigResponse | null>> {
    return await updateRewardedAdsConfigSupabase(ck, data, session);
  }
  async getPaymentCountdownConfig(
    ck: CookiesInstance,
    session: Session
  ): Promise<APIResponse<PaymentCountdownConfigResponse | null>> {
    return await getPaymentCountdownConfigSupabase(ck, session);
  }
  async updatePaymentCountdownConfig(
    ck: CookiesInstance,
    data: UpdatePaymentCountdownConfigRequest,
    session: Session
  ): Promise<APIResponse<PaymentCountdownConfigResponse | null>> {
    return await updatePaymentCountdownConfigSupabase(ck, data, session);
  }
  async createMainGenre(
    ck: CookiesInstance,
    data: CreateMainGenreRequest,
    session: Session
  ): Promise<APIResponse<MainGenres | null>> {
    return await createMainGenreSupabase(ck, data, session);
  }
  async updateMainGenre(
    ck: CookiesInstance,
    genre_id: number,
    data: UpdateMainGenreRequest,
    session: Session
  ): Promise<APIResponse<MainGenres | null>> {
    return await updateMainGenreSupabase(ck, genre_id, data, session);
  }
  async deleteMainGenre(
    ck: CookiesInstance,
    genre_id: number,
    session: Session
  ): Promise<APIResponse<null>> {
    return await deleteMainGenreSupabase(ck, genre_id, session);
  }
  async updateGenre(
    ck: CookiesInstance,
    genreId: number,
    data: UpdateGenreRequest,
    session: Session
  ): Promise<APIResponse<GenreResponse | null>> {
    return await updateGenreSupabase(ck, genreId, data, session);
  }
  async createGenre(
    ck: CookiesInstance,

    data: CreateGenreRequest,
    session: Session
  ): Promise<APIResponse<GenreResponse | null>> {
    return await createGenreSupabase(ck, data, session);
  }

  async deleteGenre(
    cookies: CookiesInstance,
    genre_id: number,
    session: Session
  ): Promise<APIResponse<null>> {
    return await deleteGenreSupabase(cookies, genre_id, session);
  }

  async getGiftConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<GiftConfigResponse | null>> {
    return await getGiftConfigSupabase(cookies, session);
  }

  async updateGiftConfig(
    cookies: CookiesInstance,
    data: UpdateGiftConfigRequest,
    session: Session
  ): Promise<APIResponse<GiftConfigResponse | null>> {
    return updateGiftConfigSupabase(cookies, data, session);
  }

  async getMobileAppConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<MobileAppConfigResponse | null>> {
    return await getMobileAppConfigSupabase(cookies, session);
  }

  async updateMobileAppConfig(
    cookies: CookiesInstance,
    data: UpdateMobileAppConfigRequest,
    session: Session
  ): Promise<APIResponse<MobileAppConfigResponse | null>> {
    return updateMobileAppConfigSupabase(cookies, data, session);
  }

  async getPaymentConsumableConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<PaymentConsumableConfigResponse | null>> {
    return await getPaymentConsumableConfigSupabase(cookies, session);
  }

  async updatePaymentConsumableConfig(
    cookies: CookiesInstance,
    data: UpdatePaymentConsumableConfigRequest,
    session: Session
  ): Promise<APIResponse<PaymentConsumableConfigResponse | null>> {
    return updatePaymentConsumableConfigSupabase(cookies, data, session);
  }

  async getPaymentEventConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<PaymentEventConfigResponse | null>> {
    return await getPaymentEventConfigSupabase(cookies, session);
  }

  async updatePaymentEventConfig(
    cookies: CookiesInstance,
    data: UpdatePaymentEventConfigRequest,
    session: Session
  ): Promise<APIResponse<PaymentEventConfigResponse | null>> {
    return updatePaymentEventConfigSupabase(cookies, data, session);
  }

  async getPaymentSubscriptionConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<PaymentSubscriptionConfigResponse | null>> {
    return await getPaymentSubscriptionConfigSupabase(cookies, session);
  }

  async updatePaymentSubscriptionConfig(
    cookies: CookiesInstance,
    data: UpdatePaymentSubscriptionConfigRequest,
    session: Session
  ): Promise<APIResponse<PaymentSubscriptionConfigResponse | null>> {
    return updatePaymentSubscriptionConfigSupabase(cookies, data, session);
  }

  async getSupportConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<SupportConfigResponse | null>> {
    return await getSupportConfigSupabase(cookies, session);
  }

  async updateSupportConfig(
    cookies: CookiesInstance,
    data: UpdateSupportConfigRequest,
    session: Session
  ): Promise<APIResponse<SupportConfigResponse | null>> {
    return updateSupportConfigSupabase(cookies, data, session);
  }
}

export function newApplicationConfigRepository(): ApplicationConfigInterface {
  if (MODE === "supabase") return new SupabaseApplicationConfigRepository();
  return new RestApplicationConfigRepository();
}
