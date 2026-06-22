import { useState } from "react";

import { Button, Pagination, Result, Spin } from "antd";

import SearchForm from "./components/SearchForm/SearchForm";
import ArticleList from "./components/ArticleList/ArticleList";

import { useArticles } from "./queries/articles";

function App() {
  const [topic, setTopic] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const { data, isLoading, isSuccess, isError, isFetching, refetch } = useArticles(topic, page, pageSize);

  const handleSearch = async (topic: string) => {
    setTopic(topic);
  };

  const handlePaginationChange = (page: number, pageSize: number) => {
    console.log(page, pageSize);
    setPage(page);
    setPageSize(pageSize)
  }

  if (isError) {
    return <Result status="error" title="Failed to fetch articles" subTitle="Error happened during request. Please try again." extra={[
      <Button type="primary" onClick={() => refetch()}>
        Try again
      </Button>,
    ]} />
  }

  return (
    <>
      <h1>React Query</h1>

      <SearchForm onSearch={handleSearch} />
      {isLoading && <Spin />}
      {isSuccess && data.hits.length > 0 && (
        <Spin spinning={isFetching}>
          <ArticleList articles={data.hits} />
          <Pagination current={page} pageSize={pageSize} total={data.nbHits} onChange={handlePaginationChange} />
        </Spin>
      )}
    </>
  );
}

export default App;
