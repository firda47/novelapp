import EmptyComponent from "../components/views/projects/EmptyComponent";
import WorkspaceTabs from "../components/workspace/WorkspaceTabs";

export default async function ChapterLayout({
  // novelId,
  // chapterId,
  children,
  params,
}: {
  params: Promise<{ novelId: string; chapterId: string }>;
  // novelId: string;
  // chapterId: string;
  children: React.ReactNode;
}) {
  const { novelId, chapterId } = await params;
  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4">
        <WorkspaceTabs novelId={novelId} chapterId={chapterId} />
      </header>
      <main className="flex-1 p-4">{children}</main>
    </div>
  );
}
