"use client";

// ============================================
// KILMACANOGUE HERITAGE
// Shared Heritage Information Panel
// ============================================

// --------------------------------------------
// TYPES
// --------------------------------------------

export interface HeritageSelection {
  id: string;
  name: string;
  description: string;
  kind: "area" | "asset";
}

interface HeritageInfoPanelProps {
  selection: HeritageSelection | null;
  onClose: () => void;
  onExplore?: (id: string) => void;
  onViewDetails?: (id: string) => void;
}

// --------------------------------------------
// COMPONENT
// --------------------------------------------

export default function HeritageInfoPanel({
  selection,
  onClose,
  onExplore,
  onViewDetails,
}: HeritageInfoPanelProps) {
  if (!selection) return null;

  const isArea = selection.kind === "area";

  return (
    <>
      {/* -------------------------------------
          MOBILE BACKDROP
      ------------------------------------- */}

      <div
        className="absolute inset-0 z-20 bg-black/20 md:hidden"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* -------------------------------------
          HERITAGE INFORMATION PANEL
      ------------------------------------- */}

      <aside
        role="dialog"
        aria-modal={false}
        aria-label={`${selection.name} information`}
        className="
          absolute z-30

          bottom-0 left-0 right-0
          max-h-[75dvh]
          overflow-y-auto
          rounded-t-2xl
          bg-white text-gray-900
          shadow-2xl

          md:bottom-4
          md:top-20
          md:right-auto
          md:left-4
          md:w-96
          md:max-h-none
          md:rounded-xl

          animate-in
          slide-in-from-bottom
          md:slide-in-from-left
        "
      >
        <div className="p-5">

          {/* ---------------------------------
              HEADER
          --------------------------------- */}

          <div className="flex items-start justify-between gap-4">

            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-[#355E4C]">
                {isArea
                  ? "Heritage Area"
                  : "Heritage Asset"}
              </p>

              <h2 className="font-serif text-xl font-semibold">
                {selection.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close information panel"
              className="rounded-lg px-3 py-2 text-gray-600 hover:bg-gray-100"
            >
              ✕
            </button>

          </div>

          {/* ---------------------------------
              DESCRIPTION
          --------------------------------- */}

          <p className="mt-4 text-sm leading-relaxed text-gray-700">
            {selection.description}
          </p>

          {/* ---------------------------------
              ACTIONS
          --------------------------------- */}

          <div className="mt-6 flex flex-col gap-2">

            {/* AREA ACTION */}

            {isArea && onExplore && (
              <button
                type="button"
                onClick={() =>
                  onExplore(selection.id)
                }
                className="
                  rounded-lg
                  bg-[#355E4C]
                  px-4 py-3
                  text-sm font-semibold
                  text-white
                  hover:bg-[#294B3D]
                  transition-colors
                "
              >
                Explore {selection.name}
              </button>
            )}

            {/* ASSET ACTION */}

            {!isArea && onViewDetails && (
              <button
                type="button"
                onClick={() =>
                  onViewDetails(selection.id)
                }
                className="
                  rounded-lg
                  bg-[#355E4C]
                  px-4 py-3
                  text-sm font-semibold
                  text-white
                  hover:bg-[#294B3D]
                  transition-colors
                "
              >
                View Details
              </button>
            )}

          </div>
        </div>
      </aside>
    </>
  );
}