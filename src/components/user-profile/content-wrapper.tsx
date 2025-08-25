// "use client";
// import { useSession } from "next-auth/react";
// import ProfileSkeleton from "../skeleton/UserProfileSkeleton";
// import UserMetaCard from "./UserMetaCard";

// export default function UserProfileContentWrapper() {
//   const { data, status } = useSession();
//   if (status === "loading" && data === null) {
//     return <ProfileSkeleton />;
//   }

//   return (
//     <div className="space-y-6">
//       <UserMetaCard />
//       {/* <UserInfoCard />
//             <UserAddressCard /> */}
//     </div>
//   );
// }
