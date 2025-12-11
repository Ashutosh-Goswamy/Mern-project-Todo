const WelcomeMessage = () => {
  return (
    <div className="text-center py-12">
      <div className="text-7xl mb-4 animate-bounce">🎉</div>
      <h2 className="text-4xl font-extrabold gradient-text mb-2">
        Nice — you're all caught up!
      </h2>
      <p className="text-lg text-gray-200 mb-6">
        No tasks right now. Add a new task to get started.
      </p>
      <div className="flex justify-center gap-4">
        <div className="p-4 rounded-xl bg-white/10 blur-sm transform hover:scale-110 transition">
          🏆
        </div>
        <div className="p-4 rounded-xl bg-white/10 blur-sm transform hover:scale-110 transition">
          ⭐
        </div>
        <div className="p-4 rounded-xl bg-white/10 blur-sm transform hover:scale-110 transition">
          🎊
        </div>
      </div>
    </div>
  );
};

export default WelcomeMessage;
