import { View, Text } from "react-native";

export default function WeatherCard({ data }: { data: any }) {
  const loc = data?.location;
  const cur = data?.current;
  return (
    <View className="bg-white rounded-xl p-4 shadow-sm">
      <Text className="text-xl font-semibold">
        {loc?.name ?? "Your Location"}
        {loc?.country ? `, ${loc.country}` : ""}
      </Text>
      <Text className="text-5xl font-light mt-2">{cur?.temperature}°</Text>
      <Text className="text-gray-500 capitalize">{cur?.description}</Text>
      <View className="flex-row gap-6 mt-3">
        <Text className="text-gray-600">Feels {cur?.feelsLike}°</Text>
        <Text className="text-gray-600">Hum {cur?.humidity}%</Text>
        <Text className="text-gray-600">Wind {cur?.windSpeed ?? 0} m/s</Text>
      </View>
    </View>
  );
}
