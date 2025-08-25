import { APIResponse } from "@/src/types/api";
import {
  UpdateGenreRequest,
  GenreResponse,
  CreateGenreRequest,
  MainGenres,
} from "../dtos/novel-dto";
import { Session } from "next-auth";
import { CookiesInstance } from "@/src/types";
import {
  GiftConfigResponse,
  UpdateGiftConfigRequest,
  MobileAppConfigResponse,
  UpdateMobileAppConfigRequest,
  UpdatePaymentEventConfigRequest,
  PaymentEventConfigResponse,
  PaymentSubscriptionConfigResponse,
  UpdatePaymentConsumableConfigRequest,
  PaymentConsumableConfigResponse,
  UpdatePaymentSubscriptionConfigRequest,
  SupportConfigResponse,
  UpdateSupportConfigRequest,
  CreateMainGenreRequest,
  UpdateMainGenreRequest,
} from "../dtos/app-mobile-config-dto";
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

export interface ApplicationConfigInterface {
  updateGenre(
    cookies: CookiesInstance,
    genreId: number,
    data: UpdateGenreRequest,
    session: Session
  ): Promise<APIResponse<GenreResponse | null>>;
  createGenre(
    cookies: CookiesInstance,
    data: CreateGenreRequest,
    session: Session
  ): Promise<APIResponse<GenreResponse | null>>;

  deleteGenre(
    cookies: CookiesInstance,
    genre_id: number,
    session: Session
  ): Promise<APIResponse<null>>;

  getGiftConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<GiftConfigResponse | null>>;
  updateGiftConfig(
    cookies: CookiesInstance,
    data: UpdateGiftConfigRequest,
    session: Session
  ): Promise<APIResponse<GiftConfigResponse | null>>;

  getMobileAppConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<MobileAppConfigResponse | null>>;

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

  updatePaymentEventConfig(
    cookies: CookiesInstance,
    data: UpdatePaymentEventConfigRequest,
    session: Session
  ): Promise<APIResponse<PaymentEventConfigResponse | null>>;
  getPaymentEventConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<PaymentEventConfigResponse | null>>;
  getPaymentSubscriptionConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<PaymentSubscriptionConfigResponse | null>>;
  updatePaymentConsumableConfig(
    cookies: CookiesInstance,
    data: UpdatePaymentConsumableConfigRequest,
    session: Session
  ): Promise<APIResponse<PaymentConsumableConfigResponse | null>>;
  updatePaymentSubscriptionConfig(
    cookies: CookiesInstance,
    data: UpdatePaymentSubscriptionConfigRequest,
    session: Session
  ): Promise<APIResponse<PaymentSubscriptionConfigResponse | null>>;

  getSupportConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<SupportConfigResponse | null>>;

  updateSupportConfig(
    cookies: CookiesInstance,
    data: UpdateSupportConfigRequest,
    session: Session
  ): Promise<APIResponse<SupportConfigResponse | null>>;

  getPaymentConsumableConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<PaymentConsumableConfigResponse | null>>;

  createMainGenre(
    ck: CookiesInstance,
    data: CreateMainGenreRequest,
    session: Session
  ): Promise<APIResponse<MainGenres | null>>;

  updateMainGenre(
    ck: CookiesInstance,
    genre_id: number,
    data: UpdateMainGenreRequest,
    session: Session
  ): Promise<APIResponse<MainGenres | null>>;

  deleteMainGenre(
    ck: CookiesInstance,
    genre_id: number,
    session: Session
  ): Promise<APIResponse<null>>;
  getFollowSocialMediaConfig(
    ck: CookiesInstance,
    session: Session
  ): Promise<APIResponse<FollowSocialMediaConfigResponse | null>>;

  updateFollowSocialMediaConfig(
    ck: CookiesInstance,
    data: UpdateFollowSocialMediaConfigRequest,
    session: Session
  ): Promise<APIResponse<FollowSocialMediaConfigResponse | null>>;

  getRewardedAdsConfig(
    ck: CookiesInstance,
    session: Session
  ): Promise<APIResponse<RewardedAdsConfigResponse | null>>;
  updateRewardedAdsConfig(
    ck: CookiesInstance,
    data: UpdateRewardedAdsConfigRequest,
    session: Session
  ): Promise<APIResponse<RewardedAdsConfigResponse | null>>;
  getPaymentCountdownConfig(
    ck: CookiesInstance,
    session: Session
  ): Promise<APIResponse<PaymentCountdownConfigResponse | null>>;
  updatePaymentCountdownConfig(
    ck: CookiesInstance,
    data: UpdatePaymentCountdownConfigRequest,
    session: Session
  ): Promise<APIResponse<PaymentCountdownConfigResponse | null>>;
  getPopUpOtherAppConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<PopUpOtherAppConfigResponse | null>>;
  updatePopUpOtherAppConfig(
    cookies: CookiesInstance,
    session: Session,
    data: UpdatePopUpOtherAppConfigRequest
  ): Promise<APIResponse<PopUpOtherAppConfigResponse | null>>;
  getBannerAdsConfig(
    cookies: CookiesInstance,
    session: Session
  ): Promise<APIResponse<BannerAdsConfigResponse | null>>;
  updateBannerAdsConfig(
    cookies: CookiesInstance,
    session: Session,
    data: UpdateBannerAdsConfigRequest
  ): Promise<APIResponse<BannerAdsConfigResponse | null>>;
}
