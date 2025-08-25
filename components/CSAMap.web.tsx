import React from "react";
type Props = { latitude: number; longitude: number; height?: number };

export default function CSAMap({ latitude, longitude, height = 300 }: Props) {
  const src = `https://maps.google.com/maps?q=${latitude},${longitude}&z=14&output=embed`;
  return (
    <iframe
      title="map"
      src={src}
      width="100%"
      height={height}
      style={{ border: 0, borderRadius: 12 }}
      loading="lazy"
    />
  );
}
