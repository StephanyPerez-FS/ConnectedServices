import { setGlobalOptions } from "firebase-functions/v2";
import { onCall, HttpsError } from "firebase-functions/v2/https";
import * as functions from "firebase-functions"; // for functions.config()
import * as admin from "firebase-admin";
import axios from "axios";

admin.initializeApp();

// ✅ v2 global options — note `memory` is a string like "256MiB"
setGlobalOptions({
  region: "us-central1",
  timeoutSeconds: 30,
  memory: "256MiB",
});

export const getWeather = onCall(async (req) => {
  if (!req.auth) throw new HttpsError("unauthenticated", "Auth required");

  const { latitude, longitude, units = "metric" } = req.data || {};
  if (typeof latitude !== "number" || typeof longitude !== "number") {
    throw new HttpsError("invalid-argument", "lat/lon required");
  }

  const apiKey = functions.config().openweather.api_key as string;
  const { data } = await axios.get(
    "https://api.openweathermap.org/data/2.5/weather",
    { params: { lat: latitude, lon: longitude, appid: apiKey, units } }
  );

  return {
    location: {
      name: data.name,
      country: data.sys?.country,
      coordinates: { latitude: data.coord?.lat, longitude: data.coord?.lon },
    },
    current: {
      temperature: Math.round(data.main?.temp),
      feelsLike: Math.round(data.main?.feels_like),
      humidity: data.main?.humidity,
      pressure: data.main?.pressure,
      description: data.weather?.[0]?.description,
      icon: data.weather?.[0]?.icon,
      windSpeed: data.wind?.speed ?? 0,
      windDirection: data.wind?.deg ?? 0,
      visibility: data.visibility ?? 0,
    },
    timestamp: Date.now(),
  };
});

export const geocodeAddress = onCall(async (req) => {
  if (!req.auth) throw new HttpsError("unauthenticated", "Auth required");

  const address = req.data?.address as string;
  if (!address) throw new HttpsError("invalid-argument", "address required");

  const key = functions.config().mapbox.api_key as string;
  const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
    address
  )}.json`;

  const { data } = await axios.get(url, {
    params: { access_token: key, limit: 5, types: "address,poi,place" },
  });

  return {
    locations: data.features.map((f: any) => ({
      address: f.place_name,
      coordinates: { latitude: f.center[1], longitude: f.center[0] },
    })),
  };
});
