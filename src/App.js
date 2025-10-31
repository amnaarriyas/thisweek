import { useState, useEffect } from "react";

function App() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const todayIndex = new Date().getDay(); // Sunday=0, Monday=1...

  const [activeTab, setActiveTab] = useState("today");
  const [showConfirm, setShowConfirm] = useState(false);

  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habits");
    if (!saved) return [];
    try {
      const parsed = JSON.parse(saved);
      return parsed.map((habit) => ({
        ...habit,
        weekly: habit.weekly || Array(7).fill(false),
        activeDays: habit.activeDays || Array(7).fill(true),
      }));
    } catch {
      return [];
    }
  });

  const [newHabit, setNewHabit] = useState("");
  const [selectedDays, setSelectedDays] = useState(Array(7).fill(false));

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const toggleSelectDay = (index) => {
    setSelectedDays((prev) =>
      prev.map((selected, i) => (i === index ? !selected : selected))
    );
  };

  const addHabit = (e) => {
    e.preventDefault();
    if (newHabit.trim() === "") return;
    if (!selectedDays.includes(true)) {
      alert("Select at least one day for this habit!");
      return;
    }
    setHabits((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: newHabit.trim(),
        weekly: Array(7).fill(false),
        activeDays: selectedDays,
      },
    ]);
    setNewHabit("");
    setSelectedDays(Array(7).fill(false));
  };

  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
  };

  const toggleDay = (habitId, dayIndex) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === habitId
          ? {
              ...habit,
              weekly: habit.weekly.map((done, i) =>
                i === dayIndex ? !done : done
              ),
            }
          : habit
      )
    );
  };

  const handleClearAll = () => setShowConfirm(true);
  const confirmClearAll = () => {
    setHabits([]);
    localStorage.removeItem("habits");
    setShowConfirm(false);
  };
  const cancelClear = () => setShowConfirm(false);

  const todayAdjustedIndex = todayIndex === 0 ? 6 : todayIndex - 1;
  const totalTasks = habits.reduce(
    (acc, habit) => acc + habit.activeDays.filter(Boolean).length,
    0
  );
  const completedTasks = habits.reduce(
    (acc, habit) =>
      acc + habit.weekly.filter((done, i) => done && habit.activeDays[i]).length,
    0
  );
  const progress =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const currentDayName = days[todayAdjustedIndex];
  const daysLeft = 6 - todayAdjustedIndex;
  const isWeekComplete = todayAdjustedIndex === 6;

  useEffect(() => {
    if (isWeekComplete) {
      setTimeout(() => {
        alert("🎉 The week is done! Time to plan your next week.");
        setActiveTab("plan");
      }, 500);
    }
  }, [isWeekComplete]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-100 flex flex-col items-center py-10 px-4">
      <div className="bg-white bg-opacity-80 backdrop-blur-md rounded-3xl shadow-lg p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-sky-700 mb-1 text-center tracking-tight">
          This Week
        </h1>
        <p className="text-gray-500 text-center mb-6 text-sm">
          be a good girl and finish your tasks
        </p>

        {/* Tabs */}
        <div className="flex gap-3 mb-6 bg-sky-50 p-2 rounded-2xl shadow-sm justify-center">
          {["plan", "today", "overview"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-sky-600 text-white shadow-md"
                  : "text-sky-700 hover:bg-sky-100"
              }`}
            >
              {tab === "plan"
                ? "Plan Week"
                : tab === "today"
                ? "Today"
                : "Week Overview"}
            </button>
          ))}
        </div>

        {/* Today View */}
        {activeTab === "today" && (
          <div className="space-y-5">
            {habits.filter((h) => h.activeDays[todayAdjustedIndex]).length === 0 ? (
              <p className="text-gray-500 text-center italic">
                No tasks for today. Add habits in "Plan Week".
              </p>
            ) : (
              habits
                .filter((h) => h.activeDays[todayAdjustedIndex])
                .map((habit) => (
                  <div
                    key={habit.id}
                    className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition"
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-sky-700">{habit.name}</h3>
                      <button
                        onClick={() => toggleDay(habit.id, todayAdjustedIndex)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                          habit.weekly[todayAdjustedIndex]
                            ? "bg-green-400 text-white shadow-sm"
                            : "bg-gray-100 text-gray-600 hover:bg-sky-100"
                        }`}
                      >
                        {habit.weekly[todayAdjustedIndex]
                          ? "Done ✅"
                          : "Mark Done"}
                      </button>
                    </div>
                  </div>
                ))
            )}
          </div>
        )}

        {/* Plan Week */}
        {activeTab === "plan" && (
          <div>
            <form onSubmit={addHabit} className="space-y-4 mb-6">
              <input
                type="text"
                placeholder="Add a new habit..."
                value={newHabit}
                onChange={(e) => setNewHabit(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
              <div className="flex justify-between">
                {days.map((day, index) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleSelectDay(index)}
                    className={`text-sm rounded-lg px-3 py-2 font-medium transition-all ${
                      selectedDays[index]
                        ? "bg-sky-500 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-sky-50"
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                className="w-full px-4 py-2 bg-sky-600 text-white rounded-xl hover:bg-sky-700 transition-all shadow-sm"
              >
                Add Habit
              </button>
            </form>

            {habits.length > 0 && (
              <button
                onClick={handleClearAll}
                className="mb-6 text-sm text-red-500 hover:underline"
              >
                Clear All Habits
              </button>
            )}

            <div className="space-y-5">
              {habits.map((habit) => (
                <div
                  key={habit.id}
                  className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition"
                >
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-semibold text-sky-700">{habit.name}</h3>
                    <button
                      onClick={() => deleteHabit(habit.id)}
                      className="text-sm text-red-500 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                  <div className="flex justify-between">
                    {days.map((day, index) => (
                      <div
                        key={day}
                        className={`text-sm rounded-lg px-3 py-2 font-medium ${
                          habit.activeDays[index]
                            ? "bg-sky-500 text-white"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {day}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Week Overview */}
        {activeTab === "overview" && (
          <div className="text-center mt-6">
            <h2 className="text-2xl font-semibold text-sky-700 mb-4">
              Weekly Overview
            </h2>
            <div className="bg-white p-6 rounded-2xl shadow-sm mb-6">
              <p className="text-gray-700 text-lg mb-2">
                Your progress this week:
              </p>
              <p className="text-4xl font-bold text-green-500">{progress}%</p>
              <p className="text-gray-600 mt-2">
                {isWeekComplete
                  ? "🎉 Week complete! Plan next week."
                  : `${daysLeft} day${daysLeft > 1 ? "s" : ""} left in this week`}
              </p>
            </div>
          </div>
        )}

        {/* Custom Confirm Modal */}
        {showConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="bg-white p-6 rounded-2xl shadow-md w-80 text-center">
              <p className="text-gray-700 mb-4">Clear all habits?</p>
              <div className="flex justify-center gap-3">
                <button
                  onClick={confirmClearAll}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg"
                >
                  Yes
                </button>
                <button
                  onClick={cancelClear}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
