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

  Summary?: string;
  Story?: string;
  StoryFile?: string;
}

export interface HeritageAsset {
  AssetID: string;
  AssetName: string;
  TypeID: string;
  AreaID: string;
  Description: string;
  Status: string;

  Summary?: string;
  Story?: string;
  StoryFile?: string;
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

// Individual assets belonging to detailed Areas.

export interface HeritageDetailedAsset {
  id: string;
  areaId: string;

  name: string;
  description: string;

  typeId: string;

  coordinates: Coordinates;

  summary?: string;
  story?: string;
  storyFile?: string;
}

export interface HeritageMapData {
  // Community map markers
  items: HeritageMapItem[];

  // Area boundaries
  polygons: HeritageMapPolygon[];

  // Individual assets within Areas
  detailedAssets: HeritageDetailedAsset[];
}

// --------------------------------------------
// HELPERS
// --------------------------------------------

// --------------------------------------------
// CATALOGUE PUBLICATION STATUS
// --------------------------------------------

function isVisibleStatus(
  status: string | undefined
): boolean {
  if (!status) return false;

  const normalizedStatus = status.trim().toLowerCase();

  if (process.env.NODE_ENV === "development") {
    return [
      "draft",
      "testing",
      "published",
    ].includes(normalizedStatus);
  }

  return normalizedStatus === "published";
}

function parseZoom(
  value: string | undefined,
  fallback: number
): number {
  if (
    value === undefined ||
    value.trim() === ""
  ) {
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
  if (!Array.isArray(coordinates)) {
    return false;
  }

  if (coordinates.length < 2) {
    return false;
  }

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
    detailedLocationsResponse,
  ] = await Promise.all([
    fetch("/data/dev/areas.json"),
    fetch("/data/dev/assets.json"),
    fetch("/data/dev/community_locations.geojson"),
    fetch("/data/dev/heritage_areas.geojson"),
    fetch("/data/dev/detailed_asset_locations.geojson"),
  ]);

  if (
    !areasResponse.ok ||
    !assetsResponse.ok ||
    !locationsResponse.ok ||
    !polygonsResponse.ok ||
    !detailedLocationsResponse.ok
  ) {
    throw new Error(
      "Unable to load heritage catalogue or geography"
    );
  }

  // ------------------------------------------
  // READ EXCEL RECORDS
  // ------------------------------------------

  const areas: HeritageArea[] =
    await areasResponse.json();

  const assets: HeritageAsset[] =
    await assetsResponse.json();

  // ------------------------------------------
  // READ QGIS RECORDS
  // ------------------------------------------

  const locations:
    HeritageFeatureCollection<HeritageLocation> =
    await locationsResponse.json();

  const boundaries:
    HeritageFeatureCollection<HeritagePolygon> =
    await polygonsResponse.json();

  const detailedLocations:
    HeritageFeatureCollection<HeritageLocation> =
    await detailedLocationsResponse.json();

  // ------------------------------------------
  // CREATE CATALOGUE LOOKUPS
  // ------------------------------------------

  const areaLookup = new Map(
    areas
      .filter((area) => isVisibleStatus(area.Status))
      .map((area) => [area.AreaID, area])
  );

  const assetLookup = new Map(
    assets
      .filter((asset) => {
        // Asset must have an eligible publication status.
        if (!isVisibleStatus(asset.Status)) {
          return false;
        }

        // Standalone assets have no parent Area.
        if (!asset.AreaID) {
          return true;
        }

        // Assets inside Areas require a visible parent Area.
        return areaLookup.has(asset.AreaID);
      })
      .map((asset) => [asset.AssetID, asset])
  );

  // ------------------------------------------
  // PROCESS COMMUNITY MAP LOCATIONS
  // ------------------------------------------

  const items: HeritageMapItem[] = [];

  for (const feature of locations.features ?? []) {
    if (feature.geometry?.type !== "Point") {
      continue;
    }

    const coordinates =
      feature.geometry.coordinates;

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

  // ------------------------------------------
  // PROCESS DETAILED ASSET LOCATIONS
  // ------------------------------------------

  const detailedAssets: HeritageDetailedAsset[] = [];

  for (
    const feature of detailedLocations.features ?? []
  ) {
    if (feature.geometry?.type !== "Point") {
      continue;
    }

    const coordinates =
      feature.geometry.coordinates;

    if (!validCoordinates(coordinates)) {
      continue;
    }

    const { AssetID, AreaID } =
      feature.properties ?? {};

    // Detailed assets require both IDs.

    if (!AssetID || !AreaID) {
      continue;
    }

    const asset = assetLookup.get(AssetID);
    const area = areaLookup.get(AreaID);

    // Both catalogue records must exist.

    if (!asset || !area) {
      continue;
    }

    // The asset must belong to the Area
    // specified by the QGIS feature.

    if (asset.AreaID !== AreaID) {
      console.warn(
        "Detailed asset AreaID mismatch:",
        AssetID,
        AreaID
      );

      continue;
    }

    detailedAssets.push({
      id: asset.AssetID,
      areaId: area.AreaID,

      name: asset.AssetName,
      description: asset.Description,

      typeId: asset.TypeID,

      coordinates,

      summary: asset.Summary,
      story: asset.Story,
      storyFile: asset.StoryFile,
    });
  }

  // ------------------------------------------
  // RETURN COMPLETE MAP DATA
  // ------------------------------------------

  return {
    items,
    polygons,
    detailedAssets,
  };
}

// --------------------------------------------
// BACKWARD-COMPATIBLE MARKER LOADER
// --------------------------------------------

export async function loadHeritageMapItems():
  Promise<HeritageMapItem[]> {

  const data = await loadHeritageMapData();

  return data.items;
}

// --------------------------------------------
// GEOGRAPHICAL AREA DETECTION
// --------------------------------------------

// Determine whether a point is inside a ring.
// Uses the ray-casting algorithm.

function pointInRing(
  point: Coordinates,
  ring: number[][]
): boolean {
  const [x, y] = point;

  let inside = false;

  for (
    let i = 0, j = ring.length - 1;
    i < ring.length;
    j = i++
  ) {
    const xi = ring[i][0];
    const yi = ring[i][1];

    const xj = ring[j][0];
    const yj = ring[j][1];

    const intersects =
      yi > y !== yj > y &&
      x <
        ((xj - xi) * (y - yi)) /
          (yj - yi) +
          xi;

    if (intersects) {
      inside = !inside;
    }
  }

  return inside;
}

// Supports Polygon and MultiPolygon geometry,
// including interior holes.

export function pointInHeritagePolygon(
  point: Coordinates,
  geometry: HeritagePolygon["geometry"]
): boolean {

  const polygons =
    geometry.type === "Polygon"
      ? [geometry.coordinates as number[][][]]
      : geometry.coordinates as number[][][][];

  for (const polygon of polygons) {
    if (!polygon.length) continue;

    // Point must be inside the exterior ring.
    if (!pointInRing(point, polygon[0])) {
      continue;
    }

    // Point must not be inside a hole.
    const insideHole = polygon
      .slice(1)
      .some((ring) => pointInRing(point, ring));

    if (!insideHole) {
      return true;
    }
  }

  return false;
}