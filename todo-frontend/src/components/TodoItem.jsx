import { useState } from "react";

function TodoItem({ item, onDeleteClick, onCompleteClick }) {
  const { _id, task, date, completed, _pending, _error } = item;

  const [hover, setHover] = useState(false);

  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`flex flex-col sm:flex-row items-start sm:items-center justify-between 
        gap-4 p-4 rounded-2xl transition transform
        ${hover ? "shadow-2xl scale-102" : "shadow-lg"}
        bg-gradient-to-br from-white/5 to-white/3 border border-white/10
      `}
    >
      {/* LEFT SIDE */}
      <div className="flex-1">
        <h4 className="text-xl font-semibold text-white flex items-center gap-3">
          <span className="text-2xl opacity-90">●</span>

          <span className={completed ? "line-through text-gray-400" : ""}>
            {task}
          </span>
        </h4>

        <p className="text-sm text-gray-200 mt-1">
          {date ? new Date(date).toDateString() : "No due date"}
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-3">
        {/* Complete Button */}
        <button
          onClick={() => onCompleteClick(_id)}
          className={`px-3 py-2 rounded-lg font-bold transition 
            ${
              completed
                ? "bg-gray-600 text-white"
                : "bg-green-500 hover:bg-green-600 text-white"
            }
          `}
        >
          {completed ? "Completed" : "Mark Done"}
        </button>

        {/* Delete Button */}
        {_pending ? (
          <div className="px-4 py-2 bg-yellow-300 text-black rounded-lg font-semibold">
            Saving...
          </div>
        ) : (
          <button
            onClick={() => onDeleteClick(_id)}
            className="px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-bold transition"
            aria-label={`Delete ${task}`}
          >
            Delete
          </button>
        )}
      </div>
    </article>
  );
}

export default TodoItem;
