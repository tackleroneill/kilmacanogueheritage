import * as maplibregl from "maplibre-gl";

export function addOldGraveyardOrtho(
  map: maplibregl.Map
) {
  if (!map.getStyle()) return;

  const sourceId = "kh-old-graveyard-ortho";
  const layerId = "kh-old-graveyard-ortho-layer";

  // Prevent duplicate sources.
  if (map.getSource(sourceId)) return;

  map.addSource(sourceId, {
    type: "raster",

    tiles: [
      "/data/dev/ortho/old-graveyard/{z}/{x}/{y}.png",
    ],

    tileSize: 256,
    minzoom: 16,
    maxzoom: 20,
  });

  map.addLayer({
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