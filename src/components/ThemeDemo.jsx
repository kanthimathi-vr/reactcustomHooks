import React from "react";
import useTheme from "../hooks/useTheme";

export default function ThemeDemo() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div
      className={`p-6 rounded-2xl shadow-md w-96 text-center transition-colors duration-500 ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <h2 className="text-xl font-semibold mb-4">
        Current Theme: {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
      </h2>
      <button
        onClick={toggleTheme}
        className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
      >
        Toggle Theme
      </button>
    </div>
  );
}
