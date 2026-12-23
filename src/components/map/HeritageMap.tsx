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

import MapNavigation from "./MapNavigation";
import MapSearch from "./MapSearch";


// -----------------------------------------
// MAP STYLES
// -----------------------------------------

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

  // Home view calculated from Heritage Area boundaries.
  const homeBounds = useRef<maplibregl.LngLatBounds | null>(null);

    const [activeArea, setActiveArea] =
  useState<HeritageSelection | null>(null);

const [selectedHeritage, setSelectedHeritage] =
  useState<HeritageSelection | null>(null);

  const heritageDataRef = useRef<HeritageMapData | null>(null);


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
      },
      () => {
        setSelectedHeritage(null);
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
    // CALCULATE HERITAGE HOME BOUNDS
    // -----------------------------------------

    function calculateHomeBounds(data: HeritageMapData) {
      const bounds = new maplibregl.LngLatBounds();

      let hasCoordinates = false;

      for (const polygon of data.polygons) {
        const geometry = polygon.geometry;

        // Normalise Polygon and MultiPolygon
        // into a consistent collection of rings.
        const rings: number[][][] =
          geometry.type === "Polygon"
            ? (geometry.coordinates as number[][][])
            : (geometry.coordinates as number[][][][]).flat();

        for (const ring of rings) {
          for (const coordinate of ring) {
            const [longitude, latitude] = coordinate;

            if (
              !Number.isFinite(longitude) ||
              !Number.isFinite(latitude)
            ) {
              continue;
            }

            bounds.extend([longitude, latitude]);
            hasCoordinates = true;
          }
        }
      }

      homeBounds.current = hasCoordinates ? bounds : null;
    }


    // -----------------------------------------
    // LOAD HERITAGE DATA
    // -----------------------------------------

    if (process.env.NODE_ENV === "development") {
      loadHeritageMapData()
        .then((data) => {
          if (map.current !== instance) return;

          heritageData = data;
          heritageDataRef.current = data;

          // Calculate the combined extent of eligible Heritage Areas.
          calculateHomeBounds(data);

          // Automatically frame the available Heritage Areas.
          if (homeBounds.current) {
            const isMobile = window.innerWidth < 768;

            instance.fitBounds(homeBounds.current, {
              padding: isMobile ? 60 : 100,
              maxZoom: 16.5,
              duration: 1200,
              essential: true,
            });
          }

updateActiveArea();

          // Community and detailed markers.
          markerManager.setData(data);

          // Orthomosaic follows the Old Graveyard's
          // catalogue-defined transition zoom.
          const oldGraveyard = data.polygons.find(
            (polygon) => polygon.id === "AREA-001"
          );

          if (oldGraveyard) {
            addOldGraveyardOrtho(
              instance,
              oldGraveyard.minPolygonZoom
            );
          }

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

      const oldGraveyard = heritageData.polygons.find(
        (polygon) => polygon.id === "AREA-001"
      );

      if (oldGraveyard) {
        addOldGraveyardOrtho(
          instance,
          oldGraveyard.minPolygonZoom
        );
      }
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
  // RESET MAP TO HERITAGE HOME VIEW
  // -----------------------------------------

  function resetMap() {
    const instance = map.current;

    if (!instance) return;

    // Close any open information panels.
    setSelectedHeritage(null);
    setActiveArea(null);

    // Return to the calculated Heritage Area extent.
    if (homeBounds.current) {
      const isMobile = window.innerWidth < 768;

      instance.fitBounds(homeBounds.current, {
        padding: isMobile ? 60 : 100,
        maxZoom: 16.5,
        duration: 1200,
        essential: true,
      });

      return;
    }

    // Fallback if Heritage Area data is unavailable.
    instance.flyTo({
      center: [-6.133, 53.169],
      zoom: 14,
      speed: 0.8,
      essential: true,
    });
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

      {/* MAP NAVIGATION */}

      <MapNavigation onResetMap={resetMap} />

      {/* MAP SEARCH */}

      <MapSearch />

      <HeritageInfoPanel
        selection={selectedHeritage}
        onClose={() => setSelectedHeritage(null)}
        onExplore={(id) => {
        const instance = map.current;
        const data = heritageDataRef.current;

        if (!instance || !data) return;

        const area = data.items.find(
          (item) =>
            item.kind === "area" &&
            item.id === id
        );

        if (!area) return;

        setSelectedHeritage(null);

        instance.flyTo({
          center: area.coordinates,
          zoom: 18,
          speed: 0.8,
          essential: true,
        });
      }}
      />
          </main>
        );
}