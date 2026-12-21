import * as maplibregl from "maplibre-gl";

export function createHeritagePopup(
  name: string,
  description: string
): maplibregl.Popup {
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