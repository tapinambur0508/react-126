import axios from "axios";

import type { Article } from "../types/article";

export async function fetchArticles(
  topic: string,
  page: number,
  pageSize: number,
): Promise<{ hits: Article[]; nbPages: number; nbHits: number }> {
  const { data } = await axios.get<{
    hits: Article[];
    nbPages: number;
    nbHits: number;
  }>("http://hn.algolia.com/api/v1/search", {
    params: {
      query: topic,
      page: page - 1,
      hitsPerPage: pageSize
    },
  });

  return data;
}
