import React, { useState } from "react";

export default function FieldRadar({ onScrollTo }) {
  const [activeField, setActiveField] = useState("north");

  return (
    <section id="telemetry-radar" className="w-full py-space-xl bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-gutter space-y-space-lg">
        {/* Title with Live Pulse Badge */}
        <div className="flex flex-wrap items-center justify-between gap-space-md">
          <div>
            <div className="flex items-center gap-space-xs font-label-md text-label-md text-primary mb-1 font-semibold">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
              </span>
              <span>LIVE TELEMETRY FEED · REFRESH INTERVAL 4s</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface text-3xl font-bold">
              Real-Time Field Telemetry &amp; Crop Health Radar
            </h2>
          </div>

          {/* Field Switcher Pills */}
          <div className="flex items-center gap-space-xs bg-surface-container p-1 rounded-full text-on-surface">
            {[
              { id: "north", label: "North Valley Lot #4" },
              { id: "south", label: "South Basin Corn #12" },
              { id: "east", label: "East Orchard Citrus" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveField(f.id)}
                className={`px-space-md py-1.5 rounded-full font-label-md text-label-md transition-all cursor-pointer ${
                  activeField === f.id
                    ? "bg-primary text-on-primary font-semibold"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Telemetry Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md">
          {/* Left (Col 8) Visual Field Map + Microclimate HUD */}
          <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between space-y-space-md border border-surface-container-highest">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
                  <span className="material-symbols-outlined text-[20px]">radar</span>
                </div>
                <div>
                  <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                    {activeField === "north"
                      ? "North Valley Wheat Lot #4"
                      : activeField === "south"
                      ? "South Basin Corn #12"
                      : "East Orchard Citrus"}
                  </h4>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    GPS: 46°52'19.4"N 100°47'12.1"W · HARD RED SPRING WHEAT
                  </p>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-surface-container font-label-sm text-label-sm text-primary font-semibold">
                <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim" />
                <span>CANOPY: VIGOROUS</span>
              </div>
            </div>

            {/* Satellite Orthomosaic View */}
            <div className="relative w-full h-72 rounded-lg overflow-hidden bg-primary-container">
              <img
                alt="Agricultural orthomosaic map"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVKzvVRXBZWDOrXLq5HljyCNHYvrsaHSAq2lzI2e4oLyUU-WVFuSCxYlsCQikl5Y47Psf1AnKAsyK6JX-mcxOUDRoMibltJ0NLhFQFs-7aBt0L6xIZ5AgpTGGbKhAU_DGxTDq3cmElvsKXColnjKHeqYk4ZjAzNFIRjN9ceo3G8Qn8Dmtw03atFeodEheLoFGiEDHtwLDzf6U2mnQwfPbJsr61WuA7jIshYZIp_pA"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent pointer-events-none" />
              {/* Floating Sensor Nodes */}
              <div className="absolute top-1/4 left-1/3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm shadow-md text-primary font-label-sm text-label-sm font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                <span>Node #104 · 34% Soil H₂O</span>
              </div>
              <div className="absolute bottom-1/3 right-1/4 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm shadow-md text-primary font-label-sm text-label-sm font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary-container" />
                <span>Drone Alpha · Scouting (92%)</span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-surface font-label-sm text-label-sm">
                <span>SENTINEL-2 L2A · RESOLUTION: 10m/px</span>
                <span>CLOUD COVER: 0.0%</span>
              </div>
            </div>

            {/* Microclimate Readouts */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm pt-space-xs">
              <div className="p-space-sm rounded-lg bg-surface-container">
                <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">air</span> Wind Speed
                </span>
                <p className="font-headline-sm text-headline-sm text-on-surface mt-1 font-bold">
                  14 <span className="font-label-sm text-body-sm font-normal">km/h</span>
                </p>
                <span className="font-label-sm text-label-sm text-secondary font-medium">WNW · Moderate</span>
              </div>
              <div className="p-space-sm rounded-lg bg-surface-container">
                <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">water_drop</span> Soil Moisture
                </span>
                <p className="font-headline-sm text-headline-sm text-on-surface mt-1 font-bold">
                  34<span className="font-label-sm text-body-sm font-normal">%</span>
                </p>
                <span className="font-label-sm text-label-sm text-primary font-medium">Optimal Field Cap</span>
              </div>
              <div className="p-space-sm rounded-lg bg-surface-container">
                <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">biotech</span> Nitrogen (N)
                </span>
                <p className="font-headline-sm text-headline-sm text-on-surface mt-1 font-bold">
                  88<span className="font-label-sm text-body-sm font-normal">/100</span>
                </p>
                <span className="font-label-sm text-label-sm text-primary font-medium">Balanced Index</span>
              </div>
              <div className="p-space-sm rounded-lg bg-surface-container">
                <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">wb_sunny</span> Sun Exposure
                </span>
                <p className="font-headline-sm text-headline-sm text-on-surface mt-1 font-bold">
                  8.2 <span className="font-label-sm text-body-sm font-normal">hrs</span>
                </p>
                <span className="font-label-sm text-label-sm text-secondary font-medium">High Photosynthesis</span>
              </div>
            </div>
          </div>

          {/* Right (Col 4) Harvest Forecast Gauge */}
          <div className="lg:col-span-4 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between space-y-space-md border border-surface-container-highest">
            <div>
              <div className="flex items-center justify-between mb-space-xs">
                <span className="font-label-md text-label-md text-secondary uppercase font-semibold">
                  Yield Projection
                </span>
                <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold">
                  +18.2% vs '24
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                Harvest Window Forecast
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                Estimated combining target based on GDD (Growing Degree Days) accumulation.
              </p>
            </div>

            {/* Radial Gauge */}
            <div className="flex items-center justify-center py-space-sm relative">
              <svg className="w-44 h-44 transform -rotate-90" viewBox="0 0 160 160">
                <circle
                  className="text-surface-container"
                  cx="80"
                  cy="80"
                  fill="transparent"
                  r="68"
                  stroke="currentColor"
                  strokeWidth="12"
                />
                <circle
                  className="text-primary-container"
                  cx="80"
                  cy="80"
                  fill="transparent"
                  r="68"
                  stroke="currentColor"
                  strokeDasharray="427"
                  strokeDashoffset="105"
                  strokeLinecap="round"
                  strokeWidth="12"
                />
                <circle
                  className="text-secondary"
                  cx="80"
                  cy="80"
                  fill="transparent"
                  r="68"
                  stroke="currentColor"
                  strokeDasharray="427"
                  strokeDashoffset="360"
                  strokeLinecap="round"
                  strokeWidth="12"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="font-label-sm text-label-sm text-on-surface-variant">ESTIMATED YIELD</span>
                <span className="font-headline-lg text-headline-lg font-bold text-on-surface leading-none mt-1 text-3xl">
                  94.6
                </span>
                <span className="font-label-sm text-label-sm text-primary font-semibold mt-1">bu / acre</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-space-xs">
              <div className="flex justify-between items-center font-label-sm text-label-sm">
                <span className="text-on-surface-variant">Optimal Window:</span>
                <span className="text-on-surface font-semibold">Aug 18 - Aug 24 (6 Days)</span>
              </div>
              <div className="w-full bg-surface-container rounded-full h-2">
                <div className="bg-primary h-2 rounded-full w-4/5" />
              </div>
              <div className="flex justify-between items-center font-label-sm text-label-sm text-on-surface-variant pt-1">
                <span>Current GDD: 1,840</span>
                <span>Target: 2,100</span>
              </div>
            </div>

            <button
              onClick={() => onScrollTo && onScrollTo("rebha-copilot")}
              className="w-full py-space-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md font-semibold text-center transition-colors cursor-pointer"
            >
              Open Advanced Spectral Inspector
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
