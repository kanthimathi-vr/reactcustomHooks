import React from "react";
import useTitle from "../hooks/useTitle";

export default function TitleDemo() {
  useTitle("Custom Hook Demo");
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-96 text-center">
      <h2 className="text-xl font-semibold">Document Title is now: "Custom Hook Demo"</h2>
    </div>
  );
}
