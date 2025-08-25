import Link from "next/link";
import { ReactNode } from "react";
import BackPrevPage from "../components/atoms/BackPrevPage";

interface AuthFormContainerProps {
  title: string;
  description: string;
  children: ReactNode;
  backLink?: boolean;
  footerText?: string;
  footerLinkText?: string;
  footerLinkHref?: string;
}

export const AuthFormContainer = ({
  title,
  description,
  children,
  backLink = true,
  footerText,
  footerLinkText,
  footerLinkHref,
}: AuthFormContainerProps) => {
  return (
    <div className="flex flex-col flex-1 lg:w-1/2 w-full">
      {backLink && <BackPrevPage />}

      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              {title}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {description}
            </p>
          </div>

          <div>{children}</div>

          {(footerText || footerLinkText) && (
            <div className="mt-5">
              <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
                {footerText}{" "}
                {footerLinkText && footerLinkHref && (
                  <Link
                    href={footerLinkHref}
                    className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
                  >
                    {footerLinkText}
                  </Link>
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
