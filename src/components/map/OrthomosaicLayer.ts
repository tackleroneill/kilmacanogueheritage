import * as maplibregl from "maplibre-gl";

export function addOldGraveyardOrtho(
  map: maplibregl.Map,
  minVisibleZoom: number = 17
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
    minzoom: 17,
    maxzoom: 20,

    // Old Graveyard orthomosaic geographical extent.
    // Coordinates are EPSG:4326.
    bounds: [
      -6.137228,
      53.167953,
      -6.135658,
      53.168700,
    ],
  });

  map.addLayer({
    id: layerId,
    type: "raster",
    source: sourceId,

    minzoom: minVisibleZoom,

    paint: {
      "raster-opacity": 1,
      "raster-fade-duration": 0,
    },
  });
}