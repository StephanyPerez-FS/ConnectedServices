// For native we render <MapView />, for web we can fallback to <Image />
// If you want Mapbox static images via Functions proxy, call your function here.
export function buildStaticMapUrl({
  latitude,
  longitude,
}: {
  latitude: number;
  longitude: number;
}) {
  // Simple OpenStreetMap Static API (no key; good for fallback on web)
  const zoom = 13,
    w = 640,
    h = 360;
  return `https://staticmap.openstreetmap.de/staticmap.php?center=${latitude},${longitude}&zoom=${zoom}&size=${w}x${h}&markers=${latitude},${longitude},lightblue1`;
}
