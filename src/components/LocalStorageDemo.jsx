import React from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export default function LocalStorageDemo() {
  const [value, setValue] = useLocalStorage("theme", "dark");
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-96">
      <h2 className="text-xl font-semibold mb-4">Stored Theme: {value}</h2>
      <div className="flex gap-2">
        <button onClick={() => setValue("light")} className="px-4 py-2 bg-yellow-500 text-white rounded-lg">Light</button>
        <button onClick={() => setValue("dark")} className="px-4 py-2 bg-gray-700 text-white rounded-lg">Dark</button>
      </div>
    </div>
  );
}
