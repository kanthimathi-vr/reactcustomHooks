import React from "react";
import useInput from "../hooks/useInput";
import usePrevious from "../hooks/usePrevious";

export default function PreviousDemo() {
  const { value, onChange } = useInput("");
  const prev = usePrevious(value);
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-96">
      <input
        value={value}
        onChange={onChange}
        placeholder="Type something..."
        className="w-full p-2 border rounded-lg mb-4"
      />
      <p>Current: {value}</p>
      <p>Previous: {prev}</p>
    </div>
  );
}
