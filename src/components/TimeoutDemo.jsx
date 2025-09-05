import React from "react";
import useTimeout from "../hooks/useTimeout";

export default function TimeoutDemo() {
  useTimeout(() => alert("Hello after 3s"), 3000);
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-96 text-center">
      <h2 className="text-xl font-semibold">Wait 3 seconds for alert</h2>
    </div>
  );
}
