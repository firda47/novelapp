import { cn } from "@/lib/utils";

import {
  Package,
  PackagePlus,
  Gift,
  Star,
  Coins,
  BadgePercent,
  Tags,
  CalendarIcon,
  ChevronRight,
  Clock,
  CalendarDays,
  Percent,
  Calendar,
  FileText,
  Shield,
  Mail,
  Gem,
} from "lucide-react";

import { memo } from "react";
import {
  GiftConfigResponse,
  PaymentConsumableConfigResponse,
  PaymentEventConfigResponse,
  PaymentSubscriptionConfigResponse,
  SupportConfigResponse,
} from "@/src/lib/dtos/app-mobile-config-dto";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@/components/ui/hover-card";
import TimeAgoCell from "../../atoms/TimeAgoCell";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

interface PaymentConfigDisplayProps {
  config: PaymentConsumableConfigResponse;
  className?: string;
}
interface PaymentEventConfigDisplayProps {
  config: PaymentEventConfigResponse;
  className?: string;
}
interface PaymentSubscriptionConfigDisplayProps {
  config: PaymentSubscriptionConfigResponse;
  className?: string;
}
interface GiftConfigDisplayProps {
  config: GiftConfigResponse;
  className?: string;
}

export const GiftConfigDisplay = ({
  config,
  className,
}: GiftConfigDisplayProps) => {
  return (
    <div className={cn("container mx-auto", className)}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
        {/* Gift Information */}
        <Card className="shadow-none border-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Coins className="h-5 w-5 text-yellow-500" />
              Gift Configuration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 ">
              <ConfigItem
                label="Coins"
                value={config.coins}
                description="Default coin gift amount"
                icon={<Coins className="h-4 w-4" />}
                isNumber
                lastUpdated={config.updated_at}
              />

              <ConfigItem
                label="Diamonds"
                value={config.diamond}
                description="Default diamond gift amount"
                icon={<Gem className="h-4 w-4" />}
                isNumber
                lastUpdated={config.updated_at}
              />

              <ConfigItem
                label="Stars"
                value={config.star}
                description="Default star gift amount"
                icon={<Star className="h-4 w-4" />}
                isNumber
                lastUpdated={config.updated_at}
              />
            </div>
          </CardContent>
        </Card>

        {/* System Information */}
        <Card className="shadow-none border-none">
          <CardHeader>
            <CardTitle>System Information</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <ConfigItem
              label="Config ID"
              value={config.id}
              description="Unique identifier for this configuration"
              icon={<span className="text-xs">#</span>}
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
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
export const PaymentSubscriptionConfigDisplay = ({
  config,
  className,
}: PaymentSubscriptionConfigDisplayProps) => {
  return (
    <div className={cn("container ", className)}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* Weekly Package */}
        <SubscriptionPackage
          title="Weekly Subscription"
          coinValue={config.weekly_package}
          checkInValue={config.check_in_weekly_package}
          totalCheckIn={config.total_check_in_weekly_package}
          labelEn={config.label_en_weekly_package}
          labelId={config.label_id_weekly_package}
          updatedAt={config.updated_at}
        />

        {/* Monthly Package */}
        <SubscriptionPackage
          title="Monthly Subscription"
          coinValue={config.monthly_package}
          checkInValue={config.check_in_monthly_package}
          totalCheckIn={config.total_check_in_monthly_package}
          labelEn={config.label_en_monthly_package}
          labelId={config.label_id_monthly_package}
          updatedAt={config.updated_at}
        />

        {/* Yearly Package */}
        <SubscriptionPackage
          title="Yearly Subscription"
          coinValue={config.yearly_package}
          checkInValue={config.check_in_yearly_package}
          totalCheckIn={config.total_check_in_yearly_package}
          labelEn={config.label_en_yearly_package}
          labelId={config.label_id_yearly_package}
          updatedAt={config.updated_at}
        />

        {/* System Info - Full Width on Large Screen */}
        <div className="sm:col-span-2 lg:col-span-3">
          <SubscriptionSystemInfo config={config} />
        </div>
      </div>
    </div>
  );
};

const SubscriptionPackage = memo(
  ({
    title,
    coinValue,
    checkInValue,
    totalCheckIn,
    labelEn,
    labelId,
    updatedAt,
  }: {
    title: string;
    coinValue: number;
    checkInValue: number;
    totalCheckIn: number;
    labelEn: string;
    labelId: string;
    updatedAt: string;
  }) => (
    <Card className="shadow-none border-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-blue-500" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <CoinConfigItem
          label="Coin Value"
          value={coinValue}
          icon={<Coins className="h-4 w-4" />}
        />
        <ConfigItem
          label="Check-in Reward"
          value={`${checkInValue} coins`}
          description={`Daily check-in reward (${totalCheckIn} days total)`}
          icon={<CalendarDays className="h-4 w-4" />}
        />
        <ConfigItem
          label="Label (EN)"
          value={labelEn}
          description="English label for this package"
          icon={<span className="text-sm">EN</span>}
        />
        <ConfigItem
          label="Label (ID)"
          value={labelId}
          description="Indonesian label for this package"
          icon={<span className="text-sm">ID</span>}
        />
        <div className="flex items-center text-xs text-muted-foreground pt-2">
          <CalendarIcon className="mr-2 h-3 w-3 opacity-70" />
          <TimeAgoCell date={updatedAt} />
        </div>
      </CardContent>
    </Card>
  )
);

const SubscriptionSystemInfo = memo(
  ({ config }: { config: PaymentSubscriptionConfigResponse }) => (
    <Card className="lg:col-span-3 shadow-none border-none">
      <CardHeader>
        <CardTitle>System Information</CardTitle>
        <CardDescription>Subscription configuration metadata</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ConfigItem
          label="Config ID"
          value={config.id}
          description="Unique identifier for this configuration"
          icon={<span className="text-xs">#</span>}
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
      </CardContent>
    </Card>
  )
);

export const PaymentEventConfigDisplay = ({
  config,
  className,
}: PaymentEventConfigDisplayProps) => {
  return (
    <div className={cn("container mx-auto p-4", className)}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
        {/* Event Details */}
        <EventDetailsSection config={config} />

        {/* Coin & Bonus */}
        <CoinBonusSection config={config} />

        {/* System Info */}
        <EventSystemInfo config={config} />
      </div>
    </div>
  );
};
interface SupportConfigDisplayProps {
  config: SupportConfigResponse;
  className?: string;
}

export const SupportConfigDisplay = ({
  config,
  className,
}: SupportConfigDisplayProps) => {
  return (
    <div className={cn("container mx-auto p-4", className)}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
        {/* Support Information */}
        <Card className="shadow-none border-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-500" />
              Support Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ConfigItem
              label="Privacy Policy"
              value={config.privacy_policy}
              description="Application privacy policy content or URL"
              icon={<Shield className="h-4 w-4" />}
              isLongText
              lastUpdated={config.updated_at}
            />

            <ConfigItem
              label="Terms & Conditions"
              value={config.terms_and_condition}
              description="Application terms and conditions content or URL"
              icon={<FileText className="h-4 w-4" />}
              isLongText
              lastUpdated={config.updated_at}
            />

            <ConfigItem
              label="Support Email"
              value={config.email_support}
              description="Official support contact email"
              icon={<Mail className="h-4 w-4" />}
              isEmail
              lastUpdated={config.updated_at}
            />
          </CardContent>
        </Card>

        {/* System Information */}
        <Card className="shadow-none border-none">
          <CardHeader>
            <CardTitle>System Information</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <ConfigItem
              label="Config ID"
              value={config.id}
              description="Unique identifier for this configuration"
              icon={<span className="text-xs">#</span>}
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
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
const EventDetailsSection = memo(
  ({ config }: { config: PaymentEventConfigResponse }) => (
    <Card className="lg:col-span-1 shadow-none border-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarDays className="h-5 w-5 text-orange-500" />
          Event Details
        </CardTitle>
        <CardDescription>Special event configuration</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ConfigItem
          label="Event Name (EN)"
          value={config.label_en}
          description="English label for the event"
          icon={<span className="text-sm">EN</span>}
        />
        <ConfigItem
          label="Event Name (ID)"
          value={config.label_id}
          description="Indonesian label for the event"
          icon={<span className="text-sm">ID</span>}
        />
        <ConfigItem
          label="Start Time"
          value={new Date(config.start_time).toLocaleString()}
          description="When the event begins"
          icon={<Clock className="h-4 w-4" />}
        />
        <ConfigItem
          label="End Time"
          value={new Date(config.end_time).toLocaleString()}
          description="When the event concludes"
          icon={<Clock className="h-4 w-4" />}
        />
      </CardContent>
    </Card>
  )
);

const CoinBonusSection = memo(
  ({ config }: { config: PaymentEventConfigResponse }) => (
    <Card className="lg:col-span-1 shadow-none border-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Coins className="h-5 w-5 text-yellow-500" />
          Coin Rewards
        </CardTitle>
        <CardDescription>Event-specific coin bonuses</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <CoinConfigItem
          label="Base Coins"
          value={config.coin}
          icon={<Coins className="h-4 w-4" />}
        />
        <CoinConfigItem
          label="Bonus Coins"
          value={config.bonus_coin}
          icon={<Gift className="h-4 w-4" />}
        />
        <PercentageConfigItem
          label="Percentage Bonus"
          value={config.percentage_coin}
          icon={<Percent className="h-4 w-4" />}
        />
      </CardContent>
    </Card>
  )
);

const EventSystemInfo = memo(
  ({ config }: { config: PaymentEventConfigResponse }) => (
    <Card className="lg:col-span-2 shadow-none border-none">
      <CardHeader>
        <CardTitle>Event Description</CardTitle>
        <CardDescription>Detailed information about this event</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ConfigItem
          label="Description (EN)"
          value={config.description_en}
          description="English description for the event"
          icon={<span className="text-sm">EN</span>}
        />
        <ConfigItem
          label="Description (ID)"
          value={config.description_id}
          description="Indonesian description for the event"
          icon={<span className="text-sm">ID</span>}
        />
        <ConfigItem
          label="Created At"
          value={new Date(config.created_at).toLocaleString()}
          description="When this configuration was created"
          icon={<CalendarIcon className="h-4 w-4" />}
        />
        <ConfigItem
          label="Last Updated"
          value={new Date(config.updated_at).toLocaleString()}
          description="When this configuration was modified"
          icon={<CalendarIcon className="h-4 w-4" />}
        />
      </CardContent>
    </Card>
  )
);

export const PaymentConfigDisplay = ({
  config,
  className,
}: PaymentConfigDisplayProps) => {
  return (
    <div className={cn("container mx-auto p-4", className)}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
        {/* Regular Coin Packages */}
        <RegularCoinPackages config={config} />

        {/* Bonus Coin Packages */}
        <BonusCoinPackages config={config} />

        {/* Percentage Bonus */}
        <PercentageBonus config={config} />

        {/* Special Packages */}
        <SpecialPackages config={config} />

        {/* System Info */}
        <SystemInfo config={config} />
      </div>
    </div>
  );
};

const RegularCoinPackages = memo(
  ({ config }: { config: PaymentConsumableConfigResponse }) => (
    <Card className="lg:col-span-2 shadow-none border-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Coins className="h-5 w-5 text-yellow-500" />
          Regular Coin Packages
        </CardTitle>
        <CardDescription>Base coin amounts for each package</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <CoinConfigItem
            label="Small Package"
            value={config.coin_small}
            labels={{
              en: config.label_en_coin_small,
              id: config.label_id_coin_small,
            }}
            icon={<Package className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <CoinConfigItem
            label="Medium Package"
            value={config.coin_medium}
            labels={{
              en: config.label_en_coin_medium,
              id: config.label_id_coin_medium,
            }}
            icon={<Package className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <CoinConfigItem
            label="Large Package"
            value={config.coin_large}
            labels={{
              en: config.label_en_coin_large,
              id: config.label_id_coin_large,
            }}
            icon={<Package className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <CoinConfigItem
            label="XL Package"
            value={config.coin_xl}
            labels={{
              en: config.label_en_coin_xl,
              id: config.label_id_coin_xl,
            }}
            icon={<PackagePlus className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
          <CoinConfigItem
            label="Mega Package"
            value={config.coin_mega}
            labels={{
              en: config.label_en_coin_mega,
              id: config.label_id_coin_mega,
            }}
            icon={<PackagePlus className="h-4 w-4" />}
            lastUpdated={config.updated_at}
          />
        </div>
      </CardContent>
    </Card>
  )
);

const BonusCoinPackages = memo(
  ({ config }: { config: PaymentConsumableConfigResponse }) => (
    <Card className="lg:col-span-1 shadow-none border-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Gift className="h-5 w-5 text-green-500" />
          Bonus Coins
        </CardTitle>
        <CardDescription>Extra coins awarded with each package</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <CoinConfigItem
          label="Small Bonus"
          value={config.bonus_coin_small}
          icon={<Gift className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
        <CoinConfigItem
          label="Medium Bonus"
          value={config.bonus_coin_medium}
          icon={<Gift className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
        <CoinConfigItem
          label="Large Bonus"
          value={config.bonus_coin_large}
          icon={<Gift className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
        <CoinConfigItem
          label="XL Bonus"
          value={config.bonus_coin_xl}
          icon={<Gift className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
        <CoinConfigItem
          label="Mega Bonus"
          value={config.bonus_coin_mega}
          icon={<Gift className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
      </CardContent>
    </Card>
  )
);

const PercentageBonus = memo(
  ({ config }: { config: PaymentConsumableConfigResponse }) => (
    <Card className="lg:col-span-1 shadow-none border-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BadgePercent className="h-5 w-5 text-blue-500" />
          Percentage Bonus
        </CardTitle>
        <CardDescription>Bonus percentages for each package</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <PercentageConfigItem
          label="Small Package"
          value={config.percentage_coin_small}
          icon={<Tags className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
        <PercentageConfigItem
          label="Medium Package"
          value={config.percentage_coin_medium}
          icon={<Tags className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
        <PercentageConfigItem
          label="Large Package"
          value={config.percentage_coin_large}
          icon={<Tags className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
        <PercentageConfigItem
          label="XL Package"
          value={config.percentage_coin_xl}
          icon={<Tags className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
        <PercentageConfigItem
          label="Mega Package"
          value={config.percentage_coin_mega}
          icon={<Tags className="h-4 w-4" />}
          lastUpdated={config.updated_at}
        />
      </CardContent>
    </Card>
  )
);

const SpecialPackages = memo(
  ({ config }: { config: PaymentConsumableConfigResponse }) => (
    <Card className="lg:col-span-2 shadow-none border-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Star className="h-5 w-5 text-purple-500" />
          Special Packages
        </CardTitle>
        <CardDescription>
          Limited-time and special offer packages
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <CoinConfigItem
            label="Legend Package"
            value={config.coin_legend}
            bonus={config.bonus_coin_legend}
            percentage={config.percentage_coin_legend}
            labels={{
              en: config.label_en_coin_legend,
              id: config.label_id_coin_legend,
            }}
            icon={<Star className="h-4 w-4" />}
            lastUpdated={config.updated_at}
            isSpecial
          />
          <CoinConfigItem
            label="Beginner Package"
            value={config.coin_beginner}
            bonus={config.bonus_coin_beginner}
            percentage={config.percentage_coin_beginner}
            labels={{
              en: config.label_en_coin_beginner,
              id: config.label_id_coin_beginner,
            }}
            icon={<Star className="h-4 w-4" />}
            lastUpdated={config.updated_at}
            isSpecial
          />
        </div>
      </CardContent>
    </Card>
  )
);

const SystemInfo = memo(
  ({ config }: { config: PaymentConsumableConfigResponse }) => (
    <Card className="lg:col-span-1 shadow-none border-none">
      <CardHeader>
        <CardTitle>System Information</CardTitle>
        <CardDescription>Configuration metadata</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <ConfigItem
          label="Config ID"
          value={config.id}
          description="Unique identifier for this configuration"
          icon={<span className="text-xs">#</span>}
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
      </CardContent>
    </Card>
  )
);

interface CoinConfigItemProps {
  label: string;
  value: number;
  bonus?: number;
  percentage?: number;
  labels?: {
    en: string;
    id: string;
  };
  icon: React.ReactNode;
  lastUpdated?: string;
  isSpecial?: boolean;
}

const CoinConfigItem = memo(
  ({
    label,
    value,
    bonus,
    percentage,
    labels,
    icon,
    lastUpdated,
    isSpecial = false,
  }: CoinConfigItemProps) => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <div
          className={cn(
            "flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors cursor-pointer",
            isSpecial &&
              "border-purple-200 bg-purple-50/50 hover:bg-purple-100/50"
          )}
        >
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "p-2 rounded-lg bg-gray-100",
                isSpecial
                  ? "bg-purple-100 text-purple-600"
                  : "bg-gray-100 text-gray-600"
              )}
            >
              {icon}
            </div>
            <div className="text-start">
              <p className="text-sm font-medium">{label}</p>
              <div className="flex items-baseline gap-2">
                <p className="text-sm font-medium">{value}</p>
                <span className="text-xs text-muted-foreground">coins</span>
                {bonus && (
                  <span className="text-xs text-green-600 ml-2">
                    +{bonus}{" "}
                    <span className="text-muted-foreground">bonus</span>
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {percentage && (
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                +{percentage}%
              </span>
            )}
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>
      </HoverCardTrigger>
      <HoverCardContent className="w-80" align="start">
        <div className="flex gap-4">
          <div
            className={cn(
              "p-3 rounded-lg h-10 w-10 flex items-center justify-center",
              isSpecial
                ? "bg-purple-400 text-purple-600"
                : "bg-gray-400 text-gray-600"
            )}
          >
            {icon}
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">{label}</h4>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">
                  Base coins:
                </span>
                <span className="text-sm font-medium">{value}</span>
              </div>
              {bonus && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Bonus coins:
                  </span>
                  <span className="text-sm font-medium text-green-600">
                    +{bonus}
                  </span>
                </div>
              )}
              {percentage && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Percentage bonus:
                  </span>
                  <span className="text-sm font-medium text-blue-600">
                    +{percentage}%
                  </span>
                </div>
              )}
              {labels && (
                <>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      English label:
                    </span>
                    <span className="text-sm font-medium">{labels.en}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Indonesian label:
                    </span>
                    <span className="text-sm font-medium">{labels.id}</span>
                  </div>
                </>
              )}
            </div>
            {lastUpdated && (
              <div className="flex items-center pt-2 text-xs text-muted-foreground">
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

const PercentageConfigItem = memo(
  ({
    label,
    value,
    icon,
    lastUpdated,
  }: {
    label: string;
    value: number;
    icon: React.ReactNode;
    lastUpdated?: string;
  }) => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <div className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
              {icon}
            </div>
            <div className="text-start">
              <p className="text-sm font-medium">{label}</p>
              <p className="text-sm font-medium text-blue-600">+{value}%</p>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </div>
      </HoverCardTrigger>
      <HoverCardContent className="w-80 " align="start">
        <div className="flex gap-4">
          <div className="p-3 rounded-lg bg-blue-100 text-blue-600 h-10 w-10 flex items-center justify-center">
            {icon}
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">{label} Bonus</h4>
            <p className="text-sm text-muted-foreground">
              Users get an additional {value}% bonus coins when purchasing this
              package.
            </p>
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

const ConfigItem = memo(
  ({
    label,
    value,
    description,
    isNumber = false,
    isEmail = false,
    isLongText = false,
    icon,
    lastUpdated,
  }: {
    label: string;
    value: string | number;
    description?: string;
    isNumber?: boolean;
    isEmail?: boolean;
    isLongText?: boolean;
    icon?: React.ReactNode;
    lastUpdated?: string;
  }) => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <div className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            {icon && (
              <div className="p-2 rounded-lg bg-gray-100 text-gray-600">
                {icon}
              </div>
            )}
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                {label}
              </p>
              {isEmail ? (
                <a
                  href={`mailto:${value}`}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  {value}
                </a>
              ) : isNumber ? (
                <p className="text-sm font-medium">{value}</p>
              ) : isLongText ? (
                <p className="text-sm font-medium truncate max-w-[180px]">
                  {typeof value === "string" ? value : ""}
                </p>
              ) : (
                <p className="text-sm font-medium">
                  {typeof value === "string" ? value : ""}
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
            <div className="p-3 rounded-lg bg-gray-100 text-gray-600 h-10 w-10 flex items-center justify-center">
              {icon}
            </div>
          )}
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">{label}</h4>
            <p className="text-sm text-muted-foreground">
              {description || `Current value: ${value}`}
            </p>
            {isLongText && (
              <div className="p-2 mt-2 text-sm bg-gray-50 rounded-md max-h-[200px] overflow-y-auto">
                {value}
              </div>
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
