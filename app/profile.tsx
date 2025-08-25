import { View, Text } from "react-native";
import { auth } from "../(internal)/_firebase";

export default function Profile() {
  const uid = auth.currentUser?.uid;
  return (
    <View className="flex-1 items-center justify-center p-6">
      <Text className="text-2xl font-bold mb-2">Profile</Text>
      <Text className="text-gray-700">Signed in (anonymous)</Text>
      <Text className="text-gray-500 mt-1">UID: {uid}</Text>
    </View>
  );
}
