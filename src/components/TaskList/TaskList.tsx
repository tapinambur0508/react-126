import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { Task } from "../../types/task";
import css from "./TaskList.module.css";

import { deleteTask, updateTask } from "../../services/taskService";

interface TaskListProps {
  tasks: Task[];
}

function TaskList({ tasks }: TaskListProps) {
  const queryClient = useQueryClient();

  const deleteTaskM = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const updateTaskM = useMutation({
    mutationFn: updateTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onError: (error) => {
      console.error(error);
    },
  });

  return (
    <ul className={css.list}>
      {tasks.map((task) => (
        <li key={task.id} className={css.item}>
          <input
            type="checkbox"
            defaultChecked={task.completed}
            onChange={(event) => {
              const completed = event.target.checked;
              updateTaskM.mutate({ id: task.id, payload: { completed } });
            }}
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
            onClick={() => deleteTaskM.mutate(task.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
