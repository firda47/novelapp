// "use client";
// import { timeAgo } from "@/src/utils/timeAgo";
// import { memo, useEffect, useState } from "react";

// const RelativeTimes = memo(({ date }: { date: Date }) => {
//   const [relativeTimes, setRelativeTimes] = useState<string>("");

//   useEffect(() => {
//     const now = new Date();
//     const timeDifference = now.getTime() - date.getTime();
//     const fiveMinutes = 5 * 60 * 1000;

//     if (timeDifference < fiveMinutes) {
//       const updateTimes = () => {
//         setRelativeTimes(timeAgo(date));
//       };
//       updateTimes();
//       const interval = setInterval(updateTimes, 3000);
//       return () => clearInterval(interval);
//     } else {
//       setRelativeTimes(timeAgo(date));
//     }
//   }, [date]);

//   return <span>{relativeTimes}</span>;
// });

// export default RelativeTimes;
