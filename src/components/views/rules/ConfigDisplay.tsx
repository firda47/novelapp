import React, { memo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge as BadgeShadcn } from "@/components/ui/badge";
import {
  CalendarIcon,
  ChevronRight,
  Construction,
  ExternalLink,
  FunnelPlus as Update,
  Smartphone,
  Coins,
  Share2,
  Star,
  Users,
  FileStack,
  Package,
  PackagePlus,
  CalendarDays,
  CalendarCheck,
  Hash,
  Clock,
  Gift,
  Calendar,
  Key,
  UserPlus,
  AwardIcon,
  Facebook,
  Instagram,
  Check,
  X,
  BookType,
  Youtube,
  Percent,
  Lock,
  Tablet,
  MonitorPlay,
  ImageIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  ApplicationMobileConfigResponse,
  UpdateMobileAppConfigRequest,
  ApplicationMobileConfig,
} from "@/src/lib/dtos/app-mobile-config-dto";
import Badge from "../../ui/badge/Badge";
import ContainerIcons from "../../atoms/ContainerIcon";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import TimeAgoCell from "../../atoms/TimeAgoCell";
import { truncateText } from "@/src/utils/text";
import Link from "next/link";
import {
  BannerAdsConfigResponse,
  FollowSocialMediaConfigResponse,
  PaymentCountdownConfigResponse,
  PopUpOtherAppConfigResponse,
  RewardedAdsConfigResponse,
} from "@/src/lib/validations/app-mobile-config-validation";
import { Switch } from "@/components/ui/switch";

type ConfigDisplayProps = {
  config: ApplicationMobileConfig;
  className?: string;
};

const FeatureToggleItem = memo(
  ({
    label,
    description,
    value,
    icon,
    lastUpdated,
  }: {
    label: string;
    description: string;
    value: boolean;
    icon: React.ReactNode;
    lastUpdated?: string;
  }) => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <div className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <ContainerIcons variant="gray" className="shrink-0">
              {icon}
            </ContainerIcons>
            <div className="text-start">
              <p className="text-sm font-medium">{label}</p>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Switch
              // className="data-[state=checked]:bg-gray-500"
              color="gray"
              checked={value}
              disabled
              defaultChecked={value}
            />
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>
      </HoverCardTrigger>
      <HoverCardContent className="w-80" align="start">
        <div className="flex gap-4">
          <ContainerIcons variant="gray" className="shrink-0 h-10 w-10">
            {icon}
          </ContainerIcons>
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">{label}</h4>
            <p className="text-sm text-muted-foreground">
              {description} When enabled, this will affect all users
              immediately.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="text-sm font-medium">Status:</span>
              <Badge variant={value ? "light" : "solid"}>
                {value ? "Active" : "Inactive"}
              </Badge>
            </div>
            {lastUpdated && (
              <div className="flex items-center text-xs text-muted-foreground">
                <CalendarIcon className="mr-2 h-3 w-3 opacity-70" />
                <TimeAgoCell date={lastUpdated} />
              </div>
            )}
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
);

// BATAS
export const ConfigDisplay = ({ config, className }: ConfigDisplayProps) => {
  return (
    <div className={cn("container mx-auto p-4", className)}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
        {/* App Info Section */}
        <AppInfoSection config={config} />

        {/* Ads & Coins Section */}
        <AdsCoinsSection config={config} />

        {/* Rewards Section */}
        <RewardsSection config={config} />

        {/* Reading & Web Section */}
        <ReadingWebSection config={config} />

        {/* System Info Section */}
        <SystemInfoSection config={config} />

        {/* Daily Rewards Section */}
        <DailyRewardsSection config={config} />

        {/* New Features Section */}
        <NewFeaturesSection config={config} />
      </div>
    </div>
  );
};

const AppInfoSection = memo(
  ({ config }: { config: ApplicationMobileConfig }) => (
    <Card className="lg:col-span-3 shadow-none border-none">
      <CardContent className="space-y-4">
        <div>
          <h3 className="mb-3 text-sm font-medium text-muted-foreground">
            Basic Information
          </h3>
          <div className="space-y-3">
            <ConfigItem
              label="App Version"
              value={`v${config.app_version}`}
              description="The current version of the mobile application"
              icon={<span className="text-xs">v</span>}
              lastUpdated={config.updated_at}
            />
            <ConfigItem
              label="App URL"
              value={config.app_url || "Not configured"}
              description="Direct download link for the application"
              isUrl={!!config.app_url}
              icon={<ExternalLink className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />
            <ConfigItem
              label="Web URL"
              value={config.web_url || "Not configured"}
              description="Official website for the application"
              isUrl={!!config.web_url}
              icon={<ExternalLink className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />
            <ConfigItem
              label="Forgot Password URL"
              value={config.forgot_password_url || "Not configured"}
              description="Password recovery page URL"
              isUrl={!!config.forgot_password_url}
              icon={<Key className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-medium text-muted-foreground">
            Feature Toggles
          </h3>
          <div className="space-y-3">
            <FeatureToggleItem
              label="Maintenance Mode"
              description="Temporarily disable the application"
              value={config.is_maintenance || false}
              icon={<Construction className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />
            <FeatureToggleItem
              label="Show Web Link"
              description="Display a link to the official website"
              value={config.is_show_web || false}
              icon={<FileStack className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />
            <FeatureToggleItem
              label="Rewarded Ads"
              description="Enable rewarded ads functionality"
              value={config.rewarded_ads || false}
              icon={<AwardIcon className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />
            <FeatureToggleItem
              label="Event Shorts Novel"
              description="Enable special event for shorts and novels"
              value={config.event_shorts_novel || false}
              icon={<Calendar className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
);

const AdsCoinsSection = memo(
  ({ config }: { config: ApplicationMobileConfig }) => (
    <Card className="lg:col-span-2 border-none shadow-none">
      <CardHeader>
        <CardTitle>Ads & Coins Configuration</CardTitle>
        <CardDescription>
          Manage your advertisement units and coin rewards system
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex flex-col gap-2">
          <ConfigItem
            label="Android Ads Unit ID"
            value={config.rewarded_ads_unit_id_android || "Not configured"}
            description="AdMob rewarded ads unit ID for Android platform"
            icon={<Smartphone className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="iOS Ads Unit ID"
            value={config.rewarded_ads_unit_id_ios || "Not configured"}
            description="AdMob rewarded ads unit ID for iOS platform"
            icon={<Smartphone className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <ConfigItem
            label="Rewarded Ads Coins"
            value={config.rewarded_ads_coins || 0}
            description="Coins rewarded for watching a full rewarded ad"
            isNumber
            icon={<Coins className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="Share with Friends Coins"
            value={config.share_with_friends_coins || 0}
            description="Coins rewarded for successfully sharing the app"
            isNumber
            icon={<Share2 className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="Rating App Coins"
            value={config.rating_apps_coins || 0}
            description="Coins rewarded for rating the app in store"
            isNumber
            icon={<Star className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="Referral Code Coins"
            value={config.referral_code_coins || 0}
            description="Coins rewarded for successful referral code usage"
            isNumber
            icon={<Users className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="Fill Referral Code Coins"
            value={config.fill_referral_code_coins || 0}
            description="Coins rewarded for filling a referral code"
            isNumber
            icon={<UserPlus className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
        </div>
      </CardContent>
    </Card>
  )
);

const RewardsSection = memo(
  ({ config }: { config: ApplicationMobileConfig }) => (
    <Card className="lg:col-span-1 shadow-none border-none">
      <CardHeader>
        <CardTitle>Coin Packages</CardTitle>
        <CardDescription>
          Configure coin packages for in-app purchases
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <ConfigItem
          label="Small Package"
          value={config.coin_small || 0}
          description="Entry-level coin package for casual users"
          isNumber
          icon={<Package className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
        <ConfigItem
          label="Medium Package"
          value={config.coin_medium || 0}
          description="Popular choice for regular users"
          isNumber
          icon={<Package className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
        <ConfigItem
          label="Large Package"
          value={config.coin_large || 0}
          description="Best value for frequent users"
          isNumber
          icon={<Package className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
        <ConfigItem
          label="XL Package"
          value={config.coin_xl || 0}
          description="Premium package for power users"
          isNumber
          icon={<PackagePlus className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
        <ConfigItem
          label="Mega Package"
          value={config.coin_mega || 0}
          description="Largest available coin bundle"
          isNumber
          icon={<PackagePlus className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
      </CardContent>
    </Card>
  )
);

const DailyRewardsSection = memo(
  ({ config }: { config: ApplicationMobileConfig }) => (
    <Card className="lg:col-span-3 shadow-none border-none">
      <CardHeader>
        <CardTitle>Daily Rewards</CardTitle>
        <CardDescription>
          Configure consecutive login rewards for your users
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3">
          <ConfigItem
            label="Day 1"
            value={config.day_1_daily_reward || 0}
            description="First day login bonus"
            isNumber
            icon={<CalendarDays className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="Day 2"
            value={config.day_2_daily_rewards || 0}
            description="Second day consecutive login bonus"
            isNumber
            icon={<CalendarDays className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="Day 3"
            value={config.day_3_daily_rewards || 0}
            description="Third day streak reward"
            isNumber
            icon={<CalendarDays className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="Day 4"
            value={config.day_4_daily_rewards || 0}
            description="Mid-week bonus reward"
            isNumber
            icon={<CalendarDays className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="Day 5"
            value={config.day_5_daily_rewards || 0}
            description="Fifth day special reward"
            isNumber
            icon={<CalendarDays className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="Day 6"
            value={config.day_6_daily_rewards || 0}
            description="Weekend bonus reward"
            isNumber
            icon={<CalendarDays className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="Day 7"
            value={config.day_7_daily_rewards || 0}
            description="Weekly mega reward"
            isNumber
            icon={<CalendarCheck className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="Day 7 Bonus"
            value={config.day_7_bonus_reward || 0}
            description="Special bonus for completing weekly streak"
            isNumber
            icon={<Gift className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
        </div>
      </CardContent>
    </Card>
  )
);

const ReadingWebSection = memo(
  ({ config }: { config: ApplicationMobileConfig }) => (
    <Card className="lg:col-span-2 border-none shadow-none">
      <CardHeader>
        <CardTitle>Reading & Web Configuration</CardTitle>
        <CardDescription>
          Configure reading rewards and web settings
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <ConfigItem
            label="Reading Duration 1"
            value={`${config.reading_duration_1 || 0} min`}
            description="Minimum reading duration for first tier reward"
            icon={<Clock className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="Reading Coin 1"
            value={config.reading_coin_1 || 0}
            description="Coins rewarded for first reading duration"
            isNumber
            icon={<Coins className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="Reading Duration 2"
            value={`${config.reading_duration_2 || 0} min`}
            description="Minimum reading duration for second tier reward"
            icon={<Clock className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="Reading Coin 2"
            value={config.reading_coin_2 || 0}
            description="Coins rewarded for second reading duration"
            isNumber
            icon={<Coins className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
        </div>
      </CardContent>
    </Card>
  )
);

const NewFeaturesSection = memo(
  ({ config }: { config: ApplicationMobileConfig }) => (
    <Card className="lg:col-span-3 border-none shadow-none">
      <CardHeader>
        <CardTitle>Referral & Invitation Rewards</CardTitle>
        <CardDescription>
          Configure rewards for user referrals and invitations
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <ConfigItem
            label="Invite 10 Friends Reward"
            value={config.invites_10_friends_coin || 0}
            description="Coins rewarded for inviting 10 friends"
            isNumber
            icon={<UserPlus className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <ConfigItem
            label="Invite 20 Friends Reward"
            value={config.invites_20_friends_coin || 0}
            description="Coins rewarded for inviting 20 friends"
            isNumber
            icon={<UserPlus className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
        </div>
      </CardContent>
    </Card>
  )
);

const SystemInfoSection = memo(
  ({ config }: { config: ApplicationMobileConfig }) => (
    <Card className="lg:col-span-1 shadow-none border-none">
      <CardHeader>
        <CardTitle>System Information</CardTitle>
        <CardDescription>
          Technical details about this configuration
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <ConfigItem
          label="Config ID"
          value={"1"}
          description="Unique identifier for this configuration"
          icon={<Hash className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
        <ConfigItem
          label="Last Updated"
          value={new Date(config.updated_at).toLocaleString()}
          description="When this configuration was last modified"
          icon={<Update className="h-4 w-4" />}
        />
      </CardContent>
    </Card>
  )
);

interface SocialMediaConfigDisplayProps {
  config: FollowSocialMediaConfigResponse;
  className?: string;
}

export const SocialMediaConfigDisplay = ({
  config,
  className,
}: SocialMediaConfigDisplayProps) => {
  return (
    <div className={cn("container mx-auto p-4", className)}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
        {/* Facebook Configuration */}
        <SocialMediaCard
          platform="Facebook"
          icon={<Facebook className="h-5 w-5 text-blue-600" />}
          config={{
            url: config.facebook_url,
            android: config.follow_facebook_android,
            ios: config.follow_facebook_ios,
            coins: config.follow_facebook_coins,
            updated_at: config.updated_at,
          }}
        />

        {/* Instagram Configuration */}
        <SocialMediaCard
          platform="Instagram"
          icon={<Instagram className="h-5 w-5 text-pink-600" />}
          config={{
            url: config.instagram_url,
            android: config.follow_instagram_android,
            ios: config.follow_instagram_ios,
            coins: config.follow_instagram_coins,
            updated_at: config.updated_at,
          }}
        />

        {/* TikTok Configuration */}
        <SocialMediaCard
          platform="TikTok"
          icon={<BookType className="h-5 w-5 text-black" />}
          config={{
            url: config.tiktok_url,
            android: config.follow_tiktok_android,
            ios: config.follow_tiktok_ios,
            coins: config.follow_tiktok_coins,
            updated_at: config.updated_at,
          }}
        />

        {/* YouTube Configuration */}
        <SocialMediaCard
          platform="YouTube"
          icon={<Youtube className="h-5 w-5 text-red-600" />}
          config={{
            url: config.youtube_url,
            android: config.follow_youtube_android,
            ios: config.follow_youtube_ios,
            coins: config.follow_youtube_coins,
            updated_at: config.updated_at,
          }}
        />

        {/* System Information */}
        <SystemInfoCard config={config} />
      </div>
    </div>
  );
};

const SocialMediaCard = memo(
  ({
    platform,
    icon,
    config,
  }: {
    platform: string;
    icon: React.ReactNode;
    config: {
      url: string | null;
      android: boolean | null;
      ios: boolean | null;
      coins: number | null;
      updated_at: string;
    };
  }) => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Card className="cursor-pointer hover:bg-muted/50 transition-colors">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gray-100">{icon}</div>
              <span>{platform}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <ConfigItem label="Android" value={config.android ?? false} />
              <ConfigItem label="iOS" value={config.android ?? false} />
              {/* <ConfigItem
                label="Reward"
                value={config.coins ? `${config.coins} coins` : "-"}
              /> */}

              {config.url && (
                <div className="col-span-2">
                  <a
                    href={config.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {platform} URL
                  </a>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </HoverCardTrigger>
      <HoverCardContent className="w-80" align="start">
        <div className="flex justify-between space-x-4">
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">{platform} Configuration</h4>
            <div className="flex items-center pt-2">
              <CalendarIcon className="mr-2 h-4 w-4 opacity-70" />
              <span className="text-xs text-muted-foreground">
                Updated <TimeAgoCell date={config.updated_at} />
              </span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
);

SocialMediaCard.displayName = "SocialMediaCard";

const SystemInfoCard = memo(
  ({ config }: { config: FollowSocialMediaConfigResponse }) => (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>System Information</CardTitle>
        <CardDescription>Configuration metadata</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <ConfigItem
            label="Config ID"
            value={config.id}
            icon={<span className="text-xs">#</span>}
          />
          <ConfigItem
            label="Created At"
            value={new Date(config.created_at).toLocaleString()}
            icon={<CalendarIcon className="h-4 w-4" />}
          />
          <ConfigItem
            label="Last Updated"
            value={new Date(config.updated_at).toLocaleString()}
            icon={<CalendarIcon className="h-4 w-4" />}
          />
        </div>
      </CardContent>
    </Card>
  )
);

SystemInfoCard.displayName = "SystemInfoCard";

interface PaymentCountdownConfigDisplayProps {
  config: PaymentCountdownConfigResponse;
  className?: string;
}

export const PaymentCountdownConfigDisplay = ({
  config,
  className,
}: PaymentCountdownConfigDisplayProps) => {
  return (
    <div className={cn("container mx-auto p-4", className)}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
        {/* Main Configuration */}
        <ConfigItem
          label="Base Coins"
          value={config.coin}
          isNumber
          description="Base coin reward for countdown completion"
          icon={<Coins className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />

        <ConfigItem
          label="Bonus Coins"
          value={config.bonus_coin}
          isNumber
          description="Additional bonus coins"
          icon={<Gift className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />

        <ConfigItem
          label="Percentage Bonus"
          value={config.percentage_coin}
          description="Percentage bonus applied to base coins"
          icon={<Percent className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />

        <ConfigItem
          label="Duration (minutes)"
          value={config.duration}
          description="Countdown duration in minutes"
          icon={<Clock className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />

        {/* Feature Toggle */}
        <FeatureToggleItem
          label="Countdown Feature"
          description="Enable/disable the payment countdown feature"
          value={config.is_enable}
          icon={<Clock className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />

        {/* Labels */}
        {config.label_en && (
          <ConfigItem
            label="English Label"
            value={config.label_en}
            description="Display label in English"
            icon={<span className="text-xs">EN</span>}
            lastUpdated={config.updated_at}
          />
        )}

        {config.label_id && (
          <ConfigItem
            label="Indonesian Label"
            value={config.label_id}
            description="Display label in Indonesian"
            icon={<span className="text-xs">ID</span>}
            lastUpdated={config.updated_at}
          />
        )}

        {/* Descriptions */}
        {config.description_en && (
          <ConfigItem
            label="English Description"
            value={config.description_en}
            description="Detailed description in English"
            icon={<span className="text-xs">EN</span>}
            lastUpdated={config.updated_at}
          />
        )}

        {config.description_id && (
          <ConfigItem
            label="Indonesian Description"
            value={config.description_id}
            description="Detailed description in Indonesian"
            icon={<span className="text-xs">ID</span>}
            lastUpdated={config.updated_at}
          />
        )}

        {/* System Info */}
        <ConfigItem
          label="Config ID"
          value={config.id}
          description="Unique identifier for this configuration"
          icon={<span className="text-xs">#</span>}
          lastUpdated={config.updated_at}
        />

        <ConfigItem
          label="Created At"
          value={new Date(config.created_at).toLocaleString()}
          description="When this configuration was first created"
          icon={<CalendarIcon className="h-4 w-4" />}
        />

        <ConfigItem
          label="Last Updated"
          value={new Date(config.updated_at).toLocaleString()}
          description="When this configuration was last modified"
          icon={<CalendarIcon className="h-4 w-4" />}
        />
      </div>
    </div>
  );
};

interface RewardedAdsConfigDisplayProps {
  config: RewardedAdsConfigResponse;
  className?: string;
}

export const RewardedAdsConfigDisplay = ({
  config,
  className,
}: RewardedAdsConfigDisplayProps) => {
  return (
    <div className={cn("container mx-auto p-4", className)}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
        {/* Android Configuration */}
        <ConfigItem
          label="Android Ads Unit ID"
          value={config.rewarded_ads_unit_id_android || "Not set"}
          description="AdMob unit ID for Android rewarded ads"
          icon={<Smartphone className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />

        <FeatureToggleItem
          label="Android Rewarded Ads"
          description="Enable rewarded ads for Android users"
          value={config.rewarded_ads_android ?? false}
          icon={<Smartphone className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />

        {/* iOS Configuration */}
        <ConfigItem
          label="iOS Ads Unit ID"
          value={config.rewarded_ads_unit_id_ios || "Not set"}
          description="AdMob unit ID for iOS rewarded ads"
          icon={<Tablet className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />

        <FeatureToggleItem
          label="iOS Rewarded Ads"
          description="Enable rewarded ads for iOS users"
          value={config.rewarded_ads_ios ?? false}
          icon={<Tablet className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />

        {/* Rewards Configuration */}
        <ConfigItem
          label="Reward Amount"
          value={config.rewarded_ads_coins ?? 0}
          isNumber
          description="Coins awarded per rewarded ad view"
          icon={<Coins className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />

        <ConfigItem
          label="Daily Ad Limit"
          value={config.max_rewarded_ads ?? 0}
          description="Maximum rewarded ads per day per user"
          icon={<Smartphone className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />

        {/* Chapter Unlock Configuration */}
        <FeatureToggleItem
          label="Android Chapter Unlock"
          description="Enable chapter unlocking via rewarded ads on Android"
          value={config.rewarded_ads_unlock_chapter_android ?? false}
          icon={<Lock className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />

        <FeatureToggleItem
          label="iOS Chapter Unlock"
          description="Enable chapter unlocking via rewarded ads on iOS"
          value={config.rewarded_ads_unlock_chapter_ios ?? false}
          icon={<Lock className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />

        <ConfigItem
          label="Chapter Unlock Limit"
          value={config.max_rewarded_ads_unlock_chapter ?? 0}
          description="Maximum chapter unlocks via ads per day"
          icon={<Lock className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />

        {/* System Information */}
        <ConfigItem
          label="Config ID"
          value={config.id}
          description="Unique identifier for this configuration"
          icon={<span className="text-xs">#</span>}
          lastUpdated={config.updated_at}
        />

        <ConfigItem
          label="Created At"
          value={new Date(config.created_at).toLocaleString()}
          description="When this configuration was first created"
          icon={<CalendarIcon className="h-4 w-4" />}
        />

        <ConfigItem
          label="Last Updated"
          value={new Date(config.updated_at).toLocaleString()}
          description="When this configuration was last modified"
          icon={<CalendarIcon className="h-4 w-4" />}
        />
      </div>
    </div>
  );
};

type BannerAdsConfigDisplayProps = {
  config: BannerAdsConfigResponse;
};

export const BannerAdsConfigDisplay = ({
  config,
}: BannerAdsConfigDisplayProps) => {
  return (
    <Card className="lg:col-span-3 shadow-none border-none">
      <CardContent className="space-y-6">
        <div>
          <h3 className="mb-3 text-sm font-medium text-muted-foreground">
            Banner Ads Configuration
          </h3>
          <div className="space-y-3">
            <ConfigItem
              label="Android Banner ID"
              value={config.banner_ads_unit_id_android || "Not configured"}
              description="Banner Ad Unit ID for Android platform"
              icon={<Smartphone className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />
            <ConfigItem
              label="iOS Banner ID"
              value={config.banner_ads_unit_id_ios || "Not configured"}
              description="Banner Ad Unit ID for iOS platform"
              icon={<Smartphone className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />

            <FeatureToggleItem
              label="Enable Android Banner"
              description="Toggle banner ads on Android"
              value={config.banner_ads_android ?? false}
              icon={<MonitorPlay className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />
            <FeatureToggleItem
              label="Enable iOS Banner"
              description="Toggle banner ads on iOS"
              value={config.banner_ads_ios ?? false}
              icon={<MonitorPlay className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

BannerAdsConfigDisplay.displayName = "BannerAdsConfigDisplay";

type Props = {
  config: PopUpOtherAppConfigResponse;
};

export const PopUpOtherAppConfigDisplay = memo(({ config }: Props) => {
  return (
    <Card className="lg:col-span-3 shadow-none border-none">
      <CardContent className="space-y-6">
        <div>
          <h3 className="mb-3 text-sm font-medium text-muted-foreground">
            Pop-Up Other App Configuration
          </h3>
          <div className="space-y-3">
            <ConfigItem
              label="Android App URL"
              value={config.other_app_url_android || "Not configured"}
              description="The URL of the promoted Android app"
              isUrl={!!config.other_app_url_android}
              icon={<ExternalLink className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />

            <ConfigItem
              label="iOS App URL"
              value={config.other_app_url_ios || "Not configured"}
              description="The URL of the promoted iOS app"
              isUrl={!!config.other_app_url_ios}
              icon={<ExternalLink className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />

            <ConfigItem
              label="Android Image URL"
              value={config.other_app_image_android || "Not configured"}
              description="Image banner URL for Android"
              isUrl={!!config.other_app_image_android}
              icon={<ImageIcon className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />

            <ConfigItem
              label="iOS Image URL"
              value={config.other_app_image_ios || "Not configured"}
              description="Image banner URL for iOS"
              isUrl={!!config.other_app_image_ios}
              icon={<ImageIcon className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />

            <FeatureToggleItem
              label="Enable Android Pop-Up"
              description="Toggle visibility of the popup for Android"
              value={config.other_app_android ?? false}
              icon={<Smartphone className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />

            <FeatureToggleItem
              label="Enable iOS Pop-Up"
              description="Toggle visibility of the popup for iOS"
              value={config.other_app_ios ?? false}
              icon={<Smartphone className="h-4 w-4" />}
              lastUpdated={config.updated_at}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
});

PopUpOtherAppConfigDisplay.displayName = "PopUpOtherAppConfigDisplay";
const BooleanBadge = memo(({ value }: { value: boolean | null }) => {
  if (value === null)
    return <BadgeShadcn variant="outline">Not Set</BadgeShadcn>;

  return (
    <BadgeShadcn variant={value ? "default" : "destructive"} className="gap-2">
      {value ? (
        <>
          <Check className="h-3 w-3" /> Active
        </>
      ) : (
        <>
          <X className="h-3 w-3" /> Inactive
        </>
      )}
    </BadgeShadcn>
  );
});

BooleanBadge.displayName = "BooleanBadge";

const ConfigItem = memo(
  ({
    label,
    value,
    description,
    isNumber = false,
    isUrl = false,
    icon,
    lastUpdated,
    isBoolean,
  }: {
    label: string;
    value: string | number | boolean;
    description?: string;
    isNumber?: boolean;
    isUrl?: boolean;
    icon?: React.ReactNode;
    isBoolean?: boolean;
    lastUpdated?: string;
  }) => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <div className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            {icon && (
              <ContainerIcons variant="gray" className="shrink-0">
                {icon}
              </ContainerIcons>
            )}
            <div>
              <p className="text-start text-sm font-medium text-muted-foreground">
                {label}
              </p>
              {isUrl ? (
                <>
                  <Link
                    href={value as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lg:flex hidden  items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    {value}
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                  <Link
                    href={value as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="not-lg:flex hidden  items-center justify-between gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    {truncateText(String(value), 12)}
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                </>
              ) : isNumber ? (
                <p className="text-sm font-medium">
                  {value}
                  <span className="ml-1 text-muted-foreground">coins</span>
                </p>
              ) : isBoolean ? (
                <BooleanBadge value={value as boolean} />
              ) : (
                <p className="text-sm font-medium">
                  {typeof value === "string" ? truncateText(value, 20) : value}
                </p>
              )}
            </div>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </div>
      </HoverCardTrigger>
      <HoverCardContent className="w-80" align="start">
        <div className="flex gap-4">
          {icon && (
            <ContainerIcons variant="gray" className="shrink-0 h-10 w-10">
              {icon}
            </ContainerIcons>
          )}
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">{label}</h4>
            <p className="text-sm text-muted-foreground">
              {description || `Current value: ${value}`}
            </p>
            {isUrl && (
              <a
                href={value as string}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                Visit URL <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {lastUpdated && (
              <div className="flex items-center pt-1 text-xs text-muted-foreground">
                <CalendarIcon className="mr-2 h-3 w-3 opacity-70" />
                <TimeAgoCell date={lastUpdated} />
              </div>
            )}
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
);
