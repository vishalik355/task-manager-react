import TaskItem from "./TaskItem";
import { AnimatePresence } from "framer-motion";

function TaskList({ tasks, deleteTask, updateTask, toggleComplete }) {
  return (
    <div className="space-y-3">
      {tasks.length === 0 ? (
        <p className="text-center text-gray-400">
          No tasks found
        </p>
      ) : (
        <AnimatePresence>
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              deleteTask={deleteTask}
              updateTask={updateTask}
              toggleComplete={toggleComplete}
            />
          ))}
        </AnimatePresence>
      )}
    </div>
  );
}

export default TaskList;