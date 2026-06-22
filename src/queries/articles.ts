import {useQuery, keepPreviousData} from "@tanstack/react-query"

import {fetchArticles} from "../services/article";

export function useArticles(topic: string, page: number, pageSize: number) {
  return useQuery({
    queryKey: ["articles", topic, page, pageSize],
    queryFn: () => fetchArticles(topic, page, pageSize),
    enabled: topic !== null,
    placeholderData: keepPreviousData
  });
}