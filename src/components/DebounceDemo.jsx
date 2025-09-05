import React from "react";
import useInput from "../hooks/useInput";
import useDebounce from "../hooks/useDebounce";

export default function DebounceDemo() {
  const { value, onChange } = useInput("");
  const debouncedValue = useDebounce(value, 1000);
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-96">
      <input
        value={value}
        onChange={onChange}
        placeholder="Type and wait 1s..."
        className="w-full p-2 border rounded-lg mb-4"
      />
      <p>Debounced Value: {debouncedValue}</p>
    </div>
  );
}
