// import Constant from "@/src/constants";
// import Image from "next/image";
// import { useEffect, useState } from "react";

// export default function ImageFallback({
//   src,
//   fallbackSrc = Constant.imagePlaceholder,
//   ...rest
// }: {
//   src: string;
//   fallbackSrc?: string;
// }) {
//   const [imgSrc, set_imgSrc] = useState(src);

//   useEffect(() => {
//     set_imgSrc(src);
//   }, [src]);

//   return (
//     <Image
//       {...rest}
//       src={imgSrc || fallbackSrc}
//       onLoadingComplete={(result) => {
//         if (result.naturalWidth === 0) {
//           // Broken image
//           set_imgSrc(fallbackSrc);
//         }
//       }}
//       onError={() => {
//         set_imgSrc(fallbackSrc);
//       }}
//       alt="Image"
//     />
//   );
// }
