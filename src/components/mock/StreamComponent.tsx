import roundus from "@/src/utils/sleep";

export default async function MockStreamComponent({ novelId, chapterId }: any) {
  const mockFetching = await roundus();

  return (
    <div>
      <p>PREVIEW</p>
    </div>
  );
}
