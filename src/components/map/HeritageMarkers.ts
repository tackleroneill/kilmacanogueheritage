import * as maplibregl from "maplibre-gl";

import type { HeritageMapData } from "@/lib/heritage";
import type { HeritageSelection } from "@/components/heritage/HeritageInfoPanel";

type MarkerRecord = {
  marker: maplibregl.Marker;
  kind: "area" | "asset" | "detailed-asset";
  areaId?: string;
};

export function createHeritageMarkerManager(
  map: maplibregl.Map,
  onSelect: (selection: HeritageSelection) => void,
  onExplore: () => void
) {
  let heritageData: HeritageMapData | null = null;

  const markers: MarkerRecord[] = [];
  const cleanupInteractions: Array<() => void> = [];

  let activePreview: maplibregl.Popup | null = null;

  const HOVER_DELAY = 700;
  const CLOSE_DELAY = 250;

  // -----------------------------------------
  // PREVIEW MANAGEMENT
  // -----------------------------------------

  function closePreview() {
    activePreview?.remove();
    activePreview = null;
  }

  // -----------------------------------------
  // MARKER INTERACTIONS
  // -----------------------------------------

  function attachInteractions(
    marker: maplibregl.Marker,
    selection: HeritageSelection,
    isArea: boolean
  ) {
    const element = marker.getElement();

    const content = document.createElement("div");
    content.style.fontFamily = "sans-serif";
    content.style.minWidth = "180px";

    const title = document.createElement("strong");
    title.textContent = selection.name;

    const description = document.createElement("p");
    description.textContent = selection.description || "";

    content.append(title, description);

    const popup = new maplibregl.Popup({
      offset: 20,
      closeButton: false,
      closeOnClick: false,
    })
      .setLngLat(marker.getLngLat())
      .setDOMContent(content);

    // Area previews include Explore Further.
    if (isArea) {
      const exploreButton = document.createElement("button");

      exploreButton.type = "button";
      exploreButton.textContent = "Explore Further";

      Object.assign(exploreButton.style, {
        backgroundColor: "#355E4C",
        color: "#FFFFFF",
        border: "none",
        borderRadius: "6px",
        padding: "9px 12px",
        marginTop: "8px",
        width: "100%",
        cursor: "pointer",
      });

      exploreButton.addEventListener("click", (event) => {
        event.stopPropagation();

        closePreview();

        // Close any open information panel.
        onExplore();

        // Zoom into the selected Area.
        map.flyTo({
          center: marker.getLngLat(),
          zoom: 18,
          speed: 0.8,
          essential: true,
        });
      });

      content.append(exploreButton);
    }

    let hoverTimer: ReturnType<typeof setTimeout> | null = null;
    let closeTimer: ReturnType<typeof setTimeout> | null = null;

    function cancelHover() {
      if (hoverTimer !== null) {
        clearTimeout(hoverTimer);
        hoverTimer = null;
      }
    }

    function cancelClose() {
      if (closeTimer !== null) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
    }

    function scheduleClose() {
      cancelClose();

      closeTimer = setTimeout(() => {
        if (activePreview === popup) {
          closePreview();
        }

        closeTimer = null;
      }, CLOSE_DELAY);
    }

    // -----------------------------------------
    // DESKTOP HOVER
    // -----------------------------------------

    function handleMouseEnter() {
      if (
        !window.matchMedia(
          "(hover: hover) and (pointer: fine)"
        ).matches
      ) {
        return;
      }

      cancelHover();
      cancelClose();

      hoverTimer = setTimeout(() => {
        closePreview();

        popup.addTo(map);
        activePreview = popup;

        hoverTimer = null;
      }, HOVER_DELAY);
    }

    function handleMouseLeave() {
      cancelHover();
      scheduleClose();
    }

    element.addEventListener(
      "mouseenter",
      handleMouseEnter
    );

    element.addEventListener(
      "mouseleave",
      handleMouseLeave
    );

    content.addEventListener("mouseenter", cancelClose);
    content.addEventListener("mouseleave", scheduleClose);

    // -----------------------------------------
    // CLICK / TAP
    // -----------------------------------------

    function handleClick(event: MouseEvent) {
      event.stopPropagation();

      cancelHover();
      cancelClose();
      closePreview();

      // Open the shared information panel.
      onSelect(selection);
    }

    element.addEventListener("click", handleClick);

    // Keyboard accessibility.
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.stopPropagation();

        cancelHover();
        cancelClose();
        closePreview();

        onSelect(selection);
      }
    }

    element.addEventListener("keydown", handleKeyDown);

    cleanupInteractions.push(() => {
      cancelHover();
      cancelClose();

      element.removeEventListener(
        "mouseenter",
        handleMouseEnter
      );

      element.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );

      element.removeEventListener("click", handleClick);
      element.removeEventListener("keydown", handleKeyDown);

      popup.remove();
    });
  }

  // -----------------------------------------
  // COMMUNITY MAP MARKERS
  // -----------------------------------------

  function createMarkers(data: HeritageMapData) {
    for (const item of data.items) {
      const isArea = item.kind === "area";

      let marker: maplibregl.Marker;

      if (isArea) {
        // Temporary Area destination marker.
        const element = document.createElement("button");

        element.type = "button";
        element.textContent = "A";

        element.setAttribute(
          "aria-label",
          `Explore ${item.name}`
        );

        Object.assign(element.style, {
          width: "42px",
          height: "42px",
          borderRadius: "12px",
          backgroundColor: "#355E4C",
          color: "#FFFFFF",
          border: "3px solid white",
          boxShadow: "0 3px 10px rgba(0,0,0,0.3)",
          fontSize: "18px",
          fontWeight: "bold",
          cursor: "pointer",
        });

        marker = new maplibregl.Marker({
          element,
          anchor: "bottom",
        })
          .setLngLat(item.coordinates)
          .addTo(map);
      } else {
        // Temporary Asset marker.
        // Bespoke icons will be introduced later.
        marker = new maplibregl.Marker({
          color: "#B7791F",
        })
          .setLngLat(item.coordinates)
          .addTo(map);
      }

      attachInteractions(
        marker,
        {
          id: item.id,
          name: item.name,
          description: item.description,
          kind: isArea ? "area" : "asset",
        },
        isArea
      );

      markers.push({
        marker,
        kind: item.kind,
        areaId: isArea ? item.id : undefined,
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
        .addTo(map);

      marker.getElement().style.display = "none";

      attachInteractions(
        marker,
        {
          id: asset.id,
          name: asset.name,
          description: asset.description,
          kind: "asset",
        },
        false
      );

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

    // Build a lookup of Area transition zoom levels.
    const areaZooms = new Map(
      heritageData.polygons.map((polygon) => [
        polygon.id,
        polygon.minPolygonZoom,
      ])
    );

    for (const item of markers) {
      const element = item.marker.getElement();

      // -----------------------------------------
      // DETAILED ASSETS
      // -----------------------------------------
      if (item.kind === "detailed-asset") {
        const transitionZoom = item.areaId
          ? areaZooms.get(item.areaId)
          : undefined;

        element.style.display =
          transitionZoom !== undefined &&
          zoom >= transitionZoom
            ? ""
            : "none";

        continue;
      }

      // -----------------------------------------
      // STANDALONE ASSETS
      // -----------------------------------------
      if (item.kind === "asset") {
        element.style.display = "";
        continue;
      }

      // -----------------------------------------
      // AREA DESTINATION PINS
      // -----------------------------------------
      const transitionZoom = item.areaId
        ? areaZooms.get(item.areaId)
        : undefined;

      // If no Area polygon exists, keep its pin
      // visible on the community map.
      if (transitionZoom === undefined) {
        element.style.display = "";
        continue;
      }

      element.style.display =
        zoom >= transitionZoom ? "none" : "";
    }
  }

  // -----------------------------------------
  // INITIALISE MARKERS
  // -----------------------------------------

  function setData(data: HeritageMapData) {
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
    closePreview();

    for (const cleanup of cleanupInteractions) {
      cleanup();
    }

    cleanupInteractions.length = 0;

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