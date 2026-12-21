// ============================================
// KILMACANOGUE HERITAGE
// Catalogue and geographical data loader
// ============================================

// --------------------------------------------
// EXCEL CATALOGUE TYPES
// --------------------------------------------

export interface HeritageArea {
  AreaID: string;
  AreaName: string;
  Description: string;
  Status: string;

  MinPolygonZoom: string;
  PinMaxZoom: string;

  DetailedMapType?: string;
  DetailedMapStatus?: string;
  DetailedMapSlug?: string;
}

export interface HeritageAsset {
  AssetID: string;
  AssetName: string;
  TypeID: string;
  AreaID: string;
  Description: string;
  Status: string;
}

// --------------------------------------------
// QGIS GEOGRAPHICAL TYPES
// --------------------------------------------

export type Coordinates = [number, number];

export interface HeritageLocation {
  type: "Feature";

  properties: {
    AssetID?: string | null;
    AreaID?: string | null;
  };

  geometry: {
    type: "Point";
    coordinates: Coordinates;
  };
}

export interface HeritagePolygon {
  type: "Feature";

  properties: {
    fid?: number;
    AreaID?: string | null;
  };

  geometry: {
    type: "Polygon" | "MultiPolygon";
    coordinates: number[][][] | number[][][][];
  };
}

export interface HeritageFeatureCollection<T> {
  type: "FeatureCollection";
  features: T[];
}

// --------------------------------------------
// WEBSITE MAP TYPES
// --------------------------------------------

export interface HeritageMapItem {
  id: string;
  name: string;
  description: string;

  kind: "area" | "asset";

  coordinates: Coordinates;

  typeId?: string;

  minPolygonZoom?: number;
  pinMaxZoom?: number;
}

export interface HeritageMapPolygon {
  id: string;
  name: string;
  description: string;

  minPolygonZoom: number;

  geometry: HeritagePolygon["geometry"];
}

export interface HeritageMapData {
  items: HeritageMapItem[];
  polygons: HeritageMapPolygon[];
}

// --------------------------------------------
// HELPERS
// --------------------------------------------

function parseZoom(
  value: string | undefined,
  fallback: number
): number {
  if (value === undefined || value.trim() === "") {
    return fallback;
  }

  const parsed = Number(value);

  return Number.isFinite(parsed) &&
    parsed >= 0 &&
    parsed <= 24
    ? parsed
    : fallback;
}

function validCoordinates(
  coordinates: unknown
): coordinates is Coordinates {
  if (!Array.isArray(coordinates)) return false;

  if (coordinates.length < 2) return false;

  const [longitude, latitude] = coordinates;

  return (
    typeof longitude === "number" &&
    typeof latitude === "number" &&
    Number.isFinite(longitude) &&
    Number.isFinite(latitude) &&
    longitude >= -180 &&
    longitude <= 180 &&
    latitude >= -90 &&
    latitude <= 90
  );
}

// --------------------------------------------
// MAIN HERITAGE DATA LOADER
// --------------------------------------------

export async function loadHeritageMapData():
  Promise<HeritageMapData> {

  // Load Excel and QGIS exports together.

  const [
    areasResponse,
    assetsResponse,
    locationsResponse,
    polygonsResponse,
  ] = await Promise.all([
    fetch("/data/dev/areas.json"),
    fetch("/data/dev/assets.json"),
    fetch("/data/dev/community_locations.geojson"),
    fetch("/data/dev/heritage_areas.geojson"),
  ]);

  if (
    !areasResponse.ok ||
    !assetsResponse.ok ||
    !locationsResponse.ok ||
    !polygonsResponse.ok
  ) {
    throw new Error(
      "Unable to load heritage catalogue or geography"
    );
  }

  // Read catalogue records.

  const areas: HeritageArea[] =
    await areasResponse.json();

  const assets: HeritageAsset[] =
    await assetsResponse.json();

  // Read geographical records.

  const locations: HeritageFeatureCollection<HeritageLocation> =
    await locationsResponse.json();

  const boundaries: HeritageFeatureCollection<HeritagePolygon> =
    await polygonsResponse.json();

  // ------------------------------------------
  // CREATE CATALOGUE LOOKUPS
  // ------------------------------------------

  const areaLookup = new Map(
    areas.map((area) => [area.AreaID, area])
  );

  const assetLookup = new Map(
    assets.map((asset) => [asset.AssetID, asset])
  );

  // ------------------------------------------
  // PROCESS COMMUNITY MAP LOCATIONS
  // ------------------------------------------

  const items: HeritageMapItem[] = [];

  for (const feature of locations.features ?? []) {
    if (feature.geometry?.type !== "Point") {
      continue;
    }

    const coordinates = feature.geometry.coordinates;

    if (!validCoordinates(coordinates)) {
      continue;
    }

    const { AssetID, AreaID } =
      feature.properties ?? {};

    // Area markers

    if (AreaID) {
      const area = areaLookup.get(AreaID);

      if (!area) continue;

      items.push({
        id: area.AreaID,
        name: area.AreaName,
        description: area.Description,

        kind: "area",
        coordinates,

        minPolygonZoom: parseZoom(
          area.MinPolygonZoom,
          16
        ),

        pinMaxZoom: parseZoom(
          area.PinMaxZoom,
          16
        ),
      });

      continue;
    }

    // Standalone asset markers

    if (AssetID) {
      const asset = assetLookup.get(AssetID);

      if (!asset) continue;

      // Assets belonging to Areas are not
      // displayed individually on the community map.

      if (asset.AreaID) continue;

      items.push({
        id: asset.AssetID,
        name: asset.AssetName,
        description: asset.Description,

        kind: "asset",
        typeId: asset.TypeID,
        coordinates,
      });
    }
  }

  // ------------------------------------------
  // PROCESS HERITAGE AREA POLYGONS
  // ------------------------------------------

  const polygons: HeritageMapPolygon[] = [];

  for (const feature of boundaries.features ?? []) {
    const areaId = feature.properties?.AreaID;

    if (!areaId) continue;

    const area = areaLookup.get(areaId);

    if (!area) continue;

    if (
      feature.geometry?.type !== "Polygon" &&
      feature.geometry?.type !== "MultiPolygon"
    ) {
      continue;
    }

    polygons.push({
      id: area.AreaID,
      name: area.AreaName,
      description: area.Description,

      minPolygonZoom: parseZoom(
        area.MinPolygonZoom,
        16
      ),

      geometry: feature.geometry,
    });
  }

  return {
    items,
    polygons,
  };
}

// --------------------------------------------
// BACKWARD-COMPATIBLE MARKER LOADER
// --------------------------------------------

// Keep this function so our existing page.tsx
// continues working until Step 33B.

export async function loadHeritageMapItems():
  Promise<HeritageMapItem[]> {

  const data = await loadHeritageMapData();

  return data.items;
}