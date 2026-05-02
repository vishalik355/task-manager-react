import { useState } from "react";
import { motion } from "framer-motion";

function TaskItem({ task, deleteTask, updateTask, toggleComplete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleUpdate = () => {
    if (!editText.trim()) return;
    updateTask(task.id, editText);
    setIsEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}  
      transition={{ duration: 0.3 }}
      layout
      className="flex items-center justify-between bg-white dark:bg-gray-800 border p-3 rounded-xl shadow-sm hover:shadow-md transition"
    >
      
      <div className="flex items-center gap-2 flex-1">
        
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
          className="cursor-pointer"
        />

        {isEditing ? (
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="border px-2 py-1 rounded w-full dark:bg-gray-700"
          />
        ) : (
          <p
            className={`transition ${
              task.completed ? "line-through text-gray-400" : ""
            }`}
          >
            {task.text}
          </p>
        )}
      </div>

      <div className="flex gap-2 ml-2">
        
        {isEditing ? (
          <button
            onClick={handleUpdate}
            className="text-green-500 hover:scale-110 transition"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-500 hover:scale-110 transition"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => deleteTask(task.id)}
          className="text-red-500 hover:scale-110 transition"
        >
          Delete
        </button>

      </div>
    </motion.div>
  );
}

export default TaskItem;