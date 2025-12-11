import TodoItem from "./TodoItem";

const TodoItems = ({ todoItems, onDeleteClick, onCompleteClick }) => {
  // sort: pending first, completed at bottom
  const sortedItems = [...todoItems].sort((a, b) => {
    return a.completed === b.completed ? 0 : a.completed ? 1 : -1;
  });

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-3 h-3 rounded-full bg-gradient-to-r from-green-300 to-blue-400" />
        <h3 className="text-2xl font-bold text-white">
          Your Tasks ({sortedItems.length})
        </h3>
      </div>

      <div className="space-y-4">
        {sortedItems.length === 0 ? (
          <p className="text-gray-200">No tasks to show.</p>
        ) : (
          sortedItems.map((item, i) => (
            <div
              key={item.id}
              style={{ animation: `slideIn 0.28s ease-out ${i * 0.06}s both` }}
            >
              <TodoItem
                item={item}
                onDeleteClick={onDeleteClick}
                onCompleteClick={onCompleteClick}
              />
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default TodoItems;
