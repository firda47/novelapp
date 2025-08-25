import React, { useMemo } from "react";
import Alert from "../ui/alert/Alert";
import { NovelDetailResponse } from "@/src/lib/dtos/novel-dto";

interface NovelAlertProps {
  novel: NovelDetailResponse;
  role: "admin" | "user" | "official" | "creator";
}

const NovelAlert: React.FC<NovelAlertProps> = ({ novel, role }) => {
  const alertMessage: {
    variant: "success" | "warning" | "error" | "info";
    title: string;
    message: string;
  } | null = useMemo(() => {
    const isAdmin = role === "admin";

    if (novel.submission_status === "in_review") {
      return {
        title: "Undergoing Review",
        message: isAdmin
          ? `The novel titled '${novel.title}' is ready for review. Please evaluate it fairly and professionally based on our platform's guidelines.`
          : `The novel titled '${novel.title}' is currently under review by our team. You will be notified once a decision has been made.`,
        variant: "info",
      };
    } else if (novel.submission_status) {
      let message = "";
      let variant: "success" | "warning" | "error" | "info" = "success";

      switch (novel.submission_status) {
        case "none":
          message = isAdmin
            ? `The novel titled '${novel.title}' has been submitted and is pending further action.`
            : `Your novel titled '${novel.title}' meets all submission requirements and is awaiting review.`;
          variant = "success";
          break;

        case "approved":
          message = isAdmin
            ? `You have approved the novel titled '${novel.title}'. It is now live on the platform.`
            : `Congratulations! Your novel titled '${novel.title}' has been approved and is now available on the platform.`;
          variant = "success";
          break;

        case "rejected":
          message = isAdmin
            ? `You have rejected the novel titled '${novel.title}'. The author has been notified with your feedback.`
            : `Unfortunately, your novel titled '${novel.title}' has been rejected. Please review the feedback provided and consider revising your submission.`;
          variant = "error";
          break;

        case "pending_revision":
          message = isAdmin
            ? `The novel titled '${novel.title}' has been marked for revision. Awaiting updated submission from the author.`
            : `Your novel titled '${novel.title}' requires revisions. Please address the feedback and resubmit for review.`;
          variant = "warning";
          break;

        default:
          message = isAdmin
            ? `The submission status of the novel titled '${novel.title}' is unrecognized. Please check the system for any errors.`
            : `The status of your novel titled '${novel.title}' is currently unknown. Please contact support if this persists.`;
          variant = "error";
      }

      return {
        title: "Submission Status",
        message,
        variant,
      };
    }

    return null;
  }, [novel, role]);

  return (
    <>
      {alertMessage && (
        <Alert
          title={alertMessage.title}
          variant={alertMessage.variant}
          message={alertMessage.message}
        />
      )}
    </>
  );
};

export default NovelAlert;
