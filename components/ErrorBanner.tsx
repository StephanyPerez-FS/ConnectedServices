import { Text, View } from "react-native";

export default function ErrorBanner({ message }: { message: string }) {
  return (
    <View className="bg-red-50 border border-red-200 rounded-lg p-3 my-2">
      <Text className="text-red-700">{message}</Text>
    </View>
  );
}
