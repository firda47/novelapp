import Constant from "@/src/constants";
import { Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  {
    title: "Features",
    href: "/features",
    description: "Explore our writing tools",
  },
  {
    title: "Publishing",
    href: "/publishing",
    description: "Get your work to readers",
  },
  {
    title: "Community",
    href: "/community",
    description: "Connect with other authors",
  },
  {
    title: "Pricing",
    href: "/pricing",
    description: "Plans for every writer",
  },
  {
    title: "Support",
    href: "/support",
    description: "Help center & resources",
  },
  {
    title: "About Us",
    href: "/about",
    description: "Our story and mission",
  },
];

const socialLinks = [
  {
    name: "Twitter",
    href: "#",
    icon: (
      <svg
        className="size-5"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <path
          fill="currentColor"
          d="M10.488 14.651L15.25 21h7l-7.858-10.478L20.93 3h-2.65l-5.117 5.886L8.75 3h-7l7.51 10.015L2.32 21h2.65zM16.25 19L5.75 5h2l10.5 14z"
        />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "#",
    icon: (
      <svg
        className="size-5"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <path
          fill="currentColor"
          d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95"
        />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg
        className="size-5"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <path
          fill="currentColor"
          d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3"
        />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "#",
    icon: (
      <svg
        className="size-5"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <path
          fill="currentColor"
          d="M10 15l5.19-3L10 9zm11.56-7.83c.13.47.22 1.1.28 1.9c.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83c-.25.9-.83 1.48-1.73 1.73c-.47.13-1.33.22-2.65.28c-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44c-.9-.25-1.48-.83-1.73-1.73c-.13-.47-.22-1.1-.28-1.9c-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83c.25-.9.83-1.48 1.73-1.73c.47-.13 1.33-.22 2.65-.28c1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44c.9.25 1.48.83 1.73 1.73"
        />
      </svg>
    ),
  },
  {
    name: "Goodreads",
    href: "#",
    icon: (
      <svg
        className="size-5"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <path
          fill="currentColor"
          d="M11.43 17.638a6.23 6.23 0 0 1-4.114-1.6l.436-.728a5.593 5.593 0 0 0 3.678 1.438c1.322 0 2.558-.37 3.562-1.027c1.005-.656 1.642-1.547 1.642-2.583c0-.82-.312-1.49-.885-1.985c-.574-.494-1.347-.784-2.23-.882l-1.7-.187c-.67-.074-1.15-.23-1.495-.458c-.345-.23-.543-.52-.543-.885c0-.403.27-.748.723-.955c.453-.206 1.002-.27 1.588-.206c.62.073 1.227.257 1.75.55l.543-1.015a5.91 5.91 0 0 0-2.13-.55V7.21h-.906v1.053c-1.2.11-2.22.477-2.916 1.053c-.697.576-1.086 1.347-1.086 2.256c0 .838.33 1.567.94 2.11c.61.543 1.42.862 2.33.955l1.68.187c.82.092 1.42.276 1.817.523c.396.248.62.576.62.992c0 .514-.35.914-.94 1.144c-.59.23-1.37.276-2.24.138m8.24-1.053V7.21h-2.95v9.375h2.95m.27-10.8c0-.477-.33-.843-.906-.843c-.576 0-.906.366-.906.843c0 .477.33.843.906.843c.576 0 .906-.366.906-.843M3.21 7.21v9.375h1.016v-3.7h3.18v3.7h1.016V7.21H7.406v3.563H4.226V7.21H3.21z"
        />
      </svg>
    ),
  },
];

export default function FooterSection() {
  return (
    <footer className="bg-gray-50 py-12 md:py-16 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          <Link href="/" aria-label="Home" className="mb-8">
            <Image
              src={Constant.smallLogo}
              width={40}
              height={40}
              alt="Logo"
              className="h-10 w-auto text-gray-900 dark:text-white"
            />
          </Link>

          <div className="mb-10 grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-6">
            {footerLinks.map((link, index) => (
              <div key={index} className="text-center sm:text-left">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                  {link.title}
                </h3>
                <Link
                  href={link.href}
                  className="text-sm text-gray-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors duration-200 block"
                >
                  {link.description}
                </Link>
              </div>
            ))}
          </div>

          <div className="mb-8 flex justify-center space-x-6">
            {socialLinks.map((social) => (
              <Link
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="text-gray-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors duration-200"
              >
                {social.icon}
              </Link>
            ))}
          </div>

          <div className="text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              &copy; {new Date().getFullYear()} StoryCraft Platform. All rights
              reserved.
            </p>
            <div className="mt-2 flex justify-center space-x-6 text-xs">
              <Link
                href="/privacy"
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              >
                Terms of Service
              </Link>
              <Link
                href="/cookies"
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
