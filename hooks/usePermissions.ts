import { useEffect, useState } from "react";
import { requestLocationPermissions } from "../services/locationService";

export function useLocationPermission() {
  const [granted, setGranted] = useState<boolean | null>(null);
  useEffect(() => {
    requestLocationPermissions()
      .then(setGranted)
      .catch(() => setGranted(false));
  }, []);
  return granted;
}
