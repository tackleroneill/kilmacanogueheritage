"use client";

import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import type { FeatureCollection, Geometry } from "geojson";
import "maplibre-gl/dist/maplibre-gl.css";

import {
  loadHeritageMapData,
  type HeritageMapData,
} from "@/lib/heritage";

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

  const [mapView, setMapView] =
    useState<MapView>("satellite");

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    maplibregl.setWorkerUrl("/maplibre-gl-worker.mjs");

    const instance = new maplibregl.Map({
      container: mapContainer.current,
      style: SATELLITE_STYLE,
      center: [-6.133, 53.169],
      zoom: 14,
      attributionControl: false,
    });

    map.current = instance;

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

// Keep attribution collapsed until opened by the visitor.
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

    const markers: {
        marker: maplibregl.Marker;
        kind: "area" | "asset" | "detailed-asset";
        areaId?: string;
        pinMaxZoom?: number;
        }[] = [];

    // Create a safe popup.
    function createPopup(
      name: string,
      description: string
    ) {
      const content = document.createElement("div");

      content.style.fontFamily = "sans-serif";

      const title = document.createElement("strong");
      title.textContent = name;

      const text = document.createElement("p");
      text.textContent = description || "";

      content.append(title, text);

      return new maplibregl.Popup({
        offset: 15,
      }).setDOMContent(content);
    }

    // -----------------------------------------
    // CREATE MARKERS
    // -----------------------------------------

    function createMarkers(data: HeritageMapData) {
      for (const item of data.items) {
        const marker = new maplibregl.Marker({
          color:
            item.kind === "area"
              ? "#355E4C"
              : "#B7791F",
        })
          .setLngLat(item.coordinates)
          .setPopup(
            createPopup(item.name, item.description)
          )
          .addTo(instance);

        markers.push({
          marker,
          kind: item.kind,
          areaId:
            item.kind === "area"
              ? item.id
              : undefined,
          pinMaxZoom: item.pinMaxZoom,
        });
      }

      updateMarkerVisibility();
    }

    // -----------------------------------------
// DETAILED HERITAGE ASSET MARKERS
// -----------------------------------------

function createDetailedAssetMarkers(
  data: HeritageMapData
) {
  for (const asset of data.detailedAssets) {
    const marker = new maplibregl.Marker({
      color: "#8B4513",
      scale: 0.75,
    })
      .setLngLat(asset.coordinates)
      .setPopup(
        createPopup(
          asset.name,
          asset.description
        )
      )
      .addTo(instance);

    // Hide until the visitor zooms in.
    marker.getElement().style.display = "none";

    markers.push({
      marker,
      kind: "detailed-asset",
      areaId: asset.areaId,
    });
  }

  updateMarkerVisibility();
}

    // -----------------------------------------
    // CONTROL AREA PIN VISIBILITY
    // -----------------------------------------

    function updateMarkerVisibility() {
      if (!heritageData) return;

      const zoom = instance.getZoom();

      for (const item of markers) {
            // Detailed assets appear only at close zoom.
            if (item.kind === "detailed-asset") {
            item.marker.getElement().style.display =
                zoom >= 17 ? "" : "none";

            continue;
            }

        if (item.kind === "asset") {
          item.marker.getElement().style.display = "";
          continue;
        }

        const polygon = heritageData.polygons.find(
          (p) => p.id === item.areaId
        );

        // If no polygon exists, keep the Area pin.
        if (!polygon) {
          item.marker.getElement().style.display = "";
          continue;
        }

        const transitionZoom = Math.max(
          polygon.minPolygonZoom,
          item.pinMaxZoom ?? polygon.minPolygonZoom
        );

        item.marker.getElement().style.display =
          zoom >= transitionZoom ? "none" : "";
      }
    }

    // -----------------------------------------
    // ADD HERITAGE POLYGONS
    // -----------------------------------------

    function addHeritagePolygons() {

      if (!heritageData || !instance.getStyle()) {
            return;
            }

      for (const polygon of heritageData.polygons) {
        const sourceId = `kh-area-${polygon.id}`;
        const fillId = `${sourceId}-fill`;
        const outlineId = `${sourceId}-outline`;

        // Prevent duplicate sources and layers.
        if (instance.getSource(sourceId)) {
          continue;
        }

        const featureCollection: FeatureCollection = {
          type: "FeatureCollection",
          features: [
            {
              type: "Feature",
              properties: {
                AreaID: polygon.id,
                AreaName: polygon.name,
                Description: polygon.description,
              },
              geometry: polygon.geometry as Geometry,
            },
          ],
        };

        instance.addSource(sourceId, {
          type: "geojson",
          data: featureCollection,
        });

        // Shaded polygon.
        instance.addLayer({
          id: fillId,
          type: "fill",
          source: sourceId,

          paint: {
            "fill-color": "#355E4C",
            "fill-opacity": 0.28,
          },

          minzoom: polygon.minPolygonZoom,
        });

        // Polygon boundary.
        instance.addLayer({
          id: outlineId,
          type: "line",
          source: sourceId,

          paint: {
            "line-color": "#355E4C",
            "line-width": 2,
          },

          minzoom: polygon.minPolygonZoom,
        });
      }
    }

    // -----------------------------------------
// OLD GRAVEYARD ORTHOMOSAIC
// -----------------------------------------

function addOldGraveyardOrtho() {
  if (!instance.getStyle()) return;

  const sourceId = "kh-old-graveyard-ortho";
  const layerId = "kh-old-graveyard-ortho-layer";

  // Avoid duplicate layers.
  if (instance.getSource(sourceId)) return;

  instance.addSource(sourceId, {
    type: "raster",

    tiles: [
      "/data/dev/ortho/old-graveyard/{z}/{x}/{y}.png",
    ],

    tileSize: 256,
    minzoom: 16,
    maxzoom: 20,
  });

  instance.addLayer({
    id: layerId,
    type: "raster",
    source: sourceId,

    minzoom: 16,

    paint: {
      "raster-opacity": 1,
      "raster-fade-duration": 0,
    },
  });
}


    // -----------------------------------------
    // CLICKABLE POLYGONS
    // -----------------------------------------

    instance.on("click", (event) => {
      if (!heritageData) return;

      const fillLayers = heritageData.polygons
        .map((polygon) => `kh-area-${polygon.id}-fill`)
        .filter((id) => Boolean(instance.getLayer(id)));

      if (fillLayers.length === 0) return;

      const features = instance.queryRenderedFeatures(
        event.point,
        { layers: fillLayers }
      );

      if (features.length === 0) return;

      const properties = features[0].properties;

      new maplibregl.Popup({
        offset: 10,
      })
        .setLngLat(event.lngLat)
        .setDOMContent(
          (() => {
            const content = document.createElement("div");

            const title = document.createElement("strong");
            title.textContent =
              properties?.AreaName || "Heritage Area";

            const description = document.createElement("p");
            description.textContent =
              properties?.Description || "";

            content.append(title, description);

            return content;
          })()
        )
        .addTo(instance);
    });

    // -----------------------------------------
// LOAD CATALOGUE AND GEOGRAPHY
// -----------------------------------------

if (process.env.NODE_ENV === "development") {
  loadHeritageMapData()
    .then((data) => {
      if (map.current !== instance) return;

      heritageData = data;

      // Create the map markers.
      createMarkers(data);
      createDetailedAssetMarkers(data);

      //Add graveyard ortho
      addOldGraveyardOrtho();

      // Register polygons using the current map style.
      addHeritagePolygons();

      // Apply the correct pin visibility.
      updateMarkerVisibility();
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

    instance.on("zoom", updateMarkerVisibility);

    // Recreate polygons after changing map style.
    instance.on("style.load", () => {
        addOldGraveyardOrtho();
        addHeritagePolygons();
    });

    // -----------------------------------------
    // CLEANUP
    // -----------------------------------------

    return () => {
      markers.forEach(({ marker }) => marker.remove());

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