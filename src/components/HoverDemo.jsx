import React from "react";
import useHover from "../hooks/useHover";

export default function HoverDemo() {
  const [hovered, ref] = useHover();
  return (
    <div
      ref={ref}
      className="p-6 bg-white rounded-2xl shadow-md w-80 text-center cursor-pointer"
    >
      {hovered ? "Hovered!" : "Hover over me"}
    </div>
  );
}
