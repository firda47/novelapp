"use client";
import dynamic from "next/dynamic";
import { options } from "../../editor";

const Editor = dynamic<{
  children?: any;
  data: any;
  options: any;
}>(
  () =>
    import("@/src/components/editor/editor").then(
      (mod) => mod.EditorContainerReadOnly
    ),
  {
    ssr: false,
  }
);

export default function EditorReadOnly(data: any) {
  // console.log("DATA YANG DIDAPAT", data);
  return <Editor data={data.data} options={options} />;
}
