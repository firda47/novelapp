import {
  getDocumentationSidebarTree,
  getDocumentationTree,
} from "@/src/lib/services/server/doc-service";
import { DocsInternalSidebarClient } from "./DocSidebarItems";
import Constant from "@/src/constants";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ErrorComponent from "../../atoms/ErrorComponent";
import roundus from "@/src/utils/sleep";
import WorkSpaceWidget from "@/src/layout/WorkSpaceWidget";

async function DocsInternalSidebarServer() {
  const session = await getServerSession(authOptions);
  const isUserOrCreator =
    session?.user?.role === "user" || session?.user?.role === "creator";
  if (!session || !session.accessToken || isUserOrCreator) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }
  const response = await getDocumentationTree();
  // console.log("INI NILAI DARI RESPONSE", response);
  if (response.status !== "success") {
    return (
      <DocsInternalSidebarClient documents={[]}>
        <WorkSpaceWidget
          description="Unleash Your Creativity: The Official Platform for Crafting Engaging Fictional Narratives with Ease."
          title="Fiksi Plus Documentation"
        />
      </DocsInternalSidebarClient>
    );
  }

  return (
    <DocsInternalSidebarClient
      documents={response.payload.data || Constant.MOCK_SIDEBARE_TREE}
    >
      <WorkSpaceWidget
        description="Unleash Your Creativity: The Official Platform for Crafting Engaging Fictional Narratives with Ease."
        title="Fiksi Plus Documentation"
      />
    </DocsInternalSidebarClient>
  );
}

export default DocsInternalSidebarServer;
