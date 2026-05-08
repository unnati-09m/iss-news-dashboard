import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { motion } from 'framer-motion';

// ─── Custom ISS Marker Icon ───────────────────────────────────────────────────
const issIcon = L.divIcon({
  className: '',
  html: `<div style="
    width: 36px; height: 36px;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    border-radius: 50%;
    border: 3px solid rgba(99,102,241,0.6);
    box-shadow: 0 0 16px rgba(99,102,241,0.8);
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
    animation: livePulse 2s ease-in-out infinite;
  ">🛸</div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

// ─── Auto-pan to current position ────────────────────────────────────────────
function AutoPan({ lat, lon }) {
  const map = useMap();
  const isFirst = useRef(true);

  useEffect(() => {
    if (lat == null || lon == null) return;
    if (isFirst.current) {
      map.setView([lat, lon], 3, { animate: false });
      isFirst.current = false;
    } else {
      map.panTo([lat, lon], { animate: true, duration: 1.5 });
    }
  }, [lat, lon, map]);

  return null;
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function ISSMap({ position, trajectory }) {
  const isDark = !document.documentElement.classList.contains('light');

  const tileUrl = isDark
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full h-full rounded-2xl overflow-hidden"
      style={{ minHeight: '380px' }}
    >
      <MapContainer
        center={[0, 0]}
        zoom={2}
        style={{ height: '100%', width: '100%', minHeight: '380px', borderRadius: '16px' }}
        zoomControl={true}
        scrollWheelZoom={true}
      >
        <TileLayer
          url={tileUrl}
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        />

        {/* Trajectory polyline */}
        {trajectory.length > 1 && (
          <Polyline
            positions={trajectory}
            pathOptions={{
              color: '#6366f1',
              weight: 2,
              opacity: 0.7,
              dashArray: '6 4',
            }}
          />
        )}

        {/* ISS Marker */}
        {position && (
          <>
            <AutoPan lat={position.lat} lon={position.lon} />
            <Marker position={[position.lat, position.lon]} icon={issIcon}>
              <Popup>
                <div style={{ fontFamily: 'Inter, sans-serif', minWidth: '160px' }}>
                  <strong style={{ color: '#6366f1' }}>🛸 ISS Live Position</strong>
                  <div style={{ marginTop: '6px', fontSize: '13px' }}>
                    <div>📍 Lat: {position.lat.toFixed(4)}°</div>
                    <div>📍 Lon: {position.lon.toFixed(4)}°</div>
                    <div>🏔️ Alt: {position.altitude} km</div>
                    <div>⚡ Speed: ~{position.velocity.toLocaleString()} km/h</div>
                  </div>
                </div>
              </Popup>
            </Marker>
          </>
        )}
      </MapContainer>
    </motion.div>
  );
}
