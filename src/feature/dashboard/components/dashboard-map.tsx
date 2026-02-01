"use client";
import { debounce } from "lodash";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef, useState } from "react";
import Globe, { GlobeMethods, GlobeProps } from "react-globe.gl";

// Define types for our data structures
interface CountryLabel {
  name: string;
  lat: number;
  lng: number;
  size: number;
}

// interface CountryFeature {
//   type: string;
//   properties: {
//     name: string;
//     [key: string]: any;
//   };
//   geometry: {
//     type: string;
//     coordinates: any;
//   };
// }

// interface CountriesData {
//   type: string;
//   features: CountryFeature[];
// }

const WorldMap: React.FC = () => {
  const globeEl = useRef<GlobeMethods>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  const [labels, setLabels] = useState<CountryLabel[]>([]);

  // Country labels data

  useEffect(() => {
    const countryLabels: CountryLabel[] = [
      { name: "United States", lat: 39.8283, lng: -98.5795, size: 1.5 },
      { name: "Canada", lat: 56.1304, lng: -106.3468, size: 1.2 },
      { name: "Brazil", lat: -14.235, lng: -51.9253, size: 1.3 },
      { name: "United Kingdom", lat: 55.3781, lng: -3.436, size: 1.1 },
      { name: "France", lat: 46.2276, lng: 2.2137, size: 1.1 },
      { name: "Germany", lat: 51.1657, lng: 10.4515, size: 1.1 },
      { name: "China", lat: 35.8617, lng: 104.1954, size: 1.4 },
      { name: "India", lat: 20.5937, lng: 78.9629, size: 1.3 },
      { name: "Japan", lat: 36.2048, lng: 138.2529, size: 1.2 },
      { name: "Australia", lat: -25.2744, lng: 133.7751, size: 1.3 },
      { name: "Russia", lat: 61.524, lng: 105.3188, size: 1.5 },
      { name: "South Africa", lat: -30.5595, lng: 22.9375, size: 1.1 },
      { name: "Mexico", lat: 23.6345, lng: -102.5528, size: 1.2 },
      { name: "Egypt", lat: 26.8206, lng: 30.8025, size: 1.1 },
      { name: "Argentina", lat: -38.4161, lng: -63.6167, size: 1.2 },
    ];
    // Set labels
    setLabels(countryLabels);
  }, []);

  // useEffect(() => {
  //   if (!containerRef.current || !globeEl.current) return;

  //   const observer = new ResizeObserver((entries) => {
  //     for (const entry of entries) {
  //       const { width, height } = entry.contentRect;
  //       globeEl.current!.renderer().setSize(width, height);
  //     }
  //   });

  //   observer.observe(containerRef.current);

  //   return () => observer.disconnect();
  // }, []);

  const debouncedSetSize = useRef(
    debounce((w: number, h: number) => setSize({ width: w, height: h }), 80)
  ).current;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // set initial size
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
  }, [debouncedSetSize, containerRef]);

  // const handleLabelClick = (label: CountryLabel | null): void => {
  //   if (label) {
  //     console.log("Label clicked:", label);
  //   }
  // };

  // const handleLabelHover = (label: CountryLabel | null): void => {
  //   if (label && globeEl.current) {
  //     globeEl.current.pointOfView(
  //       { lat: label.lat, lng: label.lng, altitude: 2 },
  //       1000
  //     );
  //   }
  // };

  const getMarkerElement = (d: any) => {
    const el = document.createElement("div");
    el.innerHTML = `
      <div style="
        color: #ffffff;
        font-weight: bold;
        font-size: ${d.size * 10}px;
        text-shadow: 1px 1px 2px black;
        display: flex;
        flex-direction: column;
        align-items: center;
      ">
        <svg width="${d.size * 20}" height="${
      d.size * 20
    }" viewBox="0 0 24 24" fill="#9ae600" stroke="#9ae600" stroke-width="2">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
        <span style="margin-top: 5px;">${d.name}</span>
      </div>
    `;
    return el;
  };

  // Type-safe globe props
  const globeProps: GlobeProps = {
    globeImageUrl: "//unpkg.com/three-globe/example/img/earth-blue-marble.jpg",
    bumpImageUrl: "//unpkg.com/three-globe/example/img/earth-topology.png",
    backgroundImageUrl: "//unpkg.com/three-globe/example/img/night-sky.png",
    labelsData: labels,
    labelLat: "lat",
    labelLng: "lng",
    labelSize: "size",
    labelDotRadius: (d: any) => d.size * 0.2,
    labelColor: () => "rgba(255, 165, 0, 0.85)",
    tileHeight: 50,
    labelResolution: 2,
    labelAltitude: 0.1,
    animateIn: true,
    // onLabelClick: handleLabelClick,
    // onLabelHover: handleLabelHover,
    htmlElementsData: labels,
    htmlElement: getMarkerElement,
  };

  return (
    <div
      ref={containerRef}
      style={{
        background: "linear-gradient(to bottom, #001122, #003366)",
        // width: "100%",
        // height: "100%",
        // overflow: "scroll",
      }}
      className="h-full w-full rounded-xl"
    >
      <Globe
        ref={globeEl}
        {...globeProps}
        width={size.width || undefined}
        height={size.height || undefined}
      />
    </div>
  );
};

export default WorldMap;
