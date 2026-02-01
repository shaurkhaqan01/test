"use client";

import { HostLocation } from "@/services/rtk-query/host/host-type";
import { CarouselWrapper } from "../core/carouselWrapper";
import GenericList from "./generic-list";
import GlobeMap from "./globe-map";

interface ListAndMapRowProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  listsArray: { name: string; records: Record<string, any>[] }[];
  showMap: boolean;
  mapData?: HostLocation[];
}

const CAROUSEL_MAP_LAYOUT = {
  grid: "grid-cols-4",
  carousel: "col-span-4 lg:col-span-3",
  map: "col-span-4 lg:col-span-1",
};

const NO_MAP_LAYOUT = {
  grid: "grid-cols-4",
  carousel: "col-span-4",
};

export function ListAndMapRow({
  listsArray,
  showMap,
  mapData,
}: ListAndMapRowProps) {
  const carouselLayout = showMap ? CAROUSEL_MAP_LAYOUT : NO_MAP_LAYOUT;
  return (
    <div className="w-full">
      <div className={`grid ${carouselLayout.grid} gap-4`}>
        <div className={`${carouselLayout.carousel}`}>
          <CarouselWrapper
            data={listsArray}
            renderItem={(item) => (
              <GenericList name={item.name} records={item.records} />
            )}
          />
        </div>
        {showMap && (
          <div className={CAROUSEL_MAP_LAYOUT.map}>
            <div
              className="bg-gray-100 border-gray-300 flex items-center justify-center 
       rounded-xl outline-2 outline-offset-[-1px] outline-lime-400/20 
       w-full xl:h-90 overflow-hidden"
            >
              <GlobeMap data={mapData!} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
