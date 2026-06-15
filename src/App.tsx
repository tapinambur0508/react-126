import { useState } from "react";

import axios from "axios";

// import OrderForm from "./components/OrderForm/OrderForm";
import SearchForm from "./components/SearchForm/SearchForm";
import ArticleList from "./components/ArticleList/ArticleList";

import type { Article } from "./types/article";

function App() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isArticlesLoading, setIsArticlesLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  const handleSearch = async (topic: string) => {
    try {
      setArticles([]);
      setIsArticlesLoading(true);
      setIsError(false);
      const { data } = await axios.get<{ hits: Article[] }>(
        "http://hn.algolia.com/api/v1/search",
        {
          params: {
            query: topic,
          },
        },
      );

      setArticles(data.hits);
    } catch (error) {
      console.error(error);
      setIsError(true);
    } finally {
      setIsArticlesLoading(false);
    }
  };

  return (
    <>
      <h1>Form</h1>

      {/* <OrderForm />
      <OrderForm />
      <OrderForm /> */}

      <SearchForm onSearch={handleSearch} />
      {isArticlesLoading && <p>Loading...</p>}
      {isError && <p>Error happened during request. Please try again later</p>}
      {articles.length > 0 && <ArticleList articles={articles} />}
    </>
  );
}

export default App;
