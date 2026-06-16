"use client";

import { useEffect, useRef, useState } from "react";

interface InteractiveMapProps {
  center?: [number, number];
  zoom?: number;
  childMoving?: boolean;
  alertActive?: boolean;
  geofenceRadius?: number; // in meters
  onMarkerClick?: (name: string) => void;
}

export default function InteractiveMap({
  center = [37.7749, -122.4194],
  zoom = 15,
  childMoving = false,
  alertActive = false,
  geofenceRadius = 250,
  onMarkerClick,
}: InteractiveMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const homeMarkerRef = useRef<any>(null);
  const schoolMarkerRef = useRef<any>(null);
  const geofenceRef = useRef<any>(null);
  const routeRef = useRef<any>(null);
  const [L, setL] = useState<any>(null);
  const [childPos, setChildPos] = useState<[number, number]>(center);
  const animationRef = useRef<number | null>(null);

  // School is slightly north-east, Home is center
  const schoolPos: [number, number] = [center[0] + 0.005, center[1] + 0.005];
  const homePos: [number, number] = center;

  // 1. Dynamic import of Leaflet on client-side
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("leaflet").then((leaflet) => {
        setL(leaflet.default);
      });
    }
  }, []);

  // 2. Initialize Leaflet Map
  useEffect(() => {
    if (!L || !mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: true,
      dragging: true,
    }).setView(center, zoom);

    // CartoDB Positron - clean, warm-white-friendly tile theme
    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    // Cleanup map on unmount
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [L]);

  // 3. Set up geofences, markers, and paths when Leaflet is ready
  useEffect(() => {
    if (!L || !mapRef.current) return;

    const map = mapRef.current;

    // Geofence Circle around Home
    if (geofenceRef.current) map.removeLayer(geofenceRef.current);
    geofenceRef.current = L.circle(homePos, {
      color: alertActive ? "var(--color-coral)" : "var(--color-sage)",
      fillColor: alertActive ? "var(--color-coral)" : "var(--color-sage)",
      fillOpacity: alertActive ? 0.15 : 0.08,
      weight: 1.5,
      dashArray: alertActive ? "4, 4" : undefined,
      radius: geofenceRadius,
    }).addTo(map);

    // Custom icons using DivIcon for beautiful, crisp, vector designs
    const homeIcon = L.divIcon({
      className: "custom-map-icon",
      html: `
        <div class="flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-lg border border-sage-light cursor-pointer transition-all duration-300 hover:scale-110">
          <div class="w-8 h-8 rounded-full bg-sage-light flex items-center justify-center text-sage">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          </div>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
    });

    const schoolIcon = L.divIcon({
      className: "custom-map-icon",
      html: `
        <div class="flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-lg border border-sky-light cursor-pointer transition-all duration-300 hover:scale-110">
          <div class="w-8 h-8 rounded-full bg-sky-light flex items-center justify-center text-sky">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
          </div>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
    });

    if (homeMarkerRef.current) map.removeLayer(homeMarkerRef.current);
    homeMarkerRef.current = L.marker(homePos, { icon: homeIcon }).addTo(map);
    homeMarkerRef.current.on("click", () => onMarkerClick?.("Home Safe Zone"));

    if (schoolMarkerRef.current) map.removeLayer(schoolMarkerRef.current);
    schoolMarkerRef.current = L.marker(schoolPos, { icon: schoolIcon }).addTo(map);
    schoolMarkerRef.current.on("click", () => onMarkerClick?.("Oakridge Elementary School"));

    // Route line from school to home
    if (routeRef.current) map.removeLayer(routeRef.current);
    routeRef.current = L.polyline([schoolPos, homePos], {
      color: "var(--color-sage)",
      weight: 2,
      opacity: 0.4,
      dashArray: "6, 8",
    }).addTo(map);

  }, [L, alertActive, geofenceRadius]);

  // 4. Update Child Marker Position
  useEffect(() => {
    if (!L || !mapRef.current) return;

    const map = mapRef.current;

    const childIcon = L.divIcon({
      className: "custom-map-icon",
      html: `
        <div class="relative flex items-center justify-center w-12 h-12 cursor-pointer">
          <div class="absolute inset-0 rounded-full ${alertActive ? "bg-coral/30" : "bg-sage/20"} animate-ping" style="animation-duration: 2s;"></div>
          <div class="relative flex items-center justify-center w-8 h-8 rounded-full bg-white shadow-xl border-2 ${alertActive ? "border-coral" : "border-sage"}">
            <div class="w-6 h-6 rounded-full overflow-hidden flex items-center justify-center ${alertActive ? "bg-coral-light" : "bg-sage-light"}">
              <span class="text-xs font-semibold text-sage-dark">${alertActive ? "🚨" : "👦"}</span>
            </div>
          </div>
        </div>
      `,
      iconSize: [48, 48],
      iconAnchor: [24, 24],
    });

    if (markerRef.current) {
      markerRef.current.setLatLng(childPos);
      markerRef.current.setIcon(childIcon);
    } else {
      markerRef.current = L.marker(childPos, { icon: childIcon }).addTo(map);
      markerRef.current.on("click", () => onMarkerClick?.("Leo's Location Tracker"));
    }

    if (alertActive) {
      map.setView(childPos, 16);
    }
  }, [L, childPos, alertActive]);

  // 5. Simulate Child walking from School to Home
  useEffect(() => {
    if (!childMoving) {
      if (animationRef.current) {
        clearInterval(animationRef.current);
        animationRef.current = null;
      }
      setChildPos(center);
      return;
    }

    let progress = 0;
    const steps = 100;
    
    // Animate coordinates
    animationRef.current = window.setInterval(() => {
      progress += 1;
      if (progress > steps) {
        progress = 0; // loop
      }

      // Linear interpolation between School and Home
      const lat = schoolPos[0] + (homePos[0] - schoolPos[0]) * (progress / steps);
      const lng = schoolPos[1] + (homePos[1] - schoolPos[1]) * (progress / steps);

      setChildPos([lat, lng]);

      // Gently track child if map is visible
      if (mapRef.current && !alertActive) {
        mapRef.current.panTo([lat, lng], { animate: true, duration: 0.5 });
      }
    }, 150);

    return () => {
      if (animationRef.current) {
        clearInterval(animationRef.current);
      }
    };
  }, [childMoving, alertActive]);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-inner border border-sage-light/20 bg-cream-dark/30">
      {/* Actual Map Container */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Embedded Compass Overlay */}
      <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-sage-light/40 shadow-sm flex items-center space-x-1.5 z-10 pointer-events-none text-xs font-semibold text-sage-dark">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" className="animate-spin" style={{ animationDuration: "12s" }}><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
        <span>GPS Active</span>
      </div>

      {/* Map controls preview */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md p-3 rounded-xl border border-sage-light/40 shadow-md z-10 flex flex-col space-y-1 text-2xs text-sage-dark/80 max-w-[160px]">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-sage" />
          <span className="font-semibold text-foreground">Home Safe Zone</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-sky" />
          <span className="font-semibold text-foreground">Oakridge School</span>
        </div>
        {alertActive && (
          <div className="flex items-center space-x-2 text-coral animate-pulse">
            <div className="w-2.5 h-2.5 rounded-full bg-coral" />
            <span className="font-bold">ALERT RED ZONE</span>
          </div>
        )}
      </div>
    </div>
  );
}
