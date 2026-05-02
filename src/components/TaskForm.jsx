import { useState } from "react";

function TaskForm({ addTask }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    addTask(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-5">
      
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter your task..."
        className="flex-1 border px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-800"
      />

      <button className="bg-blue-500 text-white px-5 py-2 rounded-xl hover:bg-blue-600 transition">
        Add
      </button>

    </form>
  );
}

export default TaskForm;