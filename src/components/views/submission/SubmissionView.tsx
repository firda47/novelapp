import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import ErrorComponent from "../../atoms/ErrorComponent";
import { NovelSubmissionCard } from "./SubmissionCard";
import { newNovelRepository } from "@/src/lib/repository/novel-repository";
import { cookies } from "next/headers";
import { PlaceHolderEmpytList } from "../../place-holder/EmptyNovels";
import SubmissionClientView from "./SubmissionClientView";

export default async function SubmissionView({
  params,
}: {
  params: Promise<{
    submission_status: "in_revision" | "approved" | "rejected" | "none";
  }>;
}) {
  const [resolvedParams, session] = await Promise.all([
    params,
    getServerSession(authOptions),
  ]);

  if (
    !session?.accessToken ||
    session?.error === "Session expired, please log in again"
  )
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;

  const repo = newNovelRepository();

  const resp = await repo.getNovels(
    cookies(),
    {
      fields: [
        "novel_id",
        "title",
        "created_at",
        "total_words",
        "total_chapters",
        "submission_status",
        "pen_name",
        "cover",
        "genres",
        "updated_at",
      ],
      filters: [
        {
          field: "submission_status",
          op: "equal",
          value: resolvedParams.submission_status,
        },
      ],
      sort_by: "updated_at",
      page: 1,
      limit: 100,
      scope:
        session.user.role !== "user" && session.user.role !== "creator"
          ? "public"
          : "is_self",
      without_pagination: true,
    },
    session,
    "default",
    [`novels-${session.user.id}`]
  );

  if (resp.status_code !== 200 && !resp.payload.data)
    return (
      <ErrorComponent
        error={resp.payload.errors?.[0]?.message || resp.message}
        title="Failed to fetch novels"
      />
    );
  const isNotEmpty = resp.payload.data && resp.payload.data.length > 0;
  let emptyState = {
    title: "No Novels Found",
    description: "We couldn’t find any novels in this category.",
  };

  if (!isNotEmpty) {
    switch (resolvedParams.submission_status) {
      case "in_revision":
        emptyState = {
          title: "No Novels in Revision",
          description: "You don’t have any novels currently being revised.",
        };
        break;

      case "approved":
        emptyState = {
          title: "No Approved Novels",
          description: "None of your submitted novels have been approved yet.",
        };
        break;

      case "rejected":
        emptyState = {
          title: "No Rejected Novels",
          description: "Great! None of your novels have been rejected.",
        };
        break;

      case "none":
        emptyState = {
          title: "No Submitted Novels",
          description: "You haven’t submitted any novels yet.",
        };
        break;

      default:
        emptyState = {
          title: "No Novels Found",
          description:
            "We couldn’t determine the submission status for your novels.",
        };
    }
  }

  return (
    <SubmissionClientView
      emptyState={emptyState}
      userID={Number(session.user.user_id)}
      initialNovels={(resp.payload.data || []).sort((a, b) => {
        const dateA = a?.updated_at ? new Date(a.updated_at).getTime() : 0;
        const dateB = b?.updated_at ? new Date(b.updated_at).getTime() : 0;
        return dateB - dateA; // descending: yang terbaru dulu
      })}
    />
  );
  // return isNotEmpty ? (
  //   resp.payload.data?.map((novel) => (
  //     <NovelSubmissionCard
  //       key={novel.novel_id}
  //       novel={novel}
  //       userID={Number(session.user.user_id)}
  //     />
  //   ))
  // ) : (
  //   <PlaceHolderEmpytList
  //     title={emptyState.title}
  //     description={emptyState.description}
  //   />
  // );
}
