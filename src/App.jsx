import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  // save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // dark mode
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  const addTask = (text) => {
    setTasks([...tasks, { id: Date.now(), text, completed: false }]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const updateTask = (id, newText) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: newText } : task
      )
    );
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // 🔥 search + filter combined
  const filteredTasks = tasks
    .filter((task) =>
      task.text.toLowerCase().includes(search.toLowerCase())
    )
    .filter((task) => {
      if (filter === "completed") return task.completed;
      if (filter === "pending") return !task.completed;
      return true;
    });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition">

      <div className="w-full max-w-xl bg-white dark:bg-gray-900 text-gray-800 dark:text-white shadow-2xl rounded-2xl p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-3">
          <h1 className="text-2xl font-bold">Task Manager Dashbaord ✨</h1>

          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-lg"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Count */}
        <p className="text-sm mb-3">
          Total: {tasks.length} | Completed: {tasks.filter(t => t.completed).length}
        </p>

        {/* Search */}
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full mb-3 px-3 py-2 rounded-xl border dark:bg-gray-800"
        />

        {/* Filter buttons */}
        <div className="flex gap-2 mb-4">
          <button onClick={() => setFilter("all")} className="px-3 py-1 bg-gray-200 rounded">All</button>
          <button onClick={() => setFilter("completed")} className="px-3 py-1 bg-green-200 rounded">Completed</button>
          <button onClick={() => setFilter("pending")} className="px-3 py-1 bg-yellow-200 rounded">Pending</button>
        </div>

        <TaskForm addTask={addTask} />

        <TaskList
          tasks={filteredTasks}
          deleteTask={deleteTask}
          updateTask={updateTask}
          toggleComplete={toggleComplete}
        />

      </div>
    </div>
  );
}

export default App;