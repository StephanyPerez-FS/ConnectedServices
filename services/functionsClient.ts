import { httpsCallable } from "firebase/functions";
import { functions } from "./firebase";

export async function fnGetWeather(params: {
  latitude: number;
  longitude: number;
  units?: "metric" | "imperial";
}) {
  const callable = httpsCallable<typeof params, any>(functions, "getWeather");
  const res = await callable(params);
  return res.data;
}

export async function fnGeocodeAddress(params: { address: string }) {
  const callable = httpsCallable<typeof params, any>(
    functions,
    "geocodeAddress"
  );
  const res = await callable(params);
  return res.data;
}
