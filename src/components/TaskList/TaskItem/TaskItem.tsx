import { useDeleteTask, useUpdateTask } from "../../../queries/tasks";

import type { Task } from "../../../types/task";

import css from "./TaskItem.module.css";

interface TaskItemProps {
  task: Task;
}

function TaskItem({ task }: TaskItemProps) {
  const updateTaskM = useUpdateTask();
  const deleteTaskM = useDeleteTask();

  const handleComplete = (event: React.ChangeEvent<HTMLInputElement>) => {
    const completed = event.target.checked;
    updateTaskM.mutate({ id: task.id, payload: { completed } });
  };

  const handleDelete = () => {
    deleteTaskM.mutate(task.id);
  };

  return (
    <li className={css.item}>
      <input
        type="checkbox"
        checked={task.completed}
        disabled={updateTaskM.isPending}
        onChange={handleComplete}
      />
      <span
        className={css.text}
        style={{
          textDecorationLine: task.completed ? "line-through" : "none",
        }}
      >
        {task.text}
      </span>
      <button
        type="button"
        className={css.button}
        disabled={deleteTaskM.isPending}
        onClick={handleDelete}
      >
        Delete
      </button>
    </li>
  );
}

export default TaskItem;
