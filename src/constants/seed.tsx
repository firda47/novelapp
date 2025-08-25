import {
  BellDot,
  BookCopyIcon,
  BookText,
  Cloud,
  Cog,
  FolderPen,
  GridIcon,
  Group,
  HelpCircle,
  icons,
  LibraryBig,
  LockKeyhole,
  Megaphone,
  Palette,
  Settings,
  Settings2Icon,
  Share,
  SquareChartGantt,
  SquareLibrary,
  SubscriptIcon,
  TerminalSquare,
  User,
  User2,
  Users2,
  UsersRound,
  View,
} from "lucide-react";
import { NavItem } from "../types";
import { PortfolioResponse } from "../lib/dtos/user-dto";
import { MODE } from "../lib/config/config";

export const ITEMS_LAYOUT = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },

  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: <GridIcon />,
    },

    {
      title: "Repository",
      url: "/dashboard/novels/repository",
      icon: <FolderPen />,
    },
    {
      title: "Documentations",
      url: "/dashboard/docs",
      icon: <SquareChartGantt />,
    },
    {
      title: "Submission",
      url: "",
      icon: <SquareLibrary />,
      items: [
        {
          title: "In Review",
          url: "/dashboard/novels/status/in_review",
        },
        {
          title: "Approved",
          url: "/dashboard/novels/status/approved",
        },
        {
          title: "Rejected",
          url: "/dashboard/novels/status/rejected",
        },
      ],
    },
  ],

  navSecondary: [
    {
      title: "Settings",
      url: "",
      icon: <Settings />,
      items: [
        {
          title: "Profile",
          url: "/dashboard/accounts/profile",
        },
        {
          title: "Securitys",
          url: "/dashboard/accounts/securitys",
        },
        {
          title: "Appearance",
          url: "/dashboard/accounts/appearance",
        },
        {
          title: "Notifications",
          url: "/dashboard/accounts/notifications",
        },
        {
          title: "Display",
          url: "/dashboard/accounts/display",
        },
      ],
    },
  ],

  navAdmin: [
    {
      title: "Configurations",
      url: "",
      icon: <Settings2Icon />,
      items: [
        {
          title: "Payment Subscription",
          url: "/dashboard/subscription",
        },
        {
          title: "Payment Event",
          url: "/dashboard/event",
        },
        {
          title: "Payment Consumable",
          url: "/dashboard/consumable",
        },
        {
          title: "Mobile ",
          url: "/dashboard/mobile-config",
        },
        {
          title: "Support",
          url: "/dashboard/support",
        },
        {
          title: "Gift",
          url: "/dashboard/support",
        },
        {
          title: "Social Media",
          url: `/dashboard/social-media`,
        },
        {
          title: "Rewards",
          url: `/dashboard/rewards`,
        },
        {
          title: "Countdown",
          url: `/dashboard/count-down`,
        },
        {
          title: "Pop up",
          url: `/dashboard/pop-up`,
        },
        {
          title: "Banner Ads",
          url: `/dashboard/banner-ads`,
        },
      ],
    },
    {
      title: "Genre Config",
      url: "",
      icon: <BookCopyIcon />,
      items: [
        {
          title: "Main Genre",
          url: "/dashboard/main-genre",
        },
        {
          title: "Sub Genre",
          url: "/dashboard/sub-genre",
        },
      ],
    },
    {
      title: "Storages",
      icon: <Cloud />,
      url: "/dashboard/storages/summary",
    },
    {
      title: "Users",
      icon: <Users2 />,
      url: "/dashboard/users",
    },
    {
      title: "Novels",
      icon: <BookText />,
      url: "/dashboard/novels",
    },
    {
      title: "Short Novels",
      icon: <BookText />,
      url: "/dashboard/short-novels",
    },

    {
      title: "Recomendations",
      icon: <LibraryBig />,
      url: "",
      items: [
        {
          title: "Indonesian",
          url: "/dashboard/recomendations/id",
        },
        {
          title: "English",
          url: "/dashboard/recomendations/en",
        },
      ],
    },
  ],
};

export const SIDEBAR_ACCOUNT_LAYOUT: NavItem[] = [
  {
    name: "Profile",
    path: "/dashboard/accounts/profile",
    icon: <User />,
  },
  // TODO: Under Devlopment to Changed Password
  // {
  //   name: "Securitys",
  //   path: "/dashboard/accounts/securitys",
  //   icon: <LockKeyhole />,
  // },
  {
    name: "Appearance",
    path: "/dashboard/accounts/appearance",
    icon: <Palette />,
  },
  {
    name: "Notifications",
    path: "/dashboard/accounts/notifications",
    icon: <BellDot />,
  },
  {
    name: "Display",
    path: "/dashboard/accounts/display",
    icon: <View />,
  },
];
export const NAV_ROOT_ITEMS: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
    path: "/dashboard",
  },

  {
    icon: <Settings />,
    name: "Settings",
    subItems: [
      {
        name: "Profile",
        path: "/dashboard/accounts/profile",
      },
      {
        name: "Securitys",
        path: "/dashboard/accounts/securitys",
      },
      {
        name: "Appearance",
        path: "/dashboard/accounts/appearance",
      },
      {
        name: "Notifications",
        path: "/dashboard/accounts/notifications",
      },
      {
        name: "Display",
        path: "/dashboard/accounts/display",
      },
    ],
  },
  {
    name: "Submission",
    icon: <SquareLibrary />,
    subItems: [
      {
        name: "In Review",
        path: `/dashboard/novels/status/in_review`,
      },
      {
        name: "Approved",
        path: `/dashboard/novels/status/approved`,
      },
      {
        name: "Rejected",
        path: `/dashboard/novels/status/rejected`,
      },
    ],
  },
  {
    name: "Storages",
    icon: <Cloud />,
    path: "/dashboard/storages/summary",
  },
  {
    name: "Rules",
    icon: <Settings2Icon />,
    subItems: [
      {
        name: "Missions",
        path: "/dashboard/missions",
      },
      {
        name: "Config",
        path: "/dashboard/mobile-config",
      },
      {
        name: "Genres",
        path: "/dashboard/genres",
      },
      {
        name: "Users",
        path: "/dashboard/users",
      },
    ],
  },

  {
    name: "Repository",
    icon: <FolderPen />,
    path: "/dashboard/novels/repository",
  },

  {
    name: "Documentations",
    icon: <SquareChartGantt />,
    path: "/dashboard/docs",
  },
];
export const DOCS_INTERNAL_ROUTES: NavItem[] = [
  {
    icon: <SquareChartGantt />,
    name: "Overview",
    path: "/dashboard/docs/overview",
  },
];
const totalStats = {
  status: "success",
  status_code: 200,
  message: "Statistics fetched successfully",
  payload: {
    data: {
      total_coins: 152340,
      total_transactions: 984,
      total_novels: 27,
      period_start: "2025-05-01T00:00:00Z",
      period_end: "2025-05-30T23:59:59Z",
    },
    errors: [],
  },
};
export const PUBLIC_ROUTES = [
  { name: "Docs", href: "/docs" },
  { name: "Solution", href: "#link" },
  { name: "Pricing", href: "#link" },
  { name: "About", href: "#link" },
].filter((item) => (item.name !== "Docs" ? item.name : MODE !== "supabase"));

const novelStats = {
  status: "success",
  status_code: 200,
  message: "Novel statistics retrieved",
  payload: {
    data: [
      {
        title: "The Last Chronicle",
        novel_id: 1,
        total_coins: 40200,
        total_transactions: 210,
        total_chapters: 45,
        period_start: "2025-05-01T00:00:00Z",
        period_end: "2025-05-30T23:59:59Z",
      },
      {
        title: "Shadow Reign",
        novel_id: 2,
        total_coins: 27340,
        total_transactions: 135,
        total_chapters: 32,
        period_start: "2025-05-01T00:00:00Z",
        period_end: "2025-05-30T23:59:59Z",
      },
      {
        title: "Fatebound",
        novel_id: 3,
        total_coins: 19800,
        total_transactions: 87,
        total_chapters: 28,
        period_start: "2025-05-01T00:00:00Z",
        period_end: "2025-05-30T23:59:59Z",
      },
    ],
    errors: [],
  },
};

const trendsData = {
  status: "success",
  status_code: 200,
  message: "Trend data fetched successfully",
  payload: {
    data: [
      { period: "2025-01", total_coins: 10000, year: 2025, month: 1 },
      { period: "2025-02", total_coins: 15500, year: 2025, month: 2 },
      { period: "2025-03", total_coins: 21000, year: 2025, month: 3 },
      { period: "2025-04", total_coins: 18000, year: 2025, month: 4 },
      { period: "2025-05", total_coins: 22000, year: 2025, month: 5 },
    ],
    errors: [],
  },
};

const DUMMY_PORTFOLIO: PortfolioResponse = {
  user_id: 1,
  display_name: "John Doe",
  total_statistics: {
    total_coins: 1500,
    total_transactions: 25,
    total_novels: 10,
    period_start: "2023-01-01T00:00:00Z",
    period_end: "2023-12-31T23:59:59Z",
  },
  novel_statistics: [
    {
      novel_id: 101,
      title: "Novel Pertama",
      total_coins: 500,
      total_transactions: 10,
      total_chapters: 5,
      period_start: "2023-01-01T00:00:00Z",
      period_end: "2023-12-31T23:59:59Z",
    },
    {
      novel_id: 102,
      title: "Novel Kedua",
      total_coins: 1000,
      total_transactions: 15,
      total_chapters: 8,
      period_start: "2023-01-01T00:00:00Z",
      period_end: "2023-12-31T23:59:59Z",
    },
  ],
  top_novels: [
    {
      novel_id: 101,
      title: "Novel Pertama",
      total_coins: 500,
      total_transactions: 10,
      total_chapters: 5,
      period_start: "2023-01-01T00:00:00Z",
      period_end: "2023-12-31T23:59:59Z",
    },
  ],
  team: {
    team_id: 1,
    team_name: "Tim Kreatif",
  },
  revenue_visibility: "detailed",
};

export { trendsData, novelStats, totalStats, DUMMY_PORTFOLIO };
