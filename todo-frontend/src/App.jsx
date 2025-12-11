import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import WelcomeMessage from "./components/WelcomeMessage";
import "./App.css";
import { useState, useEffect } from "react";
import {
  addItemToServer,
  deleteItemFromServer,
  getItemsFromServer,
  toggleCompleteOnServer,
} from "./Services/ItemService";

function App() {
  const [todoItems, setTodoItems] = useState([]);

  // load all tasks
  const loadTodos = () => {
    getItemsFromServer()
      .then((items) => setTodoItems(items))
      .catch(() => console.error("Failed to fetch tasks"));
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // Add a new task
  const handleNewItem = async (itemName, itemDueDate) => {
    if (!itemName.trim()) return alert("Please enter a task name");

    const tempId = `temp-${Date.now()}`;
    const tempItem = {
      id: tempId,
      task: itemName,
      date: itemDueDate,
      completed: false,
      _pending: true,
    };

    setTodoItems((prev) => [...prev, tempItem]);

    try {
      const saved = await addItemToServer(itemName, itemDueDate);
      setTodoItems((prev) => prev.map((it) => (it.id === tempId ? saved : it)));
    } catch (err) {
      alert("Failed to save task");
      setTodoItems((prev) =>
        prev.map((it) =>
          it.id === tempId ? { ...it, _pending: false, _error: true } : it
        )
      );
    }
  };

  // Delete
  const handleDeleteItem = async (id) => {
    if (String(id).startsWith("temp-")) {
      setTodoItems((prev) => prev.filter((it) => it.id !== id));
      return;
    }

    try {
      await deleteItemFromServer(id);
      setTodoItems((prev) => prev.filter((it) => it.id !== id));
    } catch {
      alert("Failed to delete task");
    }
  };

  // Complete / Toggle
  const handleCompleteClick = async (id) => {
    try {
      const updated = await toggleCompleteOnServer(id);
      setTodoItems((prev) => prev.map((it) => (it.id === id ? updated : it)));
    } catch (err) {
      alert("Failed to update task");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-violet-800 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <AppName />

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">
          <AddTodo onNewItem={handleNewItem} />

          <div className="mt-6">
            {todoItems.length === 0 ? (
              <WelcomeMessage />
            ) : (
              <TodoItems
                todoItems={todoItems}
                onDeleteClick={handleDeleteItem}
                onCompleteClick={handleCompleteClick}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
