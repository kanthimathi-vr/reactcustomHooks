import React from "react";
import useCounter from "../hooks/useCounter";

export default function CounterDemo() {
  const { count, increment, decrement, reset } = useCounter(0);

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-80">
      <h2 className="text-xl font-semibold mb-4">Counter: {count}</h2>
      <div className="flex gap-2">
        <button onClick={increment} className="px-3 py-1 bg-green-500 text-white rounded-lg">+</button>
        <button onClick={decrement} className="px-3 py-1 bg-red-500 text-white rounded-lg">-</button>
        <button onClick={reset} className="px-3 py-1 bg-gray-500 text-white rounded-lg">Reset</button>
      </div>
    </div>
  );
}
