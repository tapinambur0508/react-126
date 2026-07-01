import { useState } from "react";

import { useDebouncedCallback } from "use-debounce";

import Modal from "./components/Modal/Modal";
import TaskList from "./components/TaskList/TaskList";
import TaskForm from "./components/TaskForm/TaskForm";
import SearchBox from "./components/SearchBox/SearchBox";

import css from "./App.module.css";

import { useTasks } from "./queries/tasks";

import { useModalControl } from "./hooks/useModalControl";

function App() {
  const [search, setSearch] = useState(undefined);

  const { isModalOpen, openModal, closeModal } = useModalControl();

  const { data, isLoading } = useTasks(search);

  const handleSearch = useDebouncedCallback((search: string) => {
    setSearch(search);
  }, 1000);

  return (
    <div className={css.container}>
      <header className={css.header}>
        <SearchBox onSearch={handleSearch} />
        <button className={css.createButton} onClick={openModal}>
          Create task
        </button>
      </header>
      {isLoading && <strong className={css.loading}>Loading tasks...</strong>}
      {data && !isLoading && <TaskList tasks={data} />}
      {isModalOpen && (
        <Modal onClose={closeModal}>
          <TaskForm onSuccess={closeModal} />
        </Modal>
      )}
    </div>
  );
}

export default App;
