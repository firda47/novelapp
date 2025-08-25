// import { Novel } from "@/src/types/novel";
// import TableProject from "./TableProjects";
// import { EmptyState } from "../reviewed/EmptyComponent";
// import { getColumns, DataTable, Payment } from "../../ui/table/data-table";

// const MOCK_DATA_TABLE: Payment[] = [
//   {
//     id: "728ed52f",
//     amount: 100,
//     status: "pending",
//     email: "m@example.com",
//   },
//   {
//     id: "s",
//     amount: 100,
//     status: "pending",
//     email: "m@example.com",
//   },
//   {
//     id: "31",
//     amount: 100,
//     status: "pending",
//     email: "m@example.com",
//   },
//   {
//     id: "ds",
//     amount: 100,
//     status: "pending",
//     email: "m@example.com",
//   },
//   // ...
// ];
// export default async function ProjectView({
//   novelsPromise,
//   userId,
//   view,
// }: {
//   novelsPromise: Novel[];
//   userId: string;
//   view: "my-project" | "archive-project" | "teams-project";
// }) {
//   return novelsPromise.length > 0 ? (
//     <DataTable data={novelsPromise} userId={userId} view={view} />
//   ) : (
//     <div className="flex-1 items-center justify-center">
//       <EmptyState
//         title="You don't have any projects yet."
//         description="Let's created one!"
//       />
//     </div>
//   );

//   // return (
//   //   <DataTable
//   //     columns={columns}
//   //     data={novelsPromise}
//   //     userId={userId}
//   //     view={view}
//   //   />
//   // );
// }
