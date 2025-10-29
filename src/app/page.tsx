"use client";

import { useState } from "react";

export default function Home() {
  const [habits, setHabits] = useState<string[]>([]);
  const [newHabit, setNewHabit] = useState("");

  const addHabit = () => {
    if (newHabit.trim() === "") return;
    setHabits([...habits, newHabit]);
    setNewHabit("");
  };

  const removeHabit = (index: number) => {
    setHabits(habits.filter((_, i) => i !== index));
  };

  return (
    <div className="p-8 text-center">
      <h2 className="text-4xl font-bold text-green-600 mb-4">
        Daily Positive Habit Tracker 🌱
      </h2>
      <p className="text-lg mb-6">
        Build good habits every day and track your personal growth!
      </p>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Enter a new habit..."
          className="border rounded-l-lg p-3 w-64 focus:outline-green-500"
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
        />
        <button
          onClick={addHabit}
          className="bg-green-600 text-white px-4 rounded-r-lg hover:bg-green-700 transition"
        >
          Add
        </button>
      </div>

      {habits.length === 0 ? (
        <p className="text-gray-500">No habits yet. Start tracking today!</p>
      ) : (
        <ul className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-4">
          {habits.map((habit, index) => (
            <li
              key={index}
              className="flex justify-between items-center border-b py-2"
            >
              <span className="text-lg">{habit}</span>
              <button
                onClick={() => removeHabit(index)}
                className="text-red-500 hover:text-red-700"
              >
                ✖
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <img
          src="/sunrise.jpg"
          alt="Sunrise"
          className="rounded-2xl shadow-lg w-full h-64 object-cover"
        />
        <img
          src="/healthy.jpg"
          alt="Healthy"
          className="rounded-2xl shadow-lg w-full h-64 object-cover"
        />
        <img
          src="/focus.jpg"
          alt="Focus"
          className="rounded-2xl shadow-lg w-full h-64 object-cover"
        />
      </div>
    </div>
  );
}
