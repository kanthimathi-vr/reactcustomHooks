import React from "react";
import useMediaQuery from "../hooks/useMediaQuery";

export default function MediaQueryDemo() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-96 text-center">
      <h2 className="text-xl font-semibold">
        {isMobile ? "You are on Mobile" : "You are on Desktop"}
      </h2>
    </div>
  );
}
