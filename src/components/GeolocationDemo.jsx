import React from "react";
import useGeolocation from "../hooks/useGeolocation";

export default function GeolocationDemo() {
  const { latitude, longitude } = useGeolocation();
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-96">
      <h2 className="text-xl font-semibold mb-4">Your Location:</h2>
      <p>Latitude: {latitude}</p>
      <p>Longitude: {longitude}</p>
    </div>
  );
}
