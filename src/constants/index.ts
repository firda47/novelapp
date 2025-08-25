import { CheckCircle, XCircle } from "lucide-react";
import { MultiSelectOption } from "../components/form/MultiSelect";
import { SelectOptions } from "../components/form/Select";
import { ReviewStatus, SubmissionStatus } from "../types/novel";
import { NovelDetailResponse } from "../lib/dtos/novel-dto";

class Constant {
  static HIDE_LAYOUT_HEADER_ROUTES = ["auth", "dashboard"];
  static GENRES_ALIAS = { en: "English", id: "Indonesia" };

  static fallbackImage = "https://picsum.photos/200/300";
  static fallbackAdminID = "bKgrL384beW1ULWxZHkbfLIVXn82"; //JAN KESERINGAN MAKE INI, NANTII GANTII KALO UDA DIGAWEAN
  static fallbackUserID = "JYhPZqMlAiV4DhISxwAUrRL6lsK2"; //JAN KESERINGAN MAKE INI, NANTII GANTII KALO UDA DIGAWEAN
  // Base style (similar to your example)
  static ROLE_ADMIN = "admin";

  static AVAILABLE_BUCKET = ["users", "official", "novels"];

  static RATE_AGE = [
    { value: "12", label: "0-12" },
    { value: "18", label: "18 ++" },
  ];
  static ROLE = [
    { value: "admin", label: "Admin (Privileged)" },
    { value: "user", label: "Role (Default)" },
  ];

  static NAV_RULES_ROUTE = [
    {
      label: "Subscription",
      href: `/dashboard/subscription`,
      value: "subscription",
    },
    {
      label: "Social Media",
      href: `/dashboard/social-media`,
      value: "social-media",
    },
    {
      label: "Rewards",
      href: `/dashboard/rewards`,
      value: "rewards",
    },
    {
      label: "Countdown",
      href: `/dashboard/count-down`,
      value: "count-down",
    },
    {
      label: "Mobile Config",
      href: `/dashboard/mobile-config`,
      value: "mobile-config",
    },
    {
      label: "Payment Event",
      href: `/dashboard/event`,
      value: "event",
    },
    {
      label: "Consumable",
      href: `/dashboard/consumable`,
      value: "consumable",
    },
    {
      label: "Gift",
      href: `/dashboard/gift`,
      value: "gift",
    },
    {
      label: "Support",
      href: `/dashboard/support`,
      value: "support",
    },
    {
      label: "Pop Up",
      href: `/dashboard/pop-up`,
      value: "pop-up",
    },
    {
      label: "Banner Ads",
      href: `/dashboard/banner-ads`,
      value: "banner-ads",
    },
  ];
  static SHORT_NOVEL_ROUTES = [
    {
      label: "Short Novels",
      href: `/dashboard/short-novels`,
      value: "short-novels",
    },
    {
      label: "Leaderboard",
      href: `/dashboard/leaderboard`,
      value: "leaderboard",
    },
  ];
  static GENRE_CONFIG_ROUTES = [
    {
      label: "Main Genres",
      href: `/dashboard/main-genre`,
      value: "main-genre",
    },
    {
      label: "Sub Genres",
      href: `/dashboard/sub-genre`,
      value: "sub-genre",
    },
  ];
  static GENRES_GENDER = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "neutral", label: "Neutral" },
  ];
  static GENRES_COUNTRY = [
    { value: "id", label: "Indonesia" },
    { value: "em", label: "Inggris" },
  ];
  static STATUS_REVIEW_OPTIONS = [
    {
      value: "approved" as ReviewStatus,
      label: "Approve",
      icon: CheckCircle,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-100 dark:bg-green-900/30",
    },
    {
      value: "rejected" as ReviewStatus,
      label: "Reject",
      icon: XCircle,
      color: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-100 dark:bg-red-900/30",
    },
  ];
  static statusColorMap: { [key: string]: string } = {
    rejected: "bg-red-500", // Red for deleted
    published: "bg-blue-500", // Blue for published
    in_review: "bg-yellow-500", // Yellow for in review
    approved: "bg-teal-500", // Teal for approved
    none: "bg-orange-500", // Orange for none (waiting)
    submitted: "bg-orange-400", // Orange for none (waiting)
  };
  static DUMMY_SUBMISSIONS_HISTORY = [
    {
      submission_id: 1,
      source_novel_id: 101,
      submission_notes: "Initial submission for review.",
      submission_status: "in_review" as const,
      submitted_at: "2023-10-01T12:00:00Z",
      reviews: [
        {
          review_id: 1,
          status: "approved" as const,
          notes: "Great work! Minor edits needed.",
          created_at: "2023-10-02T09:30:00Z",
        },
        {
          review_id: 2,
          status: "pending_revision" as const,
          notes:
            "Please address the following points: character development, pacing.",
          created_at: "2023-10-05T14:15:00Z",
        },
      ],
    },
    {
      submission_id: 2,
      source_novel_id: 102,
      submission_notes: "Resubmission after revisions.",
      submission_status: "approved" as const,
      submitted_at: "2023-09-15T08:45:00Z",
      reviews: [
        {
          review_id: 3,
          status: "approved" as const,
          notes: "Revisions look good. Approved!",
          created_at: "2023-09-20T10:00:00Z",
        },
      ],
    },
    {
      submission_id: 3,
      source_novel_id: 103,
      submission_notes: null,
      submission_status: "rejected" as const,
      submitted_at: "2023-08-25T16:30:00Z",
      reviews: [
        {
          review_id: 4,
          status: "rejected" as const,
          notes: "The story lacks coherence and depth.",
          created_at: "2023-08-28T11:20:00Z",
        },
      ],
    },
    {
      submission_id: 4,
      source_novel_id: 104,
      submission_notes: "Requesting feedback on plot and characters.",
      submission_status: "pending_revision" as const,
      submitted_at: "2023-10-10T13:10:00Z",
      reviews: [
        {
          review_id: 5,
          status: "pending_revision" as const,
          notes: "Consider developing the antagonist further.",
          created_at: "2023-10-12T14:50:00Z",
        },
      ],
    },
    {
      submission_id: 5,
      source_novel_id: 105,
      submission_notes: "First submission, looking forward to the review.",
      submission_status: "submitted" as const,
      submitted_at: "2023-11-01T09:00:00Z",
      reviews: [],
    },
  ];

  static statusMap: { [key: string]: string } = {
    rejected: "Rejected",
    published: "Published",
    in_review: "In Review",
    approved: "Approved",
    none: "Not Attempt",
    submitted: "Not Attempt",
  };
  // Default variant (matches your example)
  static defaultVariant = ` text-gray-700 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300`;

  // Danger variant (red colors - for delete/destructive actions)
  static dangerVariant = ` text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-900/20 dark:hover:text-red-300`;

  // Success variant (green colors - for confirm/positive actions)
  static successVariant = ` text-green-600 hover:bg-green-50 hover:text-green-700 dark:text-green-400 dark:hover:bg-green-900/20 dark:hover:text-green-300`;

  // Warning variant (yellow colors - for caution/warning actions)
  static warningVariant = ` text-yellow-600 hover:bg-yellow-50 hover:text-yellow-700 dark:text-yellow-400 dark:hover:bg-yellow-900/20 dark:hover:text-yellow-300`;

  // Info variant (blue colors - for informational actions)
  static infoVariant = ` text-blue-600 hover:bg-blue-50 hover:text-blue-700 dark:text-blue-400 dark:hover:bg-blue-900/20 dark:hover:text-blue-300`;

  // Primary variant (indigo/purple - for main actions)
  static primaryVariant = ` text-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 dark:text-indigo-400 dark:hover:bg-indigo-900/20 dark:hover:text-indigo-300`;
  static blurHashCover = "L16kFeM|00oy01az^*s.00t7_1M|";
  // Secondary variant (gray - for less important actions)
  static secondaryVariant = ` text-gray-600 hover:bg-gray-50 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800/20 dark:hover:text-gray-300`;
  static imagePlaceholder =
    "https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80";
  static smallLogo = "/icons/logo_web.png";
  static COVER_AUTH = "/svgs/shape/grid-01.svg";
  static genres: SelectOptions[] = [
    { label: "Romantic", value: "romantic" },
    { label: "Mystery", value: "mystery" },
    { label: "Horror", value: "horror" },
    { label: "Comedy", value: "comedy" },
    { label: "Historical", value: "historical" },
    { label: "Science Fiction", value: "science fiction" },
  ];

  static COUNTRY_CODES = {
    AU: "Australia",

    CZ: "Czech Republic",
    FR: "France",
    BG: "Bulgaria",
    US: "United States",
    TR: "Turkey",
    NL: "Netherlands",
    BE: "Belgium",
    RU: "Russia",
    IT: "Italy",
    GR: "Greece",
    MA: "Morocco",
    PH: "Philippines",
    SG: "Singapore",
    GB: "United Kingdom",
    DE: "Germany",
    MX: "Mexico",
    ID: "Indonesia",
    CA: "Canada",
    SE: "Sweden",
    ES: "Spain",
    UA: "Ukraine",
    IE: "Ireland",
    BR: "Brazil",
    HK: "Hong Kong",
    ZA: "South Africa",
    PT: "Portugal",
    PL: "Poland",
    IL: "Israel",
    DK: "Denmark",
    FI: "Finland",
    SI: "Slovenia",
    AR: "Argentina",
    RO: "Romania",
    JP: "Japan",
    IN: "India",
    CH: "Switzerland",
    TH: "Thailand",
    NO: "Norway",
    NZ: "New Zealand",
    KR: "South Korea",
    MY: "Malaysia",
    EG: "Egypt",
    VN: "Vietnam",
    NG: "Nigeria",
    KE: "Kenya",
    CO: "Colombia",
    SA: "Saudi Arabia",
    PK: "Pakistan",
    IR: "Iran",
    BD: "Bangladesh",
    VE: "Venezuela",
    CL: "Chile",
    HU: "Hungary",
    AT: "Austria",
    SK: "Slovakia",
    HR: "Croatia",
    RS: "Serbia",
    KZ: "Kazakhstan",
    BY: "Belarus",
    PE: "Peru",
    IQ: "Iraq",
    SY: "Syria",
    YE: "Yemen",
    ZM: "Zambia",
    ZW: "Zimbabwe",
    GH: "Ghana",
    TZ: "Tanzania",
    UG: "Uganda",
    DZ: "Algeria",
    TN: "Tunisia",
    LB: "Lebanon",
    JO: "Jordan",
    AE: "United Arab Emirates",
    QA: "Qatar",
    KW: "Kuwait",
    OM: "Oman",
    BH: "Bahrain",
    IS: "Iceland",
    MT: "Malta",
    LU: "Luxembourg",
    MC: "Monaco",
    LI: "Liechtenstein",
    SM: "San Marino",
    VA: "Vatican City",
    AQ: "Antarctica",
  };

  static NOVEL_DETAIL_ERROR: NovelDetailResponse = {
    novel_id: 1,
    source_main_genre_id: 1,

    title: "Oops, something went wrong: Failed to load novel details.",
    cover: "https://example.com/error-cover.jpg",
    description:
      "We encountered an unexpected error while fetching the novel data. Please try again later.",
    status: "ongoing",
    audio_synopsis: undefined,
    source_creator_id: -999,
    rate_age: 18,
    gender_target: "all",
    country_code: "XX",
    pen_name: "Unknown Author",
    is_collaborative: false,
    source_team_id: undefined,
    submission_status: "none" as SubmissionStatus, // Assuming your SubmissionStatus allows 'error' or cast it as needed
    is_published_to_app: false,
    total_chapters: 0,
    total_comments: 0,
    genres: [],
    chapters: [],
    total_views: 0,
    total_purchases: 0,
    created_at: new Date().toISOString(),
    total_words: 0,
    total_coins: 0,
    is_creator: false,
    updated_at: new Date().toISOString(),
    comments: [],
    last_reading: undefined,
    has_commented: false,
  };
  static NOVEL_STATAUS = [
    { label: "Ongoing", value: "ongoing" },
    { label: "Completed", value: "completed" },
  ];
  static NOVEL_GENRES: MultiSelectOption[] = [
    { value: "fantasy", text: "Fantasy", selected: false },
    { value: "science-fiction", text: "Science Fiction", selected: false },
    { value: "mystery", text: "Mystery", selected: false },
    { value: "thriller", text: "Thriller", selected: false },
    { value: "romance", text: "Romance", selected: false },
    { value: "horror", text: "Horror", selected: false },
    {
      value: "historical-fiction",
      text: "Historical Fiction",
      selected: false,
    },
    { value: "young-adult", text: "Young Adult", selected: false },
    { value: "dystopian", text: "Dystopian", selected: false },
    { value: "adventure", text: "Adventure", selected: false },
    { value: "literary-fiction", text: "Literary Fiction", selected: false },
    { value: "non-fiction", text: "Non-Fiction", selected: false },
    { value: "biography", text: "Biography", selected: false },
    { value: "self-help", text: "Self-Help", selected: false },
    { value: "poetry", text: "Poetry", selected: false },
    { value: "graphic-novel", text: "Graphic Novel", selected: false },
    { value: "children", text: "Children's", selected: false },
    { value: "classic", text: "Classic", selected: false },
    { value: "magical-realism", text: "Magical Realism", selected: false },
    { value: "urban-fantasy", text: "Urban Fantasy", selected: false },
    { value: "crime", text: "Crime", selected: false },
  ];

  static DUMMY_NOVELS: NovelDetailResponse[] = [
    {
      novel_id: 1,
      title: "The Great Adventure",
      cover: "https://loremflickr.com/300/300/nature",
      description: "An epic tale of heroes and villains...",
      status: "ongoing",
      pen_name: "Author One",
      gender_target: "Male",
      total_chapters: 45,
      country_code: "US",
      created_at: "2022-01-01",
      genres: [],
      is_collaborative: false,
      is_published_to_app: true,
      source_creator_id: 1,
      submission_status: "in_review",
      source_main_genre_id: 1,

      total_words: 50000,
      chapters: [],
      total_comments: 10,
      total_views: 1000,
      total_purchases: 5,
    },

    {
      novel_id: 2,
      title: "Mystery of the Lost City",
      cover: "https://loremflickr.com/300/300/city",
      description: "A thrilling journey through ancient ruins...",
      status: "completed",
      pen_name: "Author Two",
      gender_target: "Female",
      total_chapters: 30,
      country_code: "UK",
      created_at: "2021-05-15",
      genres: [],
      is_collaborative: true,
      is_published_to_app: true,
      source_creator_id: 2,
      submission_status: "pending_revision",
      total_words: 75000,
      chapters: [],
      total_comments: 25,
      total_views: 5000,
      source_main_genre_id: 1,

      total_purchases: 15,
    },

    {
      novel_id: 3,
      title: "Love in the Time of War",
      cover: "https://loremflickr.com/300/300/love",
      description: "A romantic story set against the backdrop of conflict...",
      status: "ongoing",
      pen_name: "Author Three",
      gender_target: "Female",
      total_chapters: 20,
      country_code: "FR",
      created_at: "2023-02-10",
      genres: [],
      is_collaborative: false,
      is_published_to_app: true,
      source_creator_id: 3,
      submission_status: "in_review",
      total_words: 30000,
      chapters: [],
      total_comments: 5,
      source_main_genre_id: 1,

      total_views: 2000,
      total_purchases: 8,
    },

    {
      novel_id: 4,
      title: "The Science of Magic",
      cover: "https://loremflickr.com/300/300/science",
      description: "Exploring the intersection of science and magic...",
      status: "completed",
      pen_name: "Author Four",
      gender_target: "Male",
      total_chapters: 50,
      country_code: "CA",
      created_at: "2020-11-20",
      genres: [],
      is_collaborative: true,
      is_published_to_app: false,
      source_creator_id: 4,
      submission_status: "approved",
      total_words: 120000,
      chapters: [],
      total_comments: 30,
      total_views: 8000,
      total_purchases: 20,
      source_main_genre_id: 1,
    },

    {
      source_main_genre_id: 1,

      novel_id: 5,
      title: "Journey to the Unknown",
      cover: "https://loremflickr.com/300/300/unknown",
      description: "A journey that defies the laws of reality...",
      status: "ongoing",
      pen_name: "Author Five",
      gender_target: "Male",
      total_chapters: 15,
      country_code: "AU",
      created_at: "2022-07-01",
      genres: [],
      is_collaborative: false,
      is_published_to_app: true,
      source_creator_id: 5,
      submission_status: "in_review",
      total_words: 45000,
      chapters: [],
      total_comments: 12,
      total_views: 1500,
      total_purchases: 3,
    },

    {
      novel_id: 6,
      title: "Secrets of the Ocean",
      cover: "https://loremflickr.com/300/300/ocean",
      description: "Uncovering the mysteries beneath the waves...",
      status: "completed",
      pen_name: "Author Six",
      gender_target: "Female",
      total_chapters: 25,
      country_code: "JP",
      created_at: "2021-09-05",
      genres: [],
      is_collaborative: true,
      is_published_to_app: true,
      source_creator_id: 6,
      submission_status: "in_review",
      total_words: 60000,
      chapters: [],
      total_comments: 18,
      total_views: 3000,
      total_purchases: 10,
      source_main_genre_id: 1,
    },

    {
      novel_id: 7,
      title: "The Last Guardian",
      cover: "https://loremflickr.com/300/300/guardian",
      description: "A tale of bravery and sacrifice...",
      status: "ongoing",
      pen_name: "Author Seven",
      gender_target: "Male",
      total_chapters: 40,
      country_code: "IN",
      created_at: "2023-01-15",
      genres: [],
      is_collaborative: false,
      is_published_to_app: true,
      source_creator_id: 7,
      submission_status: "in_review",
      total_words: 70000,
      chapters: [],
      total_comments: 20,
      total_views: 4000,
      total_purchases: 12,
      source_main_genre_id: 1,
    },

    {
      novel_id: 8,
      title: "Whispers of the Forest",
      cover: "https://loremflickr.com/300/300/forest",
      description: "A magical journey through enchanted woods...",
      status: "completed",
      pen_name: "Author Eight",
      gender_target: "Female",
      total_chapters: 35,
      country_code: "BR",
      created_at: "2022-03-30",
      genres: [],
      is_collaborative: true,
      is_published_to_app: true,
      source_creator_id: 8,
      submission_status: "approved",
      total_words: 55000,
      chapters: [],
      total_comments: 15,
      total_views: 2500,
      total_purchases: 7,
      source_main_genre_id: 1,
    },

    {
      novel_id: 9,
      title: "Echoes of the Past",
      cover: "https://loremflickr.com/300/300/past",
      description: "A historical drama that transcends time...",
      status: "ongoing",
      pen_name: "Author Nine",
      gender_target: "Male",
      total_chapters: 28,
      country_code: "DE",
      created_at: "2023-04-12",
      genres: [],
      is_collaborative: false,
      is_published_to_app: true,
      source_creator_id: 9,
      submission_status: "in_review",
      total_words: 80000,
      chapters: [],
      total_comments: 22,
      total_views: 3500,
      total_purchases: 9,
      source_main_genre_id: 1,
    },

    {
      novel_id: 10,
      title: "The Time Traveler's Dilemma",
      cover: "https://loremflickr.com/300/300/time",
      description: "A science fiction adventure through time...",
      status: "completed",
      pen_name: "Author Ten",
      gender_target: "Female",
      total_chapters: 32,
      country_code: "ZA",
      created_at: "2021-12-01",
      genres: [],
      is_collaborative: true,
      is_published_to_app: true,
      source_creator_id: 10,
      submission_status: "approved",
      total_words: 90000,
      chapters: [],
      total_comments: 28,
      total_views: 6000,
      total_purchases: 14,
      source_main_genre_id: 1,
    },
  ];

  static INITIAL_EDITOR_JS = {
    time: Date.now(),
    blocks: [
      {
        type: "header",
        data: {
          text: "📄 Dynamic Documentation Writer",
          level: 2,
        },
      },
      {
        type: "paragraph",
        data: {
          text: "Welcome to the <b>Dynamic Documentation Writing</b> feature. Use this space to write, edit, and manage your documentation flexibly and in real-time for your website or application.",
        },
      },
      {
        type: "image",
        data: {
          file: {
            url: "https://storage.fiksiplus.com/official/1748854533690-eac6d74e-3660-4293-ab11-799c259bfdde.png",
          },
          caption: "Illustration for the dynamic documentation interface",
          withBorder: true,
          withBackground: false,
          stretched: false,
        },
      },
      {
        type: "header",
        data: {
          text: "📝 How to Use:",
          level: 3,
        },
      },
      {
        type: "list",
        data: {
          style: "unordered",
          items: [
            "Start typing directly in the sheet to create your documentation.",
            "Use different blocks like headers, lists, and images to structure your content.",
            "Click the <b>“Save”</b> button to store your current progress.",
            "Use the <b>“Create Doc”</b> button to begin a new documentation page.",
          ],
        },
      },
      {
        type: "quote",
        data: {
          text: "Always save your changes frequently to prevent data loss. This system allows real-time editing and live updates.",
          caption: "",
          alignment: "left",
        },
      },
      {
        type: "warning",
        data: {
          title: "Don't forget!",
          message: "Saving is manual. Auto-save is not enabled yet.",
        },
      },
      {
        type: "delimiter",
        data: {},
      },
      {
        type: "code",
        data: {
          code: `function saveDocumentation() {
    console.log("Saving your document...");
    // Save logic here
  }`,
        },
      },
      {
        type: "table",
        data: {
          withHeadings: true,
          content: [
            ["Feature", "Available", "Notes"],
            ["Save Button", "✔️", "Manual save required"],
            ["Image Upload", "✔️", "Remote URLs supported"],
            ["Auto Save", "❌", "Planned for next update"],
          ],
        },
      },
      {
        type: "checklist",
        data: {
          items: [
            {
              text: "Write initial documentation",
              checked: true,
            },
            {
              text: "Add screenshot or images",
              checked: false,
            },
            {
              text: "Save the content",
              checked: false,
            },
          ],
        },
      },
      {
        type: "paragraph",
        data: {
          text: "This editor supports modular content blocks to help you build structured and interactive documents efficiently.",
        },
      },
    ],
    version: "2.29.1",
  };
  static FALLBACK_DOCS = {
    time: Date.now(),
    blocks: [
      {
        type: "header",
        data: {
          text: "📄 Welcome to the Fiksi Plus Documentation",
          level: 2,
        },
      },
      {
        type: "paragraph",
        data: {
          text: "This documentation is part of the <b>Online Content System (OCS)</b> created for <b>Fiksi Plus</b> — a digital platform designed for publishing and monetizing serialized novels. Fiksi Plus empowers writers to share their stories, grow their audience, and earn revenue transparently based on reader engagement.",
        },
      },
      {
        type: "paragraph",
        data: {
          text: "The Online Content System (OCS) serves as the backbone of the Fiksi Plus ecosystem. It allows creators to manage their content, track publishing status, and interact with both readers and platform tools. This documentation provides technical guidance and system overviews for writers, developers, and content managers.",
        },
      },
      {
        type: "paragraph",
        data: {
          text: "Monetization on Fiksi Plus is simple, transparent, and built with authors in mind. Revenue is generated through various reader interactions — including subscriptions, purchases, and engagement metrics — and is distributed fairly based on content performance. This gives authors full visibility and control over their earnings.",
        },
      },
      {
        type: "paragraph",
        data: {
          text: "In addition to publishing features, Fiksi Plus includes tools for content collaboration, real-time writing, document versioning, and editorial workflows. Whether you're drafting a new chapter or managing a library of content, the platform is built to scale with your creative journey.",
        },
      },
      {
        type: "paragraph",
        data: {
          text: "This documentation is continuously evolving and intended to serve as a reliable source for understanding the tools, features, and APIs available within the Fiksi Plus OCS. Please use it as a guide when navigating the platform or integrating your systems with ours.",
        },
      },
      {
        type: "delimiter",
        data: {},
      },
      {
        type: "header",
        data: {
          text: "🚀 Getting Started",
          level: 3,
        },
      },
      {
        type: "paragraph",
        data: {
          text: "To begin, explore the available sections listed on the left sidebar. You can view document categories, individual entries, or create new content using the in-platform editor. If you're new to Fiksi Plus, we recommend starting with the <b>Introduction to OCS</b> and the <b>Publishing Workflow</b> sections.",
        },
      },
      {
        type: "paragraph",
        data: {
          text: "For any issues or suggestions, feel free to contact our support team or join our creator community forum.",
        },
      },
    ],
  };

  static MOCK_SIDEBARE_TREE = [
    {
      documentation_id: 1,
      title: "Getting Started",
      slug: "getting-started",
      parent_documentation_id: null,
      is_published: true,
      display_order: 1,
      children: [
        {
          documentation_id: 2,
          title: "Installation",
          slug: "installation",
          parent_documentation_id: 1,
          is_published: true,
          display_order: 1,
          children: [],
        },
        {
          documentation_id: 3,
          title: "Quick Start",
          slug: "quick-start",
          parent_documentation_id: 1,
          is_published: true,
          display_order: 2,
        },
      ],
    },
    {
      documentation_id: 4,
      title: "Features",
      slug: "features",
      parent_documentation_id: null,
      is_published: false,
      display_order: 2,
      children: [
        {
          documentation_id: 5,
          title: "Authentication",
          slug: "authentication",
          parent_documentation_id: 4,
          is_published: true,
          display_order: 1,
        },
        {
          documentation_id: 6,
          title: "Data Fetching",
          slug: "data-fetching",
          parent_documentation_id: 4,
          is_published: false,
          display_order: 2,
          children: [
            {
              documentation_id: 7,
              title: "Using REST APIs",
              slug: "using-rest-apis",
              parent_documentation_id: 6,
              is_published: true,
              display_order: 1,
            },
          ],
        },
      ],
    },
    {
      documentation_id: 8,
      title: "FAQ",
      slug: "faq",
      parent_documentation_id: null,
      is_published: true,
      display_order: 3,
    },
  ];

  static TABLE_NAMES = {
    NOVEL_SUMMARY: "novel_summaries",
  };
}
export default Constant;
