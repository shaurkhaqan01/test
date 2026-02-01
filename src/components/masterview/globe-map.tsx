"use client";
import { getCountryName } from "@/lib/utils";
import { HostLocation } from "@/services/rtk-query/host/host-type";
import { debounce } from "lodash";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Globe, { GlobeMethods } from "react-globe.gl";

interface WorldMapProps {
  data: HostLocation[];
}

interface AggregatedLocation {
  name: string;
  lat: number;
  lng: number;
  ips: string[];
  count: number;
  size: number;
  country: string;
}

const GlobeMap = ({ data }: WorldMapProps) => {
  const globeEl = useRef<GlobeMethods>(undefined);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [hoveredLabel, setHoveredLabel] = useState<AggregatedLocation | null>(
    null
  );
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Aggregate duplicate locations
  const formatMapData = useMemo(() => {
    const locationMap = new Map<string, AggregatedLocation>();

    data.forEach((host: HostLocation) => {
      const key = `${host.lat?.toFixed(4)}_${host.lng?.toFixed(4)}`;

      if (locationMap.has(key)) {
        const existing = locationMap.get(key)!;
        existing.count += 1;
        existing.ips.push(host.ip);
        // Adjust size based on count (capped at reasonable maximum)
        existing.size = Math.min(1 + existing.count * 0.3, 4);
      } else {
        locationMap.set(key, {
          name: getCountryName(host.country)!,
          lat: host.lat,
          lng: host.lng,
          ips: [host.ip],
          count: 1,
          size: 1,
          country: host.country,
        });
      }
    });

    return Array.from(locationMap.values());
  }, [data]);

  const debouncedSetSize = useRef(
    debounce((w: number, h: number) => setSize({ width: w, height: h }), 80)
  ).current;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    debouncedSetSize(Math.floor(rect.width), Math.floor(rect.height));

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        debouncedSetSize(Math.floor(width), Math.floor(height));
      }
    });

    observer.observe(el);
    return () => {
      observer.disconnect();
      debouncedSetSize.cancel();
    };
  }, [debouncedSetSize]);

  // Track mouse for tooltip placement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const getMarkerElement = useCallback((d: any) => {
    const wrapper = document.createElement("div");
    wrapper.style.pointerEvents = "auto";
    wrapper.style.display = "flex";
    wrapper.style.alignItems = "center";
    wrapper.style.justifyContent = "center";

    const marker = document.createElement("div");
    marker.className = "globe-marker";
    marker.setAttribute("role", "button");
    marker.style.cursor = "pointer";
    marker.style.display = "flex";
    marker.style.flexDirection = "column";
    marker.style.alignItems = "center";
    marker.style.userSelect = "none";
    marker.style.transition = "transform 0.2s ease";

    const isCluster = d.count > 1;

    marker.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" 
           fill="${isCluster ? "#ff6b6b" : "#9ae600"}" 
           stroke="${isCluster ? "#ff6b6b" : "#9ae600"}" 
           stroke-width="2" aria-hidden="true">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
      <span style="margin-top:5px; color: #fff; font-weight:600; 
                   font-size:10px; 
                   text-shadow: 1px 1px 2px rgba(0,0,0,0.6);">
        ${isCluster ? `${d.name}` : d.name}
      </span>
    `;

    const enterHandler = () => {
      setHoveredLabel(d);
      marker.style.transform = "scale(1.1)";
      (marker.querySelector("svg") as SVGElement | null)?.style.setProperty(
        "filter",
        "drop-shadow(0 0 8px #9ae600)"
      );
    };

    const leaveHandler = () => {
      setHoveredLabel(null);
      marker.style.transform = "scale(1)";
      (marker.querySelector("svg") as SVGElement | null)?.style.removeProperty(
        "filter"
      );
    };

    marker.addEventListener("mouseenter", enterHandler);
    marker.addEventListener("mouseleave", leaveHandler);

    wrapper.appendChild(marker);
    return wrapper;
  }, []);

  const globeProps = useMemo(
    () => ({
      globeImageUrl: "//unpkg.com/three-globe/example/img/earth-dark.jpg",
      bumpImageUrl: "//unpkg.com/three-globe/example/img/earth-topology.png",
      backgroundImageUrl: "//unpkg.com/three-globe/example/img/night-sky.png",
      labelsData: formatMapData,
      labelLat: "lat",
      labelLng: "lng",
      labelSize: "size",
      labelColor: () => "rgba(255, 165, 0, 0.85)",
      labelResolution: 2,
      labelAltitude: 0.1,
      animateIn: true,
      htmlElementsData: formatMapData,
      htmlElement: getMarkerElement,
    }),

    [formatMapData, getMarkerElement]
  );

  return (
    <div
      ref={containerRef}
      style={{ background: "linear-gradient(to bottom, #001122, #003366)" }}
      className="relative h-full w-full rounded-xl"
    >
      <Globe
        ref={globeEl}
        {...globeProps}
        width={size.width || undefined}
        height={size.height || undefined}
        hexPolygonsData={data.map((host) => ({ country: host.country }))}
        hexPolygonColor={() =>
          `#${Math.round(Math.random() * Math.pow(2, 24))
            .toString(16)
            .padStart(6, "0")}`
        }
        hexPolygonResolution={3}
        hexPolygonMargin={0.3}
        hexPolygonUseDots={true}
      />

      {/* Enhanced Tooltip */}
      {hoveredLabel && (
        <div
          style={{
            position: "fixed",
            top: mousePos.y + 15,
            left: mousePos.x + 15,
            background: "rgba(0, 0, 0, 0.95)",
            color: "white",
            padding: "12px 16px",
            borderRadius: "8px",
            pointerEvents: "none",
            fontSize: "0.875rem",
            zIndex: 1000,
            boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            maxWidth: "300px",
            backdropFilter: "blur(4px)",
          }}
        >
          <div style={{ marginBottom: "8px" }}>
            <strong style={{ fontSize: "1rem", color: "#9ae600" }}>
              {hoveredLabel.name}
            </strong>
          </div>

          <div style={{ marginBottom: "6px" }}>
            <strong>Hosts: </strong>
            {hoveredLabel.count}
          </div>

          <div style={{ marginBottom: "8px" }}>
            <strong>Location: </strong>
            {hoveredLabel.lat?.toFixed(4)}, {hoveredLabel.lng?.toFixed(4)}
          </div>

          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.2)",
              paddingTop: "8px",
            }}
          >
            <strong>IP Addresses:</strong>
            {hoveredLabel.ips.slice(0, 3).map((ip: string, idx: number) => (
              <div
                key={idx}
                style={{ fontFamily: "monospace", fontSize: "0.8rem" }}
              >
                • {ip}
              </div>
            ))}
            {hoveredLabel.count > 3 && (
              <div
                style={{
                  fontStyle: "italic",
                  color: "#ccc",
                  fontSize: "0.8rem",
                }}
              >
                ... and {hoveredLabel.count - 3} more
              </div>
            )}
          </div>
        </div>
      )}

      {/* Legend */}
      <div
        style={{
          position: "absolute",
          bottom: "0px",
          left: "0px",
          background: "rgba(0, 0, 0, 0.8)",
          color: "white",
          padding: "12px",
          // borderRadius: "8px",
          fontSize: "0.75rem",
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          width: "100%",
        }}
      >
        {/* <div style={{ marginBottom: "8px", fontWeight: "bold" }}>Legend</div> */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="#9ae600"
              style={{ marginRight: "6px" }}
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Single Host</span>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="#ff6b6b"
              style={{ marginRight: "6px" }}
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Multiple Hosts</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobeMap;
