import { Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/src/context/ThemeContext";
import { SidebarProvider as WorkSpaceSidebar } from "@/src/context/SidebarContext";
import ToasterComponent from "@/src/components/atoms/Toaster";
import { NovelCountProvider } from "@/src/context/NovelCount";
import { ActionProvider } from "@/src/context/ActionContext";
import { IsClickedProvider } from "@/src/context/ClickedContext";
// import SessionWrapper from "@/src/context/SessionContext";
import { RepositoryProvider } from "@/src/context/RepositoryContext";
import { NotificationProvider } from "@/src/context/NotificationContext";
import { LoadingProvider } from "@/src/context/LoadingContext";
import SessionWrapper, { SessionProvider } from "@/src/context/SessionContext";
import { SubmissionHistoryProvider } from "@/src/context/SubmissionContext";
const outfit = Outfit({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.className} dark:bg-gray-900`}>
        <SessionWrapper>
          <SessionProvider>
            <ThemeProvider>
              <WorkSpaceSidebar>
                <IsClickedProvider>
                  <RepositoryProvider initialRepositorys={[]}>
                    <NotificationProvider>
                      <NovelCountProvider initialCount={0}>
                        <LoadingProvider>
                          <ActionProvider>
                            <SubmissionHistoryProvider>
                              {children}
                            </SubmissionHistoryProvider>
                          </ActionProvider>
                        </LoadingProvider>
                      </NovelCountProvider>
                    </NotificationProvider>
                  </RepositoryProvider>
                </IsClickedProvider>
              </WorkSpaceSidebar>
            </ThemeProvider>
          </SessionProvider>
        </SessionWrapper>

        <ToasterComponent />
      </body>
    </html>
  );
}
