import TaskItem from "./TaskItem/TaskItem";

import type { Task } from "../../types/task";

import css from "./TaskList.module.css";

interface TaskListProps {
  tasks: Task[];
}

function TaskList({ tasks }: TaskListProps) {
  return (
    <ul className={css.list}>
      {tasks
        .toSorted((a, b) => {
          if (a.completed === b.completed) return 0;
          return a.completed ? 1 : -1;
        })
        .map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
    </ul>
  );
}

export default TaskList;
