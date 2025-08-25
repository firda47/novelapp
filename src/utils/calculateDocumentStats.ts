const calculateDocumentStats = (data: any) => {
  if (!data || !data.blocks) {
    return { word_count: 0, paragraph_count: 0 };
  }

  let word_count = 0;
  let paragraph_count = 0;

  data.blocks.forEach((block: any) => {
    if (block.type === "paragraph" && block.data.text) {
      paragraph_count += 1;
      // Hitung kata dengan memisahkan teks berdasarkan spasi
      const words = block.data.text.trim().split(/\s+/).filter(Boolean);
      word_count += words.length;
    }
    // TODO: Hide Header

    // else if (block.type === "header" && block.data.text) {
    //   // Hitung kata di header
    //   const words = block.data.text.trim().split(/\s+/).filter(Boolean);
    //   word_count += words.length;
    // }
  });

  return { word_count, paragraph_count };
};
export { calculateDocumentStats };
