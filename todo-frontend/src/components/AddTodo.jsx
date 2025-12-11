import { useState } from "react";

function AddTodo({ onNewItem }) {
  const [todoName, setTodoName] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!todoName.trim()) {
      alert("Enter a task name");
      return;
    }
    setLoading(true);
    try {
      await onNewItem(todoName.trim(), dueDate || "");
      setTodoName("");
      setDueDate("");
    } catch (err) {
      console.error(err);
      alert("Failed to add task.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-6">
      <div className="flex flex-col sm:flex-row gap-3 items-center">
        <input
          className="flex-1 px-4 py-3 rounded-xl bg-white/90 placeholder-gray-500 text-gray-900 font-medium"
          type="text"
          value={todoName}
          onChange={(e) => setTodoName(e.target.value)}
          placeholder="Enter task..."
        />
        <input
          className="w-44 px-4 py-3 rounded-xl bg-white/90 text-gray-900"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <button
          onClick={submit}
          disabled={loading}
          className={`px-6 py-3 rounded-xl font-bold text-white ${
            loading
              ? "bg-gray-400"
              : "bg-gradient-to-r from-green-400 to-blue-500 hover:scale-105"
          } transition`}
        >
          {loading ? "Adding..." : "Add"}
        </button>
      </div>
    </div>
  );
}

export default AddTodo;
