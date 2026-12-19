export interface FetchMediaOptions {
  type?: string;
  genres?: string[];
}

export interface MediaItem {
  id: number;
  title: string;
  imgUrl: string;
  publishedDate: string;
  mediaType: string;
  duration: number | null;
  seasons: number | null;
  genres: string;
  genreIds: string;
}

export type SeparatorChar = "," | "&";
