"use client";

import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

type MapView = "satellite" | "street";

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

export default function MapPage() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);

  const [mapView, setMapView] = useState<MapView>("satellite");

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    // Required for MapLibre 6 in Next.js.
    maplibregl.setWorkerUrl("/maplibre-gl-worker.mjs");

    const instance = new maplibregl.Map({
      container: mapContainer.current,
      style: SATELLITE_STYLE,
      center: [-6.133, 53.169],
      zoom: 14,
      attributionControl: false,
    });

    map.current = instance;

    // Zoom and compass controls.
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

instance.on("load", () => {
  const attribution = document.querySelector(
    ".maplibregl-ctrl-attrib"
  );

  attribution?.classList.remove(
    "maplibregl-compact-show"
  );
});

    // Development-only catalogue markers.
// Never load fictional test records in production.
if (process.env.NODE_ENV === "development") {
  fetch("/data/dev/assets.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Unable to load development catalogue");
      }
      return response.json();
    })
    .then((assets: Array<{
      id: string;
      name: string;
      typeId: string;
      areaId: string;
      description: string;
      status: string;
    }>) => {
      if (!map.current || map.current !== instance) return;

      const bench = assets.find(
        (asset) => asset.id === "KH-A000002"
      );

      if (!bench) return;

      const popupContent = document.createElement("div");
      const title = document.createElement("strong");
      const description = document.createElement("p");

      title.textContent = bench.name;
      description.textContent = bench.description;

      popupContent.append(title, description);

      new maplibregl.Marker({
        color: "#B7791F",
      })
        .setLngLat([-6.131, 53.17]) // Temporary test position
        .setPopup(
          new maplibregl.Popup({ offset: 25 })
            .setDOMContent(popupContent)
        )
        .addTo(instance);
    })
    .catch((error) => {
      console.error("Catalogue loading error:", error);
    });
}

    // Temporary Old Graveyard marker.
    const popup = new maplibregl.Popup({
      offset: 25,
    }).setHTML(`
      <div style="font-family: sans-serif;">
        <strong>Old Graveyard</strong>
        <p>Kilmacanogue Heritage</p>
        <p>Detailed heritage map coming soon.</p>
      </div>
    `);

    new maplibregl.Marker({
      color: "#355E4C",
    })
      .setLngLat([-6.133, 53.169])
      .setPopup(popup)
      .addTo(instance);

    return () => {
      instance.remove();
      map.current = null;
    };
  }, []);

  function changeMapView(view: MapView) {
    if (!map.current || view === mapView) return;

    map.current.setStyle(
      view === "satellite" ? SATELLITE_STYLE : STREET_STYLE
    );

    setMapView(view);
  }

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

      {/* MAP LAYER SWITCHER */}
      <div className="absolute bottom-8 left-4 z-10 rounded-lg bg-white p-1 shadow-lg">
        <div
          className="flex gap-1"
          role="group"
          aria-label="Map display"
        >
          <button
            type="button"
            onClick={() => changeMapView("satellite")}
            aria-pressed={mapView === "satellite"}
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
            onClick={() => changeMapView("street")}
            aria-pressed={mapView === "street"}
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
    </main>
  );
}