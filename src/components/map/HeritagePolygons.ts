import * as maplibregl from "maplibre-gl";
import type { FeatureCollection, Geometry } from "geojson";

import type { HeritageMapPolygon } from "@/lib/heritage";

export function addHeritagePolygons(
  map: maplibregl.Map,
  polygons: HeritageMapPolygon[]
) {
  if (!map.getStyle()) return;

  for (const polygon of polygons) {
    const sourceId = `kh-area-${polygon.id}`;
    const fillId = `${sourceId}-fill`;
    const outlineId = `${sourceId}-outline`;

    // Avoid duplicate sources.
    if (map.getSource(sourceId)) continue;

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

    map.addSource(sourceId, {
      type: "geojson",
      data: featureCollection,
    });

    // Shaded polygon.
    map.addLayer({
      id: fillId,
      type: "fill",
      source: sourceId,

      minzoom: polygon.minPolygonZoom,

      paint: {
        "fill-color": "#355E4C",
        "fill-opacity": 0.28,
      },
    });

    // Polygon boundary.
    map.addLayer({
      id: outlineId,
      type: "line",
      source: sourceId,

      minzoom: polygon.minPolygonZoom,

      paint: {
        "line-color": "#355E4C",
        "line-width": 2,
      },
    });
  }
}

export function registerHeritagePolygonClicks(
  map: maplibregl.Map,
  getPolygons: () => HeritageMapPolygon[]
): () => void {

  const handleClick = (
    event: maplibregl.MapMouseEvent
  ) => {
    const polygons = getPolygons();

    if (polygons.length === 0) return;

    const fillLayers = polygons
      .map((polygon) => `kh-area-${polygon.id}-fill`)
      .filter((id) => Boolean(map.getLayer(id)));

    if (fillLayers.length === 0) return;

    const features = map.queryRenderedFeatures(
      event.point,
      { layers: fillLayers }
    );

    if (features.length === 0) return;

    const properties = features[0].properties;

    const areaId = properties?.AreaID;

    const area = polygons.find(
      (polygon) => polygon.id === areaId
    );

    if (!area) return;

    // -----------------------------------------
    // BUILD AREA POPUP
    // -----------------------------------------

    const content = document.createElement("div");

    content.style.fontFamily = "sans-serif";
    content.style.minWidth = "180px";

    const title = document.createElement("strong");
    title.textContent = area.name;

    const description = document.createElement("p");
    description.textContent = area.description || "";

    // -----------------------------------------
    // EXPLORE AREA BUTTON
    // -----------------------------------------

    const exploreButton = document.createElement("button");

    exploreButton.type = "button";
    exploreButton.textContent = `Explore ${area.name}`;

    exploreButton.style.backgroundColor = "#355E4C";
    exploreButton.style.color = "#FFFFFF";
    exploreButton.style.border = "none";
    exploreButton.style.borderRadius = "6px";
    exploreButton.style.padding = "9px 12px";
    exploreButton.style.marginTop = "8px";
    exploreButton.style.cursor = "pointer";
    exploreButton.style.width = "100%";

    // -----------------------------------------
    // CREATE POPUP
    // -----------------------------------------

    const popup = new maplibregl.Popup({
      offset: 10,
    })
      .setLngLat(event.lngLat)
      .setDOMContent(content)
      .addTo(map);

    // -----------------------------------------
    // EXPLORE ACTION
    // -----------------------------------------

    exploreButton.addEventListener("click", () => {

      // Close the popup.
      popup.remove();

      // Smoothly move into the detailed Area.
      map.flyTo({
        center: event.lngLat,
        zoom: 18,
        speed: 0.8,
        essential: true,
      });

    });

    content.append(
      title,
      description,
      exploreButton
    );
  };

  map.on("click", handleClick);

  // Clean up event listener.
  return () => {
    map.off("click", handleClick);
  };
}
