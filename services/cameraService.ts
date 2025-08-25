import { Camera } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import * as ImageManipulator from "expo-image-manipulator";

export async function requestCameraPermissions() {
  const cam = await Camera.requestCameraPermissionsAsync();
  const mic = await Camera.requestMicrophonePermissionsAsync();
  return { camera: cam.status === "granted", audio: mic.status === "granted" };
}

export async function pickImage(includeExif = true) {
  const res = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    exif: includeExif,
    quality: 0.8,
  });
  if (res.canceled) return null;
  return res.assets[0];
}

export async function processImage(uri: string, max = 1280) {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: max } }],
    { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG }
  );
  return result;
}
