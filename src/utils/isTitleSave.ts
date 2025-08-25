export const isTitleSave = (input: string) => {
  const maxLengthValid = input.length <= 25;
  const forbiddenChars = /[+*&]/.test(input);
  const allowedPattern = /^[\p{L}\p{N}\s.,!?'"()-]*$/u;
  const allowedCharsValid = allowedPattern.test(input);

  return maxLengthValid && !forbiddenChars && allowedCharsValid;
};
