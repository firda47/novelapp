const encodeTitle = (title: string) => {
  return Buffer.from(title).toString("base64");
};

const decodeTitle = (encoded: string) => {
  return Buffer.from(encoded, "base64").toString("utf-8");
};

export { encodeTitle, decodeTitle };
