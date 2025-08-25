import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, TouchableOpacity } from "react-native";
import * as Location from "expo-location";
import { ensureSignedIn, callGetWeather } from "./(internal)/_firebase";
import { Link } from "expo-router";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [weather, setWeather] = useState<anyß>(null);

  useEffect(() => {
    (async () => {
      try {
        await ensureSignedIn();
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") throw new Error("Location permission denied");

        const pos = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        const res = await callGetWeather({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          units: "metric",
        });

        setWeather(res.data);
      } catch (e: any) {
        setErr(e?.message ?? "Failed to load weather");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading)
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator />
        <Text className="mt-2 text-gray-600">Loading weather…</Text>
      </View>
    );

  if (err)
    return (
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-red-500 font-semibold">Error</Text>
        <Text className="text-center text-gray-700 mt-2">{err}</Text>
      </View>
    );

  return (
    <View className="flex-1 p-4 gap-4">
      <View className="bg-white rounded-2xl p-4 shadow">
        <Text className="text-xl font-bold">{weather?.location?.name}</Text>
        <Text className="text-gray-500">{weather?.location?.country}</Text>
        <Text className="mt-2 text-5xl font-light">
          {weather?.current?.temperature}°
        </Text>
        <Text className="text-gray-700 capitalize">
          {weather?.current?.description}
        </Text>
      </View>

      <View className="flex-row gap-3">
        <Link href="/map" asChild>
          <TouchableOpacity className="flex-1 bg-blue-600 rounded-xl p-4">
            <Text className="text-white text-center font-semibold">Map</Text>
          </TouchableOpacity>
        </Link>
        <Link href="/camera" asChild>
          <TouchableOpacity className="flex-1 bg-purple-600 rounded-xl p-4">
            <Text className="text-white text-center font-semibold">
              Camera & QR
            </Text>
          </TouchableOpacity>
        </Link>
      </View>

      <Link href="/profile" asChild>
        <TouchableOpacity className="bg-gray-900 rounded-xl p-4">
          <Text className="text-white text-center font-semibold">Profile</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}
