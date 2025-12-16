export const capitalize = (text: string): string => {
  return text.toLowerCase().replace(/^\w/, (c) => c.toUpperCase());
};
