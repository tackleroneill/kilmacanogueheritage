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

    const content = document.createElement("div");

    const title = document.createElement("strong");
    title.textContent =
      properties?.AreaName || "Heritage Area";

    const description = document.createElement("p");
    description.textContent =
      properties?.Description || "";

    content.append(title, description);

    new maplibregl.Popup({
      offset: 10,
    })
      .setLngLat(event.lngLat)
      .setDOMContent(content)
      .addTo(map);
  };

  map.on("click", handleClick);

  // Return a cleanup function.
  return () => {
    map.off("click", handleClick);
  };
}