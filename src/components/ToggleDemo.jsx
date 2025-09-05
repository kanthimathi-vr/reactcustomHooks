import React from "react";
import useToggle from "../hooks/useToggle";

export default function ToggleDemo() {
  const [isOpen, toggle] = useToggle();
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-80 text-center">
      <h2 className="text-xl font-semibold mb-4">Toggle: {isOpen ? "ON" : "OFF"}</h2>
      <button onClick={toggle} className="px-4 py-2 bg-blue-500 text-white rounded-lg">
        Toggle
      </button>
    </div>
  );
}
