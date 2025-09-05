import React from "react";
import useOnlineStatus from "../hooks/useOnlineStatus";

export default function OnlineStatusDemo() {
  const isOnline = useOnlineStatus();
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-96 text-center">
      <h2 className={`text-xl font-semibold ${isOnline ? "text-green-600" : "text-red-600"}`}>
        {isOnline ? "Online ✅" : "Offline ❌"}
      </h2>
    </div>
  );
}
