import React from "react";
import useInput from "../hooks/useInput";

export default function InputDemo() {
  const { value, onChange } = useInput("");
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-96">
      <input
        value={value}
        onChange={onChange}
        placeholder="Type here..."
        className="w-full p-2 border rounded-lg mb-4"
      />
      <p className="text-gray-700">Value: {value}</p>
    </div>
  );
}
