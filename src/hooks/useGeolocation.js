import { useState, useEffect } from "react";

export default function useGeolocation() {
  const [location, setLocation] = useState({});
  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setLocation({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      });
    });
  }, []);
  return location;
}
