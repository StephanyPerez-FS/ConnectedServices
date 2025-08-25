import { BarCodeScanner, BarCodeScannerResult } from "expo-barcode-scanner";

export async function requestBarcodePermissions() {
  const { status } = await BarCodeScanner.requestPermissionsAsync();
  return status === "granted";
}

export function decodeScan(r: BarCodeScannerResult) {
  const raw = r.data ?? "";
  let kind: string = "text";
  try {
    if (raw.startsWith("http")) kind = "url";
    else if (raw.startsWith("geo:")) kind = "location";
    else if (raw.startsWith("mailto:")) kind = "email";
  } catch {}
  return { type: r.type, raw, kind, when: new Date().toISOString() };
}
