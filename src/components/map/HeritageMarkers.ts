import * as maplibregl from "maplibre-gl";

import type { HeritageMapData } from "@/lib/heritage";

import { createHeritagePopup } from "./HeritagePopups";

type MarkerRecord = {
  marker: maplibregl.Marker;
  kind: "area" | "asset" | "detailed-asset";
  areaId?: string;
  pinMaxZoom?: number;
};

export function createHeritageMarkerManager(
  map: maplibregl.Map
) {
  let heritageData: HeritageMapData | null = null;

  const markers: MarkerRecord[] = [];

  // -----------------------------------------
  // COMMUNITY MAP MARKERS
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
          createHeritagePopup(
            item.name,
            item.description
          )
        )
        .addTo(map);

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
  }

  // -----------------------------------------
  // DETAILED ASSET MARKERS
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
          createHeritagePopup(
            asset.name,
            asset.description
          )
        )
        .addTo(map);

      marker.getElement().style.display = "none";

      markers.push({
        marker,
        kind: "detailed-asset",
        areaId: asset.areaId,
      });
    }
  }

  // -----------------------------------------
  // MARKER VISIBILITY
  // -----------------------------------------

  function updateMarkerVisibility() {
    if (!heritageData) return;

    const zoom = map.getZoom();

    for (const item of markers) {
      const element = item.marker.getElement();

      // Detailed assets appear at zoom 17+.
      if (item.kind === "detailed-asset") {
        element.style.display =
          zoom >= 17 ? "" : "none";

        continue;
      }

      // Standalone assets remain visible.
      if (item.kind === "asset") {
        element.style.display = "";
        continue;
      }

      // Area markers transition to polygons.
      const polygon = heritageData.polygons.find(
        (p) => p.id === item.areaId
      );

      // Keep the pin if no polygon exists.
      if (!polygon) {
        element.style.display = "";
        continue;
      }

      const transitionZoom = Math.max(
        polygon.minPolygonZoom,
        item.pinMaxZoom ?? polygon.minPolygonZoom
      );

      element.style.display =
        zoom >= transitionZoom ? "none" : "";
    }
  }

  // -----------------------------------------
  // INITIALISE MARKERS
  // -----------------------------------------

  function setData(data: HeritageMapData) {
    // Remove existing markers before rebuilding.
    clearMarkers();

    heritageData = data;

    createMarkers(data);
    createDetailedAssetMarkers(data);

    updateMarkerVisibility();
  }

  // -----------------------------------------
  // CLEANUP
  // -----------------------------------------

  function clearMarkers() {
    for (const item of markers) {
      item.marker.remove();
    }

    markers.length = 0;
  }

  function destroy() {
    clearMarkers();
    heritageData = null;
  }

  return {
    setData,
    updateMarkerVisibility,
    destroy,
  };
}