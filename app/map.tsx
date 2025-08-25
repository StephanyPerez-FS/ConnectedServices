import React from "react";
import { View, Text } from "react-native";
import CSAMap from "../components/CSAMap";

export default function MapScreen() {
  // replace with real user location
  const latitude = 40.7128;
  const longitude = -74.006;

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "600" }}>Your Location</Text>
      <CSAMap latitude={latitude} longitude={longitude} height={320} />
    </View>
  );
}
