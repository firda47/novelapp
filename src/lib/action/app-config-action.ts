"use server";
import { Session } from "next-auth";
import { CreateGenreRequest, UpdateGenreRequest } from "../dtos/novel-dto";
import { newApplicationConfigRepository } from "../repository/app-config-repository";
import { cookies } from "next/headers";
import {
  CreateMainGenreRequest,
  UpdateGiftConfigRequest,
  UpdateMainGenreRequest,
  UpdateMobileAppConfigRequest,
  UpdatePaymentConsumableConfigRequest,
  UpdatePaymentEventConfigRequest,
  UpdatePaymentSubscriptionConfigRequest,
  UpdateSupportConfigRequest,
} from "../dtos/app-mobile-config-dto";
import {
  UpdateFollowSocialMediaConfigRequest,
  UpdateRewardedAdsConfigRequest,
  UpdatePaymentCountdownConfigRequest,
  UpdateBannerAdsConfigRequest,
  UpdatePopUpOtherAppConfigRequest,
} from "../validations/app-mobile-config-validation";

export async function createGenreAction(
  data: CreateGenreRequest,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return await repo.createGenre(cookies(), data, session);
}
export async function deleteGenreAction(genre_id: number, session: Session) {
  const repo = newApplicationConfigRepository();
  return await repo.deleteGenre(cookies(), genre_id, session);
}
export async function updateGenreAction(
  genre_id: number,
  updated: UpdateGenreRequest,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return await repo.updateGenre(cookies(), genre_id, updated, session);
}
export async function createMainGenreAction(
  data: CreateMainGenreRequest,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return await repo.createMainGenre(cookies(), data, session);
}
export async function deleteMainGenreAction(
  main_genre_id: number,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return await repo.deleteMainGenre(cookies(), main_genre_id, session);
}
export async function updateMainGenreAction(
  main_genre_id: number,
  updated: UpdateMainGenreRequest,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return await repo.updateMainGenre(cookies(), main_genre_id, updated, session);
}

export async function getGiftConfigAction(session: Session) {
  const repo = newApplicationConfigRepository();
  return await repo.getGiftConfig(cookies(), session);
}

export async function updateGiftConfigAction(
  data: UpdateGiftConfigRequest,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return await repo.updateGiftConfig(cookies(), data, session);
}

export async function getMobileAppConfigAction(session: Session) {
  const repo = newApplicationConfigRepository();
  return await repo.getMobileAppConfig(cookies(), session);
}

export async function updateMobileAppConfigAction(
  data: UpdateMobileAppConfigRequest,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return await repo.updateMobileAppConfig(cookies(), data, session);
}

export async function getPaymentConsumableConfigAction(session: Session) {
  const repo = newApplicationConfigRepository();
  return await repo.getPaymentConsumableConfig(cookies(), session);
}

export async function updatePaymentConsumableConfigAction(
  data: UpdatePaymentConsumableConfigRequest,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return await repo.updatePaymentConsumableConfig(cookies(), data, session);
}

export async function getPaymentEventConfigAction(session: Session) {
  const repo = newApplicationConfigRepository();
  return await repo.getPaymentEventConfig(cookies(), session);
}

export async function updatePaymentEventConfigAction(
  data: UpdatePaymentEventConfigRequest,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return await repo.updatePaymentEventConfig(cookies(), data, session);
}

export async function getPaymentSubscriptionConfigAction(session: Session) {
  const repo = newApplicationConfigRepository();
  return await repo.getPaymentSubscriptionConfig(cookies(), session);
}

export async function updatePaymentSubscriptionConfigAction(
  data: UpdatePaymentSubscriptionConfigRequest,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return await repo.updatePaymentSubscriptionConfig(cookies(), data, session);
}

export async function getSupportConfigAction(session: Session) {
  const repo = newApplicationConfigRepository();
  return await repo.getSupportConfig(cookies(), session);
}

export async function updateSupportConfigAction(
  data: UpdateSupportConfigRequest,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return await repo.updateSupportConfig(cookies(), data, session);
}

export async function getFollowSocialMediaConfigAction(session: Session) {
  const repo = newApplicationConfigRepository();
  return await repo.getFollowSocialMediaConfig(cookies(), session);
}

export async function updateFollowSocialMediaConfigAction(
  data: UpdateFollowSocialMediaConfigRequest,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return await repo.updateFollowSocialMediaConfig(cookies(), data, session);
}

export async function getRewardedAdsConfigAction(session: Session) {
  const repo = newApplicationConfigRepository();
  return await repo.getRewardedAdsConfig(cookies(), session);
}

export async function updateRewardedAdsConfigAction(
  data: UpdateRewardedAdsConfigRequest,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return await repo.updateRewardedAdsConfig(cookies(), data, session);
}

export async function getPaymentCountdownConfigAction(session: Session) {
  const repo = newApplicationConfigRepository();
  return await repo.getPaymentCountdownConfig(cookies(), session);
}

export async function updatePaymentCountdownConfigAction(
  data: UpdatePaymentCountdownConfigRequest,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return await repo.updatePaymentCountdownConfig(cookies(), data, session);
}
export async function getPopUpOtherAppConfigAction(session: Session) {
  const repo = newApplicationConfigRepository();
  return repo.getPopUpOtherAppConfig(cookies(), session);
}

export async function updatePopUpOtherAppConfigAction(
  data: UpdatePopUpOtherAppConfigRequest,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return repo.updatePopUpOtherAppConfig(cookies(), session, data);
}

export async function getBannerAdsConfigAction(session: Session) {
  const repo = newApplicationConfigRepository();
  return repo.getBannerAdsConfig(cookies(), session);
}

export async function updateBannerAdsConfigAction(
  data: UpdateBannerAdsConfigRequest,
  session: Session
) {
  const repo = newApplicationConfigRepository();
  return repo.updateBannerAdsConfig(cookies(), session, data);
}
