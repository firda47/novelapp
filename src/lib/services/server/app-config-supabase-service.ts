import { CookiesInstance } from "@/src/types";
import {
  CreateGenreRequest,
  GenreResponse,
  MainGenres,
  UpdateGenreRequest,
} from "../../dtos/novel-dto";
import { Session } from "next-auth";

import { newUserRepository } from "../../repository/user-repository";
import { newUserModules } from "../../config/supabase/modules/users-module";
import { createClientWitoutCookies } from "../../config/supabase/server";
import { newApplicationConfigModules } from "../../config/supabase/modules/app-config-modules";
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
  UpdateMainGenreRequest,
  CreateMainGenreRequest,
} from "../../dtos/app-mobile-config-dto";
import {
  BannerAdsConfigResponse,
  FollowSocialMediaConfigResponse,
  PaymentCountdownConfigResponse,
  PopUpOtherAppConfigResponse,
  RewardedAdsConfigResponse,
  UpdateBannerAdsConfigRequest,
  UpdateBannerAdsConfigRequestSchema,
  UpdateFollowSocialMediaConfigRequest,
  UpdateFollowSocialMediaConfigRequestSchema,
  UpdateGiftConfigRequestSchema,
  UpdateMobileAppConfigRequestSchema,
  UpdatePaymentConsumableConfigRequestSchema,
  UpdatePaymentCountdownConfigRequest,
  UpdatePaymentCountdownConfigRequestSchema,
  UpdatePaymentEventConfigRequestSchema,
  UpdatePaymentSubscriptionConfigRequestSchema,
  UpdatePopUpOtherAppConfigRequest,
  UpdatePopUpOtherAppConfigRequestSchema,
  UpdateRewardedAdsConfigRequest,
  UpdateRewardedAdsConfigRequestSchema,
  UpdateSupportConfigRequestSchema,
} from "../../validations/app-mobile-config-validation";
import {
  APIResponse,
  mapSupabaseError,
  MISSING_SESSION,
} from "@/src/types/api";
import { revalidateTag } from "next/cache";

export async function createMainGenre(
  ck: CookiesInstance,
  data: CreateMainGenreRequest,
  session: Session
): Promise<APIResponse<MainGenres | null>> {
  const supabase = createClientWitoutCookies(ck);
  const mod = newApplicationConfigModules();
  const userMod = newUserModules();

  if (!session?.user?.user_id) return MISSING_SESSION;

  const { data: user, error: userError } = await userMod.findUserById(
    session.user.user_id,
    supabase
  );
  if (userError || !["admin", "official"].includes(user?.role || "")) {
    return mapSupabaseError(userError, "unauthorized");
  }

  const { data: genre, error } = await mod.createMainGenre(data, supabase);
  if (error || !genre) return mapSupabaseError(error, "create failed");
  revalidateTag("main-genres");

  return {
    message: "Main genre created successfully",
    payload: { data: genre, errors: [] },
    status: "success",
    status_code: 201,
  };
}

export async function updateMainGenre(
  ck: CookiesInstance,
  genre_id: number,
  data: UpdateMainGenreRequest,
  session: Session
): Promise<APIResponse<MainGenres | null>> {
  const supabase = createClientWitoutCookies(ck);
  const mod = newApplicationConfigModules();
  const userMod = newUserModules();

  if (!session?.user?.user_id) return MISSING_SESSION;

  const { data: user, error: userError } = await userMod.findUserById(
    session.user.user_id,
    supabase
  );
  if (userError || !["admin", "official"].includes(user?.role || "")) {
    return mapSupabaseError(userError, "unauthorized");
  }

  const { data: genre, error } = await mod.updateMainGenre(
    genre_id,
    data,
    supabase
  );
  if (error || !genre) return mapSupabaseError(error, "update failed");
  revalidateTag("main-genres");

  return {
    message: "Main genre updated successfully",
    payload: { data: genre, errors: [] },
    status: "success",
    status_code: 200,
  };
}

export async function deleteMainGenre(
  ck: CookiesInstance,
  genre_id: number,
  session: Session
): Promise<APIResponse<null>> {
  const supabase = createClientWitoutCookies(ck);
  const mod = newApplicationConfigModules();
  const userMod = newUserModules();

  if (!session?.user?.user_id) return MISSING_SESSION;

  const { data: user, error: userError } = await userMod.findUserById(
    session.user.user_id,
    supabase
  );
  if (userError || !["admin", "official"].includes(user?.role || "")) {
    return mapSupabaseError(userError, "unauthorized");
  }

  const { error, blocked } = await mod.deleteMainGenre(genre_id, supabase);
  if (blocked) {
    return {
      message: "Main genre cannot be deleted because it's used in novels",
      payload: {
        data: null,
        errors: [
          {
            message: "Main genre is referenced in novels",
            field: "main_genre_id",
          },
        ],
      },
      status: "error",
      status_code: 409,
    };
  }

  if (error) return mapSupabaseError(error, "delete failed");
  revalidateTag("main-genres");

  return {
    message: "Main genre deleted successfully",
    payload: { data: null, errors: [] },
    status: "success",
    status_code: 200,
  };
}

export async function updateGenre(
  ck: CookiesInstance,
  genre_id: number,
  data: UpdateGenreRequest,
  session: Session
): Promise<APIResponse<GenreResponse | null>> {
  try {
    if (!session || !session.user.user_id)
      return MISSING_SESSION as APIResponse<null> as APIResponse<null>;

    const userMod = newUserModules();
    const appConfMod = newApplicationConfigModules();
    const supabase = createClientWitoutCookies(ck);
    const { data: user, error: userError } = await userMod.findUserById(
      session.user.user_id,
      supabase
    );

    if (userError || !user || !user.role) {
      return mapSupabaseError(userError, "user not found");
    }
    if (!["admin", "official"].includes(user?.role)) {
      return mapSupabaseError(null, "unauthorized");
    }

    const { data: genre, error } = await appConfMod.updateGenre(
      genre_id,
      data,
      supabase
    );

    if (error || !genre) {
      return mapSupabaseError(error, "error updating genre");
    }
    revalidateTag("genres");
    return {
      message: "Genre updated successfully",
      payload: {
        data: genre,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "unexpected error");
  }
}
export async function deleteGenre(
  ck: CookiesInstance,
  genre_id: number,
  session: Session
): Promise<APIResponse<null>> {
  try {
    if (!session?.user?.user_id)
      return MISSING_SESSION as APIResponse<null> as APIResponse<null>;

    const supabase = createClientWitoutCookies(ck);
    const userMod = newUserModules();
    const appConfMod = newApplicationConfigModules();

    const { data: user, error: userError } = await userMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || !["admin", "official"].includes(user.role!)) {
      return mapSupabaseError(userError, "unauthorized");
    }

    const { error } = await appConfMod.deleteGenre(genre_id, supabase);
    // console.log("🚀 ~ error:", error);
    if (error) {
      return mapSupabaseError(error, error.message);
    }
    revalidateTag("genres");

    return {
      message: "Genre deleted successfully",
      payload: { data: null, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "unexpected error");
  }
}
export async function createGenre(
  ck: CookiesInstance,
  data: CreateGenreRequest,
  session: Session
): Promise<APIResponse<GenreResponse | null>> {
  try {
    if (!session?.user?.user_id)
      return MISSING_SESSION as APIResponse<null> as APIResponse<null>;

    const supabase = createClientWitoutCookies(ck);
    const userMod = newUserModules();
    const appConfMod = newApplicationConfigModules();

    const { data: user, error: userError } = await userMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || !["admin", "official"].includes(user.role!)) {
      return mapSupabaseError(userError, "unauthorized");
    }

    const { data: genre, error } = await appConfMod.createGenre(data, supabase);
    if (error || !genre) {
      return mapSupabaseError(error, "error creating genre");
    }
    revalidateTag("genres");

    return {
      message: "Genre created successfully",
      payload: { data: genre, errors: [] },
      status: "success",
      status_code: 201,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "unexpected error");
  }
}

export const getGiftConfig = async (
  ck: CookiesInstance,
  session: Session
): Promise<APIResponse<GiftConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id)
      return MISSING_SESSION as APIResponse<null>;

    const supabase = createClientWitoutCookies(ck);
    const appConfMod = newApplicationConfigModules();

    const { data, error } = await appConfMod.getGiftConfig(supabase);
    if (error || !data) {
      return mapSupabaseError(error, "Failed to fetch gift config");
    }

    return {
      message: "Gift config fetched successfully",
      payload: {
        data,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const updateGiftConfig = async (
  ck: CookiesInstance,
  data: UpdateGiftConfigRequest,
  session: Session
): Promise<APIResponse<GiftConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id)
      return MISSING_SESSION as APIResponse<null>;

    const validatedData = UpdateGiftConfigRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const userMod = newUserModules();
    const appConfMod = newApplicationConfigModules();

    // Validasi admin
    const { data: user, error: userError } = await userMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || !["admin", "official"].includes(user.role!)) {
      return mapSupabaseError(
        userError,
        "Unauthorized: only admin or official can update config"
      );
    }

    const { data: config, error } = await appConfMod.updateGiftConfig(
      validatedData,
      supabase
    );
    if (error || !config) {
      return mapSupabaseError(error, "Failed to update gift config");
    }

    return {
      message: "Gift config updated successfully",
      payload: {
        data: config,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const getMobileAppConfig = async (
  ck: CookiesInstance,
  session: Session
): Promise<APIResponse<MobileAppConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id)
      return MISSING_SESSION as APIResponse<null>;

    const supabase = createClientWitoutCookies(ck);
    const appConfMod = newApplicationConfigModules();

    const { data, error } = await appConfMod.getMobileAppConfig(supabase);
    if (error || !data) {
      return mapSupabaseError(error, "Failed to fetch mobile app config");
    }

    return {
      message: "Mobile app config fetched successfully",
      payload: {
        data,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const updateMobileAppConfig = async (
  ck: CookiesInstance,
  data: UpdateMobileAppConfigRequest,
  session: Session
): Promise<APIResponse<MobileAppConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id)
      return MISSING_SESSION as APIResponse<null>;

    const validatedData = UpdateMobileAppConfigRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const userMod = newUserModules();
    const appConfMod = newApplicationConfigModules();

    // Validasi admin
    const { data: user, error: userError } = await userMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || !["admin", "official"].includes(user.role!)) {
      return mapSupabaseError(
        userError,
        "Unauthorized: only admin or official can update config"
      );
    }

    const { data: config, error } = await appConfMod.updateMobileAppConfig(
      validatedData,
      supabase
    );
    if (error || !config) {
      return mapSupabaseError(error, "Failed to update mobile app config");
    }

    // console.log("🚀 ~ config:", config);
    return {
      message: "Mobile app config updated successfully",
      payload: {
        data: config,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    // console.log("🚀 ~ err:", err);
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const getPaymentConsumableConfig = async (
  ck: CookiesInstance,
  session: Session
): Promise<APIResponse<PaymentConsumableConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id)
      return MISSING_SESSION as APIResponse<null>;

    const supabase = createClientWitoutCookies(ck);
    const appConfMod = newApplicationConfigModules();

    const { data, error } =
      await appConfMod.getPaymentConsumableConfig(supabase);
    if (error || !data) {
      return mapSupabaseError(
        error,
        "Failed to fetch payment consumable config"
      );
    }

    return {
      message: "Payment consumable config fetched successfully",
      payload: {
        data,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    // console.log("🚀 ~ err:", err);
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const updatePaymentConsumableConfig = async (
  ck: CookiesInstance,
  data: UpdatePaymentConsumableConfigRequest,
  session: Session
): Promise<APIResponse<PaymentConsumableConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id)
      return MISSING_SESSION as APIResponse<null>;

    const validatedData =
      UpdatePaymentConsumableConfigRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const userMod = newUserModules();
    const appConfMod = newApplicationConfigModules();

    // Validasi admin
    const { data: user, error: userError } = await userMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || !["admin", "official"].includes(user.role!)) {
      return mapSupabaseError(
        userError,
        "Unauthorized: only admin or official can update config"
      );
    }

    const { data: config, error } =
      await appConfMod.updatePaymentConsumableConfig(validatedData, supabase);
    if (error || !config) {
      return mapSupabaseError(
        error,
        "Failed to update payment consumable config"
      );
    }

    return {
      message: "Payment consumable config updated successfully",
      payload: {
        data: config,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const getPaymentEventConfig = async (
  ck: CookiesInstance,
  session: Session
): Promise<APIResponse<PaymentEventConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id)
      return MISSING_SESSION as APIResponse<null>;

    const supabase = createClientWitoutCookies(ck);
    const appConfMod = newApplicationConfigModules();

    const { data, error } = await appConfMod.getPaymentEventConfig(supabase);
    if (error || !data) {
      return mapSupabaseError(error, "Failed to fetch payment event config");
    }

    return {
      message: "Payment event config fetched successfully",
      payload: {
        data,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const updatePaymentEventConfig = async (
  ck: CookiesInstance,
  data: UpdatePaymentEventConfigRequest,
  session: Session
): Promise<APIResponse<PaymentEventConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id)
      return MISSING_SESSION as APIResponse<null>;

    const validatedData = UpdatePaymentEventConfigRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const userMod = newUserModules();
    const appConfMod = newApplicationConfigModules();

    // Validasi admin
    const { data: user, error: userError } = await userMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || !["admin", "official"].includes(user.role!)) {
      return mapSupabaseError(
        userError,
        "Unauthorized: only admin or official can update config"
      );
    }

    const { data: config, error } = await appConfMod.updatePaymentEventConfig(
      validatedData,
      supabase
    );
    if (error || !config) {
      return mapSupabaseError(error, "Failed to update payment event config");
    }

    return {
      message: "Payment event config updated successfully",
      payload: {
        data: config,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const getPaymentSubscriptionConfig = async (
  ck: CookiesInstance,
  session: Session
): Promise<APIResponse<PaymentSubscriptionConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id)
      return MISSING_SESSION as APIResponse<null>;

    const supabase = createClientWitoutCookies(ck);
    const appConfMod = newApplicationConfigModules();

    const { data, error } =
      await appConfMod.getPaymentSubscriptionConfig(supabase);
    if (error || !data) {
      return mapSupabaseError(
        error,
        "Failed to fetch payment subscription config"
      );
    }

    return {
      message: "Payment subscription config fetched successfully",
      payload: {
        data,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const updatePaymentSubscriptionConfig = async (
  ck: CookiesInstance,
  data: UpdatePaymentSubscriptionConfigRequest,
  session: Session
): Promise<APIResponse<PaymentSubscriptionConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id)
      return MISSING_SESSION as APIResponse<null>;

    const validatedData =
      UpdatePaymentSubscriptionConfigRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const userMod = newUserModules();
    const appConfMod = newApplicationConfigModules();

    // Validasi admin
    const { data: user, error: userError } = await userMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || !["admin", "official"].includes(user.role!)) {
      return mapSupabaseError(
        userError,
        "Unauthorized: only admin or official can update config"
      );
    }

    const { data: config, error } =
      await appConfMod.updatePaymentSubscriptionConfig(validatedData, supabase);
    // console.log("🚀 ~ config:", config);
    if (error || !config) {
      // console.log("🚀 ~ error:", error);
      return mapSupabaseError(
        error,
        "Failed to update payment subscription config"
      );
    }

    return {
      message: "Payment subscription config updated successfully",
      payload: {
        data: config,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const getSupportConfig = async (
  ck: CookiesInstance,
  session: Session
): Promise<APIResponse<SupportConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id)
      return MISSING_SESSION as APIResponse<null> as APIResponse<null>;

    const supabase = createClientWitoutCookies(ck);
    const appConfMod = newApplicationConfigModules();

    const { data, error } = await appConfMod.getSupportConfig(supabase);
    if (error || !data) {
      return mapSupabaseError(error, "Failed to fetch support config");
    }

    return {
      message: "Support config fetched successfully",
      payload: {
        data,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const updateSupportConfig = async (
  ck: CookiesInstance,
  data: UpdateSupportConfigRequest,
  session: Session
): Promise<APIResponse<SupportConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id)
      return MISSING_SESSION as APIResponse<null>;

    const validatedData = UpdateSupportConfigRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const userMod = newUserModules();
    const appConfMod = newApplicationConfigModules();

    // Validasi admin
    const { data: user, error: userError } = await userMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || !["admin", "official"].includes(user.role!)) {
      return mapSupabaseError(
        userError,
        "Unauthorized: only admin or official can update config"
      );
    }

    const { data: config, error } = await appConfMod.updateSupportConfig(
      validatedData,
      supabase
    );
    if (error || !config) {
      return mapSupabaseError(error, "Failed to update support config");
    }

    return {
      message: "Support config updated successfully",
      payload: {
        data: config,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const getFollowSocialMediaConfig = async (
  ck: CookiesInstance,
  session: Session
): Promise<APIResponse<FollowSocialMediaConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id) return MISSING_SESSION;

    const supabase = createClientWitoutCookies(ck);
    const appConfMod = newApplicationConfigModules();

    const { data, error } =
      await appConfMod.getFollowSocialMediaConfig(supabase);
    if (error || !data) {
      return mapSupabaseError(
        error,
        "Failed to fetch follow social media config"
      );
    }

    return {
      message: "Follow social media config fetched successfully",
      payload: {
        data,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const updateFollowSocialMediaConfig = async (
  ck: CookiesInstance,
  data: UpdateFollowSocialMediaConfigRequest,
  session: Session
): Promise<APIResponse<FollowSocialMediaConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id) return MISSING_SESSION;

    const validatedData =
      UpdateFollowSocialMediaConfigRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const userMod = newUserModules();
    const appConfMod = newApplicationConfigModules();

    const { data: user, error: userError } = await userMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || !["admin", "official"].includes(user.role!)) {
      return mapSupabaseError(
        userError,
        "Unauthorized: only admin or official can update config"
      );
    }

    const { data: config, error } =
      await appConfMod.updateFollowSocialMediaConfig(validatedData, supabase);
    if (error || !config) {
      return mapSupabaseError(
        error,
        "Failed to update follow social media config"
      );
    }

    return {
      message: "Follow social media config updated successfully",
      payload: {
        data: config,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const getRewardedAdsConfig = async (
  ck: CookiesInstance,
  session: Session
): Promise<APIResponse<RewardedAdsConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id) return MISSING_SESSION;

    const supabase = createClientWitoutCookies(ck);
    const appConfMod = newApplicationConfigModules();

    const { data, error } = await appConfMod.getRewardedAdsConfig(supabase);
    if (error || !data) {
      return mapSupabaseError(error, "Failed to fetch rewarded ads config");
    }

    return {
      message: "Rewarded ads config fetched successfully",
      payload: {
        data,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const updateRewardedAdsConfig = async (
  ck: CookiesInstance,
  data: UpdateRewardedAdsConfigRequest,
  session: Session
): Promise<APIResponse<RewardedAdsConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id) return MISSING_SESSION;

    const validatedData = UpdateRewardedAdsConfigRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const userMod = newUserModules();
    const appConfMod = newApplicationConfigModules();

    const { data: user, error: userError } = await userMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || !["admin", "official"].includes(user.role!)) {
      return mapSupabaseError(
        userError,
        "Unauthorized: only admin or official can update config"
      );
    }

    const { data: config, error } = await appConfMod.updateRewardedAdsConfig(
      validatedData,
      supabase
    );
    if (error || !config) {
      return mapSupabaseError(error, "Failed to update rewarded ads config");
    }

    return {
      message: "Rewarded ads config updated successfully",
      payload: {
        data: config,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const getPaymentCountdownConfig = async (
  ck: CookiesInstance,
  session: Session
): Promise<APIResponse<PaymentCountdownConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id) return MISSING_SESSION;

    const supabase = createClientWitoutCookies(ck);
    const appConfMod = newApplicationConfigModules();

    const { data, error } =
      await appConfMod.getPaymentCountdownConfig(supabase);
    if (error || !data) {
      return mapSupabaseError(
        error,
        "Failed to fetch payment countdown config"
      );
    }

    return {
      message: "Payment countdown config fetched successfully",
      payload: {
        data,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export const updatePaymentCountdownConfig = async (
  ck: CookiesInstance,
  data: UpdatePaymentCountdownConfigRequest,
  session: Session
): Promise<APIResponse<PaymentCountdownConfigResponse | null>> => {
  try {
    if (!session || !session.user.user_id) return MISSING_SESSION;

    const validatedData = UpdatePaymentCountdownConfigRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(ck);
    const userMod = newUserModules();
    const appConfMod = newApplicationConfigModules();

    const { data: user, error: userError } = await userMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || !["admin", "official"].includes(user.role!)) {
      return mapSupabaseError(
        userError,
        "Unauthorized: only admin or official can update config"
      );
    }

    const { data: config, error } =
      await appConfMod.updatePaymentCountdownConfig(validatedData, supabase);
    if (error || !config) {
      return mapSupabaseError(
        error,
        "Failed to update payment countdown config"
      );
    }

    return {
      message: "Payment countdown config updated successfully",
      payload: {
        data: config,
        errors: [],
      },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
};

export async function getPopUpOtherAppConfig(
  cookies: CookiesInstance,
  session: Session
): Promise<APIResponse<PopUpOtherAppConfigResponse | null>> {
  try {
    if (!session || !session.user.user_id) return MISSING_SESSION;

    const supabase = createClientWitoutCookies(cookies);
    const appConfMod = newApplicationConfigModules();

    const { data, error } = await appConfMod.getPopUpOtherAppConfig(supabase);
    if (error || !data) {
      return mapSupabaseError(error, "Failed to fetch pop-up other app config");
    }

    return {
      message: "Pop-up other app config fetched successfully",
      payload: { data, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
}

export async function updatePopUpOtherAppConfig(
  cookies: CookiesInstance,
  data: UpdatePopUpOtherAppConfigRequest,
  session: Session
): Promise<APIResponse<PopUpOtherAppConfigResponse | null>> {
  try {
    if (!session || !session.user.user_id) return MISSING_SESSION;

    const validatedData = UpdatePopUpOtherAppConfigRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(cookies);
    const userMod = newUserModules();
    const appConfMod = newApplicationConfigModules();

    const { data: user, error: userError } = await userMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || !["admin", "official"].includes(user.role!)) {
      return mapSupabaseError(
        userError,
        "Unauthorized: only admin or official can update config"
      );
    }

    const { data: config, error } = await appConfMod.updatePopUpOtherAppConfig(
      validatedData,
      supabase
    );
    if (error || !config) {
      return mapSupabaseError(
        error,
        "Failed to update pop-up other app config"
      );
    }

    return {
      message: "Pop-up other app config updated successfully",
      payload: { data: config, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
}

export async function getBannerAdsConfig(
  cookies: CookiesInstance,
  session: Session
): Promise<APIResponse<BannerAdsConfigResponse | null>> {
  try {
    if (!session || !session.user.user_id) return MISSING_SESSION;

    const supabase = createClientWitoutCookies(cookies);
    const appConfMod = newApplicationConfigModules();

    const { data, error } = await appConfMod.getBannerAdsConfig(supabase);
    if (error || !data) {
      return mapSupabaseError(error, "Failed to fetch banner ads config");
    }

    return {
      message: "Banner ads config fetched successfully",
      payload: { data, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
}

export async function updateBannerAdsConfig(
  cookies: CookiesInstance,
  data: UpdateBannerAdsConfigRequest,
  session: Session
): Promise<APIResponse<BannerAdsConfigResponse | null>> {
  try {
    if (!session || !session.user.user_id) return MISSING_SESSION;

    const validatedData = UpdateBannerAdsConfigRequestSchema.parse(data);
    const supabase = createClientWitoutCookies(cookies);
    const userMod = newUserModules();
    const appConfMod = newApplicationConfigModules();

    const { data: user, error: userError } = await userMod.findUserById(
      session.user.user_id,
      supabase
    );
    if (userError || !user || !["admin", "official"].includes(user.role!)) {
      return mapSupabaseError(
        userError,
        "Unauthorized: only admin or official can update config"
      );
    }

    const { data: config, error } = await appConfMod.updateBannerAdsConfig(
      validatedData,
      supabase
    );
    if (error || !config) {
      return mapSupabaseError(error, "Failed to update banner ads config");
    }

    return {
      message: "Banner ads config updated successfully",
      payload: { data: config, errors: [] },
      status: "success",
      status_code: 200,
    };
  } catch (err: any) {
    return mapSupabaseError(err, "Unexpected error");
  }
}
