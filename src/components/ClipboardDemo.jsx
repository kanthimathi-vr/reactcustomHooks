import React, { useState } from "react";
import useClipboard from "../hooks/useClipboard";

export default function ClipboardDemo() {
  const { copy } = useClipboard();
  const [pasted, setPasted] = useState("");
  const textToCopy = "This is a paragraph that you can copy to clipboard.";

  const handlePaste = async () => {
    const text = await navigator.clipboard.readText();
    setPasted(text);
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-96 text-center">
      <p className="mb-4 text-gray-700">{textToCopy}</p>
      <div className="flex gap-2 justify-center">
        <button
          onClick={() => copy(textToCopy)}
          className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
        >
          Copy Text
        </button>
        <button
          onClick={handlePaste}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
        >
          Paste
        </button>
      </div>

      {pasted && (
        <p className="mt-4 text-gray-700 border p-2 rounded bg-gray-50">
          {pasted}
        </p>
      )}
    </div>
  );
}
