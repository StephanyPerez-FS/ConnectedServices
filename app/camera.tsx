import { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
  TextInput,
} from "react-native";
import { Camera } from "expo-camera";
import { BarCodeScanner } from "expo-barcode-scanner";
import QRCode from "react-native-qrcode-svg";

export default function CameraQrScreen() {
  const [camPerm, setCamPerm] = useState<boolean | null>(null);
  const [scanPerm, setScanPerm] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const [lastScan, setLastScan] = useState<any>(null);
  const [qrValue, setQrValue] = useState("Hello from ConnectedServicesApp!");

  useEffect(() => {
    (async () => {
      const cam = await Camera.requestCameraPermissionsAsync();
      const scn = await BarCodeScanner.requestPermissionsAsync();
      setCamPerm(cam.status === "granted");
      setScanPerm(scn.status === "granted");
    })();
  }, []);

  const onScan = ({ type, data }: { type: string; data: string }) => {
    setScanned(true);
    setLastScan({ type, data, at: new Date().toISOString() });
    Alert.alert("Scanned", data, [
      { text: "OK", onPress: () => setScanned(false) },
    ]);
  };

  if (camPerm === null || scanPerm === null) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator />
        <Text className="mt-2 text-gray-600">Requesting permissions…</Text>
      </View>
    );
  }

  if (!camPerm || !scanPerm) {
    return (
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-red-500 font-semibold">
          Camera permission required
        </Text>
        <Text className="text-center text-gray-700 mt-2">
          Enable camera to scan QR codes and take photos.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerClassName="p-4 gap-4">
      <View className="bg-white rounded-2xl p-4 shadow">
        <Text className="text-lg font-bold mb-2">QR Scanner</Text>
        <View style={{ height: 220, borderRadius: 12, overflow: "hidden" }}>
          <BarCodeScanner
            onBarCodeScanned={scanned ? undefined : onScan}
            style={{ flex: 1 }}
          />
        </View>
        {lastScan && (
          <View className="mt-3">
            <Text className="text-gray-800 font-semibold">Last:</Text>
            <Text className="text-gray-700" selectable>
              {lastScan.data}
            </Text>
          </View>
        )}
      </View>

      <View className="bg-white rounded-2xl p-4 shadow">
        <Text className="text-lg font-bold mb-2">Generate a QR</Text>
        <TextInput
          className="border rounded-lg px-3 py-2"
          value={qrValue}
          onChangeText={setQrValue}
          placeholder="Text to encode…"
        />
        <View className="items-center mt-4">
          <QRCode value={qrValue || " "} size={180} />
        </View>
      </View>
    </ScrollView>
  );
}
