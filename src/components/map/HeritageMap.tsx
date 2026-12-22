"use client";

import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";

import "maplibre-gl/dist/maplibre-gl.css";

import {
  loadHeritageMapData,
  pointInHeritagePolygon,
  type HeritageMapData,
} from "@/lib/heritage";

import { createHeritageMarkerManager } from "./HeritageMarkers";

import { addHeritagePolygons } from "./HeritagePolygons";

import { addOldGraveyardOrtho } from "./OrthomosaicLayer";

import HeritageInfoPanel, {
  type HeritageSelection,
} from "@/components/heritage/HeritageInfoPanel";


type MapView = "satellite" | "street";

// -----------------------------------------
// MAP STYLES
// -----------------------------------------

const STREET_STYLE =
  "https://tiles.openfreemap.org/styles/liberty";

const SATELLITE_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  name: "KH Satellite",

  sources: {
    satellite: {
      type: "raster",
      tiles: [
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      ],
      tileSize: 256,
      maxzoom: 19,
      attribution:
        "Imagery © Esri, Vantor, Earthstar Geographics and the GIS User Community",
    },
  },

  layers: [
    {
      id: "satellite-layer",
      type: "raster",
      source: "satellite",
    },
  ],
};

// -----------------------------------------
// HERITAGE MAP COMPONENT
// -----------------------------------------

export default function HeritageMap() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);

  const [mapView, setMapView] =
    useState<MapView>("satellite");

    const [activeArea, setActiveArea] =
  useState<HeritageSelection | null>(null);

const [selectedHeritage, setSelectedHeritage] =
  useState<HeritageSelection | null>(null);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    // Required for MapLibre 6.
    maplibregl.setWorkerUrl("/maplibre-gl-worker.mjs");

    // -----------------------------------------
    // INITIALISE MAP
    // -----------------------------------------

    const instance = new maplibregl.Map({
      container: mapContainer.current,
      style: SATELLITE_STYLE,
      center: [-6.133, 53.169],
      zoom: 14,
      attributionControl: false,
    });

    map.current = instance;

    // Initialise marker manager.
    const markerManager = createHeritageMarkerManager(
        instance,
        (selection) => {
            setSelectedHeritage(selection);
        }
        );

    // -----------------------------------------
    // MAP CONTROLS
    // -----------------------------------------

    instance.addControl(
      new maplibregl.NavigationControl(),
      "top-right"
    );

    instance.addControl(
      new maplibregl.AttributionControl({
        compact: true,
      }),
      "bottom-right"
    );

    // Keep attribution collapsed.
    const collapseAttribution = () => {
      const attribution = instance
        .getContainer()
        .querySelector(".maplibregl-ctrl-attrib");

      attribution?.classList.remove(
        "maplibregl-compact-show"
      );
    };

    instance.on("load", collapseAttribution);
    instance.on("style.load", collapseAttribution);

    // -----------------------------------------
    // HERITAGE DATA
    // -----------------------------------------

    let heritageData: HeritageMapData | null = null;

    // -----------------------------------------
    // LOAD HERITAGE DATA
    // -----------------------------------------

    if (process.env.NODE_ENV === "development") {
      loadHeritageMapData()
        .then((data) => {
          if (map.current !== instance) return;

          heritageData = data;

          updateActiveArea();

          // Community and detailed markers.
          markerManager.setData(data);

          // Orthomosaic overlay.
          addOldGraveyardOrtho(instance);

          // Area boundaries.
          if (heritageData) {
            addHeritagePolygons(instance, heritageData.polygons);
            }
        })
        .catch((error) => {
          console.error(
            "Heritage data loading error:",
            error
          );
        });
    }

    // -----------------------------------------
    // MAP EVENTS
    // -----------------------------------------

    instance.on(
      "zoom",
      markerManager.updateMarkerVisibility
    );

    // Temporary Old Graveyard detailed-view detection.
// Later this will use the geographical Area boundaries.

const updateActiveArea = () => {
  if (!heritageData) {
    setActiveArea(null);
    return;
  }

  const zoom = instance.getZoom();

  // Only show Area context in detailed view.
  if (zoom < 17) {
    setActiveArea(null);
    return;
  }

  const center = instance.getCenter();

  const point: [number, number] = [
    center.lng,
    center.lat,
  ];

  // Find the Area containing the map centre.
  const matchingPolygon = heritageData.polygons.find(
    (polygon) =>
      pointInHeritagePolygon(
        point,
        polygon.geometry
      )
  );

  if (!matchingPolygon) {
    setActiveArea(null);
    return;
  }

  setActiveArea({
    id: matchingPolygon.id,
    name: matchingPolygon.name,
    description: matchingPolygon.description,
    kind: "area",
  });
};

instance.on("moveend", updateActiveArea);

    // Restore custom layers after style changes.
    instance.on("style.load", () => {
      if (!heritageData) return;

      addOldGraveyardOrtho(instance);
      if (heritageData) {
        addHeritagePolygons(instance, heritageData.polygons);
        }

      markerManager.updateMarkerVisibility();
    });

    // -----------------------------------------
    // CLEANUP
    // -----------------------------------------

    return () => {

        markerManager.destroy();

        instance.off("moveend", updateActiveArea);

        instance.remove();
        map.current = null;
        };
  }, []);

  // -----------------------------------------
  // SATELLITE / STREET SWITCHER
  // -----------------------------------------

  function changeMapView(view: MapView) {
    if (!map.current || view === mapView) return;

    map.current.setStyle(
      view === "satellite"
        ? SATELLITE_STYLE
        : STREET_STYLE
    );

    setMapView(view);
  }

  function openAreaInformation() {
  if (!activeArea) return;

  setSelectedHeritage(activeArea);
}

  // -----------------------------------------
  // MAP INTERFACE
  // -----------------------------------------

  return (
    <main className="relative h-[100dvh] w-full overflow-hidden">

      {/* MAP */}

      <div
        ref={mapContainer}
        className="absolute inset-0 h-full w-full"
        aria-label="Interactive map of Kilmacanogue"
      />

      {/* KH BRANDING */}

      <div className="absolute top-4 left-4 z-10 rounded-lg bg-[#355E4C] px-5 py-3 text-white shadow-lg">
        <h1 className="font-serif text-lg font-semibold">
          Kilmacanogue Heritage
        </h1>

        <p className="text-xs opacity-80">
          Explore our local heritage
        </p>
      </div>

      {/* DETAILED AREA INFORMATION */}

{/* DETAILED AREA INFORMATION BUTTON */}

{activeArea && (
  <div className="absolute top-24 left-4 z-10">
    <button
      type="button"
      onClick={openAreaInformation}
      className="rounded-lg bg-[#355E4C] px-4 py-3 text-sm font-medium text-white shadow-lg"
    >
      ⓘ {activeArea.name}
    </button>
  </div>
)}

      {/* MAP LAYER SWITCHER */}

      <div className="absolute bottom-8 left-4 z-10 rounded-lg bg-white p-1 shadow-lg">

        <div
          className="flex gap-1"
          role="group"
          aria-label="Map display"
        >

          <button
            type="button"
            onClick={() =>
              changeMapView("satellite")
            }
            aria-pressed={
              mapView === "satellite"
            }
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              mapView === "satellite"
                ? "bg-[#355E4C] text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            Satellite
          </button>

          <button
            type="button"
            onClick={() =>
              changeMapView("street")
            }
            aria-pressed={
              mapView === "street"
            }
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              mapView === "street"
                ? "bg-[#355E4C] text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            Street
          </button>

        </div>
      </div>
      <HeritageInfoPanel
  selection={selectedHeritage}
  onClose={() => setSelectedHeritage(null)}
  onExplore={(id) => {
    const instance = map.current;

    if (!instance) return;

    instance.flyTo({
      zoom: 18,
      speed: 0.8,
      essential: true,
    });

    setSelectedHeritage(null);
  }}
/>
    </main>
  );
}