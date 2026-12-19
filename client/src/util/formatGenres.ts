import type { SeparatorChar } from "../types/media";

const separators = {
  ",": ", ",
  "&": " & ",
};

export function formatGenres(
  genres: string,
  separatorChar: SeparatorChar = ",",
) {
  const [first, second] = genres.split(",");
  const separator = separators[separatorChar];

  return second ? `${first}${separator}${second.toLowerCase()}` : first;
}
