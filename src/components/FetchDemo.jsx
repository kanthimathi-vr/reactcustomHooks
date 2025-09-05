import React from "react";
import useFetch from "../hooks/useFetch";

export default function FetchDemo() {
  const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/todos/1");
  if (loading) return <p className="text-blue-500">Loading...</p>;
  if (error) return <p className="text-red-500">Error!</p>;
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-full max-w-lg">
      <h2 className="text-xl font-semibold mb-4">Fetched Data:</h2>
      <pre className="bg-gray-100 p-3 rounded">{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
