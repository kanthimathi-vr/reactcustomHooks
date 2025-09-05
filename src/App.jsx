import React from "react";
import { Routes, Route, Link } from "react-router-dom";

// Import all demo components
import CounterDemo from "./components/CounterDemo";
import ToggleDemo from "./components/ToggleDemo";
import LocalStorageDemo from "./components/LocalStorageDemo";
import FetchDemo from "./components/FetchDemo";
import InputDemo from "./components/InputDemo";
import DebounceDemo from "./components/DebounceDemo";
import PreviousDemo from "./components/PreviousDemo";
import HoverDemo from "./components/HoverDemo";
import TitleDemo from "./components/TitleDemo";
import TimeoutDemo from "./components/TimeoutDemo";
import ClipboardDemo from "./components/ClipboardDemo";
import MediaQueryDemo from "./components/MediaQueryDemo";
import OnlineStatusDemo from "./components/OnlineStatusDemo";
import GeolocationDemo from "./components/GeolocationDemo";
import ThemeDemo from "./components/ThemeDemo";

export default function App() {
  const links = [
    { path: "/", label: "Counter", element: <CounterDemo /> },
    { path: "/toggle", label: "Toggle", element: <ToggleDemo /> },
    { path: "/localstorage", label: "LocalStorage", element: <LocalStorageDemo /> },
    { path: "/fetch", label: "Fetch", element: <FetchDemo /> },
    { path: "/input", label: "Input", element: <InputDemo /> },
    { path: "/debounce", label: "Debounce", element: <DebounceDemo /> },
    { path: "/previous", label: "Previous", element: <PreviousDemo /> },
    { path: "/hover", label: "Hover", element: <HoverDemo /> },
    { path: "/title", label: "Title", element: <TitleDemo /> },
    { path: "/timeout", label: "Timeout", element: <TimeoutDemo /> },
    { path: "/clipboard", label: "Clipboard", element: <ClipboardDemo /> },
    { path: "/mediaquery", label: "MediaQuery", element: <MediaQueryDemo /> },
    { path: "/onlinestatus", label: "Online Status", element: <OnlineStatusDemo /> },
    { path: "/geolocation", label: "Geolocation", element: <GeolocationDemo /> },
    { path: "/theme", label: "Theme", element: <ThemeDemo /> },
  ];

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-4 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-6">Custom Hooks</h1>
        <nav className="flex flex-col gap-2">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="px-3 py-2 rounded-lg hover:bg-gray-700 transition"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 bg-gray-100 overflow-y-auto">
        <Routes>
          {links.map((link) => (
            <Route key={link.path} path={link.path} element={link.element} />
          ))}
        </Routes>
      </main>
    </div>
  );
}
