import React, { useState } from "react";

export default function CopilotWorkspace() {
  const [copilotQuery, setCopilotQuery] = useState("");
  const [copilotMessages, setCopilotMessages] = useState([
    {
      role: "assistant",
      time: "08:45 AM",
      content:
        "Hello Marcus, I am Rebha, your FarmEase agronomic intelligence copilot. I've ingested and analyzed your Sentinel-2 NDVI multispectral imagery from 08:30 AM today along with subterranean soil probes across Lot #4.\n\nOverall vegetative vigor is strong (NDVI 0.78), but I flagged a slight reflective spectral dip along the upper terrace sandy loam strip. How can I assist your crop decisions today?",
    },
    {
      role: "user",
      time: "08:48 AM",
      author: "Marcus Vance (Farm Lead)",
      content:
        "Rebha, our west slope in Lot #4 showed lighter canopy on today's satellite pass. Is it nitrogen leaching or moisture stress?",
    },
  ]);

  const handleCopilotSend = () => {
    if (!copilotQuery.trim()) return;
    const userMsg = {
      role: "user",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      author: "Farmer",
      content: copilotQuery.trim(),
    };
    setCopilotMessages((prev) => [...prev, userMsg]);
    const currentQ = copilotQuery;
    setCopilotQuery("");

    setTimeout(() => {
      setCopilotMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          content: `Analyzing ${currentQ} across local telemetry...\n\nField sensor readings confirm nitrogen availability is at 42 ppm in Zone B with optimal soil hydration (31.2%). Recommend applying 28 lbs N/acre side-dress prior to Zadoks 55 stage.`,
        },
      ]);
    }, 900);
  };

  return (
    <section
      id="rebha-copilot"
      className="w-full py-space-xl bg-surface border-t border-b border-surface-container-highest/60"
    >
      <div className="max-w-7xl mx-auto px-gutter space-y-space-lg">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div className="max-w-2xl space-y-space-xs">
            <div className="inline-flex items-center gap-space-xs px-space-md py-1 rounded-full bg-primary-fixed/20 border border-primary-fixed text-primary font-label-md text-label-md uppercase tracking-wider font-semibold">
              <span className="material-symbols-outlined text-[16px] text-primary">smart_toy</span>
              <span>AGBIO INTELLIGENCE IN ACTION</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold tracking-tight text-3xl">
              Meet Rebha — Real-Time AI Agronomy Copilot
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Analyze live multi-spectral Sentinel-2 passes, calibrate against 3,240+ in-ground
              telemetry probes, and synthesize variable-rate crop prescriptions in seconds.
            </p>
          </div>
          <div className="flex items-center gap-space-sm self-start md:self-auto">
            <div className="flex items-center gap-2 px-space-md py-1.5 rounded-full bg-surface-container border border-outline-variant font-label-md text-label-md text-primary">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>Live Synced: 3,240 Probes</span>
            </div>
            <div className="flex items-center gap-1.5 px-space-md py-1.5 rounded-full bg-secondary-container/30 border border-secondary-container text-on-secondary-container font-label-md text-label-md font-medium">
              <span className="material-symbols-outlined text-[16px]">bolt</span>
              <span>Engine v4.2</span>
            </div>
          </div>
        </div>

        {/* Main Copilot Interface Wrapper */}
        <div className="bg-surface-container-lowest rounded-2xl border border-surface-container-highest shadow-xl overflow-hidden">
          {/* Telemetry Bar */}
          <div className="border-b border-surface-container-highest bg-surface-container-low px-space-lg py-space-sm flex flex-wrap items-center justify-between gap-space-md">
            <div className="flex items-center gap-space-md">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-fixed shadow-sm">
                <span className="material-symbols-outlined text-[22px]">psychology_alt</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-headline-sm text-body-md font-bold text-on-surface">Rebha AI</span>
                  <span className="px-2 py-0.5 rounded bg-primary text-primary-fixed font-label-sm text-[11px] font-semibold uppercase tracking-wider">
                    AgBio Precision Copilot
                  </span>
                </div>
                <div className="flex items-center gap-3 font-label-sm text-label-sm text-on-surface-variant pt-0.5">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">satellite_alt</span>
                    Sentinel-2 Multispectral: <strong>1h 48m ago</strong>
                  </span>
                  <span className="hidden sm:inline text-outline-variant">•</span>
                  <span className="hidden sm:inline">Resolution: 10m/pixel (Level-2A BOA)</span>
                </div>
              </div>
            </div>

            {/* Target Lot Selector & Quick Vitals */}
            <div className="flex flex-wrap items-center gap-space-md">
              <div className="flex items-center gap-2 bg-surface-container-lowest border border-outline-variant px-space-md py-1.5 rounded-lg">
                <span className="material-symbols-outlined text-primary text-[18px]">terrain</span>
                <div className="text-left">
                  <div className="font-label-sm text-[10px] text-on-surface-variant uppercase leading-none">
                    Target Field Lot
                  </div>
                  <div className="font-label-md text-label-md font-semibold text-on-surface">
                    North Valley Lot #4 (Hard Red Spring Wheat)
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant text-[18px] ml-1">
                  expand_more
                </span>
              </div>
              <div className="flex items-center gap-space-sm">
                <div className="px-space-sm py-1 rounded-md bg-surface-container border border-surface-container-high flex items-center gap-1.5 font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-primary text-[15px]">water_drop</span>
                  <span>Soil Moist: <strong>34%</strong> <span className="text-on-surface-variant font-normal">Adequate</span></span>
                </div>
                <div className="px-space-sm py-1 rounded-md bg-surface-container border border-surface-container-high flex items-center gap-1.5 font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-secondary text-[15px]">thermostat</span>
                  <span>Acc. GDD: <strong>1,418</strong> <span className="text-on-surface-variant font-normal">°F-day</span></span>
                </div>
                <div className="hidden md:flex px-space-sm py-1 rounded-md bg-surface-container border border-surface-container-high items-center gap-1.5 font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-tertiary-fixed-dim text-[15px]">spa</span>
                  <span>Mean NDVI: <strong>0.78</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Workstation Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-surface-container-highest">
            {/* Left Sidebar (Col 4) */}
            <div className="lg:col-span-4 p-space-md sm:p-space-lg bg-surface-container-low/60 space-y-space-md flex flex-col justify-between">
              <div className="space-y-space-md">
                {/* Active Field Telemetry Card */}
                <div className="bg-surface-container-lowest rounded-xl p-space-md border border-surface-container-highest shadow-sm space-y-space-sm">
                  <div className="flex items-center justify-between pb-1 border-b border-surface-container-highest/60">
                    <div className="flex items-center gap-1.5 text-primary font-label-md text-label-md font-semibold">
                      <span className="material-symbols-outlined text-[18px]">sensors</span>
                      <span>Active Field Telemetry</span>
                    </div>
                    <span className="font-label-sm text-[10px] px-2 py-0.5 rounded bg-primary-fixed/30 text-on-primary-fixed font-semibold">
                      Probe #104 Active
                    </span>
                  </div>
                  <p className="font-label-sm text-[11px] text-on-surface-variant leading-tight">
                    Real-time parameters fed into Rebha inference pipeline:
                  </p>
                  <div className="grid grid-cols-2 gap-space-sm pt-1">
                    <div className="bg-surface-container-low p-2.5 rounded-lg">
                      <div className="font-label-sm text-[11px] text-on-surface-variant">Active N-Index</div>
                      <div className="font-headline-sm text-headline-sm font-bold text-on-surface mt-0.5">
                        88 <span className="text-body-sm font-normal text-on-surface-variant">/ 100</span>
                      </div>
                      <div className="w-full bg-surface-container rounded-full h-1.5 mt-1.5">
                        <div className="bg-primary h-1.5 rounded-full w-[88%]" />
                      </div>
                    </div>
                    <div className="bg-surface-container-low p-2.5 rounded-lg">
                      <div className="font-label-sm text-[11px] text-on-surface-variant">Soil Temp (15cm)</div>
                      <div className="font-headline-sm text-headline-sm font-bold text-on-surface mt-0.5">68.4°F</div>
                      <div className="font-label-sm text-[10px] text-primary font-medium mt-1">Nominal Rooting</div>
                    </div>
                    <div className="bg-surface-container-low p-2.5 rounded-lg">
                      <div className="font-label-sm text-[11px] text-on-surface-variant">Micro-Wind Gust</div>
                      <div className="font-headline-sm text-headline-sm font-bold text-on-surface mt-0.5">
                        14 <span className="text-body-sm font-normal text-on-surface-variant">km/h WNW</span>
                      </div>
                      <div className="font-label-sm text-[10px] text-secondary font-medium mt-1">Safe Spray Window</div>
                    </div>
                    <div className="bg-surface-container-low p-2.5 rounded-lg">
                      <div className="font-label-sm text-[11px] text-on-surface-variant">Vapor Pressure Deficit</div>
                      <div className="font-headline-sm text-headline-sm font-bold text-on-surface mt-0.5">
                        1.24 <span className="text-body-sm font-normal text-on-surface-variant">kPa</span>
                      </div>
                      <div className="font-label-sm text-[10px] text-primary font-medium mt-1">Transpiration Good</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-1 font-label-sm text-[11px] text-on-surface-variant border-t border-surface-container-highest/60">
                    <span>Soil: Sandy Loam (pH 6.6)</span>
                    <span className="text-primary font-semibold flex items-center gap-0.5">
                      View Specimen Logs <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                    </span>
                  </div>
                </div>

                {/* Consultations History */}
                <div className="space-y-space-xs">
                  <div className="flex items-center justify-between font-label-md text-label-md text-on-surface-variant px-1">
                    <span className="font-semibold uppercase tracking-wider text-[11px]">Recent Field Consultations</span>
                    <span className="text-[11px] font-medium">5 Active</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="p-space-sm rounded-lg bg-surface-container border-l-4 border-primary shadow-xs cursor-pointer">
                      <div className="flex items-center justify-between">
                        <span className="font-body-sm font-bold text-on-surface flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[16px] text-primary">science</span>
                          Soil Chemistry &amp; Nitrogen Rx
                        </span>
                        <span className="font-label-sm text-[10px] text-primary font-semibold">Active now</span>
                      </div>
                      <div className="font-label-sm text-[11px] text-on-surface-variant mt-0.5">
                        Lot #4 Leaching vs Stress analysis · 94% confidence
                      </div>
                    </div>
                    <div className="p-space-sm rounded-lg bg-surface-container-lowest border border-surface-container-highest hover:bg-surface-container transition-colors cursor-pointer">
                      <div className="flex items-center justify-between">
                        <span className="font-body-sm font-medium text-on-surface flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[16px] text-secondary">bug_report</span>
                          Pest Warning: Wheat Sawfly
                        </span>
                        <span className="font-label-sm text-[10px] text-on-surface-variant">Yesterday</span>
                      </div>
                      <div className="font-label-sm text-[11px] text-on-surface-variant mt-0.5">
                        Larval sweep recommendations
                      </div>
                    </div>
                    <div className="p-space-sm rounded-lg bg-surface-container-lowest border border-surface-container-highest hover:bg-surface-container transition-colors cursor-pointer">
                      <div className="flex items-center justify-between">
                        <span className="font-body-sm font-medium text-on-surface flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[16px] text-primary">calendar_month</span>
                          Harvest Moisture Window
                        </span>
                        <span className="font-label-sm text-[10px] text-on-surface-variant">Aug 14</span>
                      </div>
                      <div className="font-label-sm text-[11px] text-on-surface-variant mt-0.5">
                        Wheat 13.5% drydown projection
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footnote */}
              <div className="pt-space-sm border-t border-surface-container-highest text-on-surface-variant font-label-sm text-[11px] flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-primary">verified</span>
                <span>Cross-referenced with <strong>USDA AgResearch</strong> and <strong>ISO-11783</strong>.</span>
              </div>
            </div>

            {/* Right Main Panel (Col 8) */}
            <div className="lg:col-span-8 p-space-md sm:p-space-lg flex flex-col justify-between space-y-space-md bg-surface-container-lowest">
              {/* Header */}
              <div className="flex items-center justify-between pb-space-sm border-b border-surface-container-highest">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                  <div>
                    <h4 className="font-headline-sm text-body-md font-bold text-on-surface">Consultation Session #4092</h4>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Active Context: Lot #4 (540 Acres) • Spring Wheat
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-1.5 rounded-lg border border-outline-variant hover:bg-surface-container text-on-surface-variant transition-colors" title="Settings">
                    <span className="material-symbols-outlined text-[18px]">tune</span>
                  </button>
                </div>
              </div>

              {/* Chat Stream History */}
              <div className="space-y-space-md overflow-y-auto pr-1 max-h-[520px]">
                {copilotMessages.map((msg, idx) => (
                  <div key={idx} className={`flex items-start gap-space-sm ${msg.role === "user" ? "justify-end" : ""}`}>
                    {msg.role !== "user" && (
                      <div className="w-8 h-8 rounded-lg bg-primary text-primary-fixed flex items-center justify-center shrink-0 shadow-xs">
                        <span className="material-symbols-outlined text-[18px]">psychology_alt</span>
                      </div>
                    )}
                    <div className={`space-y-space-xs ${msg.role === "user" ? "max-w-xl text-right" : "max-w-2xl"}`}>
                      <div className={`flex items-center gap-2 font-label-sm text-[11px] text-on-surface-variant ${msg.role === "user" ? "justify-end" : ""}`}>
                        <span className="font-bold text-on-surface">
                          {msg.role === "user" ? msg.author || "Marcus Vance (Farm Lead)" : "Rebha Copilot"}
                        </span>
                        <span>{msg.time}</span>
                      </div>
                      <div
                        className={`rounded-2xl p-space-md font-body-sm text-body-sm leading-relaxed border whitespace-pre-line ${
                          msg.role === "user"
                            ? "bg-primary text-surface rounded-tr-none text-left shadow-sm border-transparent"
                            : "bg-surface-container-low text-on-surface rounded-tl-none border-surface-container-highest/60 space-y-2"
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                    {msg.role === "user" && (
                      <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface font-label-md text-label-md font-bold flex items-center justify-center shrink-0 border border-outline-variant">
                        MV
                      </div>
                    )}
                  </div>
                ))}

                {/* Agronomic Diagnosis & Prescription Card */}
                <div className="flex items-start gap-space-sm">
                  <div className="w-8 h-8 rounded-lg bg-primary text-primary-fixed flex items-center justify-center shrink-0 shadow-xs">
                    <span className="material-symbols-outlined text-[18px]">psychology_alt</span>
                  </div>
                  <div className="space-y-space-xs max-w-2xl w-full">
                    <div className="flex items-center gap-2 font-label-sm text-[11px] text-on-surface-variant">
                      <span className="font-bold text-on-surface">Rebha Copilot</span>
                      <span>08:49 AM</span>
                      <span className="px-1.5 py-0.2 bg-secondary-fixed text-on-secondary-fixed rounded font-semibold">
                        Agronomic Diagnosis
                      </span>
                    </div>
                    <div className="bg-surface-container-low rounded-2xl rounded-tl-none p-space-md text-on-surface font-body-sm text-body-sm border border-surface-container-highest/60 space-y-space-sm">
                      <div className="p-space-sm rounded-lg bg-primary-fixed/20 border border-primary-fixed/60 flex items-center gap-2 text-primary font-headline-sm text-body-sm font-semibold">
                        <span className="material-symbols-outlined text-[20px] text-primary">fact_check</span>
                        <span>Diagnosis: 94% Confidence — High Nitrogen Leaching</span>
                      </div>
                      <p className="leading-relaxed text-on-surface">
                        Evaluated cross-spectral band ratios (<strong>REIP &amp; NDRE</strong>) alongside moisture probes at 20cm and 50cm depths. Moisture stress is ruled out: root zone has optimal moisture. Canopy fade is caused by <strong>severe nitrogen leaching</strong> into sand strata following Tuesday's <strong>1.84-inch convective storm</strong>.
                      </p>

                      {/* Spectral curve SVG */}
                      <div className="p-2 rounded bg-surface-container-lowest border border-surface-container-highest/60">
                        <div className="flex items-center justify-between font-label-sm text-[10px] text-on-surface-variant mb-1">
                          <span className="font-semibold text-on-surface">Canopy Spectral Attenuation Profile</span>
                          <span>Sentinel Band 8A / 4</span>
                        </div>
                        <div className="h-10 w-full flex items-end">
                          <svg className="w-full h-10" preserveAspectRatio="none" viewBox="0 0 400 40">
                            <path d="M0,20 Q100,5 200,28 T400,10" fill="none" stroke="#c0c9c3" strokeDasharray="3,3" strokeWidth="1.5" />
                            <path d="M0,20 Q100,8 180,34 T400,24" fill="none" stroke="#825500" strokeWidth="2.5" />
                            <circle cx="180" cy="34" fill="#825500" r="3.5" />
                          </svg>
                        </div>
                        <div className="flex justify-between font-label-sm text-[9px] text-on-surface-variant">
                          <span>Boundary 0m</span>
                          <span className="text-secondary font-bold">Peak N-Deficit (-38%)</span>
                          <span>West Crest 850m</span>
                        </div>
                      </div>

                      {/* Prescription Box */}
                      <div className="p-space-sm rounded-xl bg-secondary-fixed/30 border border-secondary-fixed space-y-2">
                        <div className="flex items-center gap-1.5 text-secondary font-headline-sm text-body-sm font-bold">
                          <span className="material-symbols-outlined text-[18px]">assignment_turned_in</span>
                          <span>Recommended Variable-Rate Agronomic Prescription:</span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface leading-normal">
                          Deploy a targeted side-dress application of <strong>UAN-32 liquid nitrogen at 28 lbs N/acre</strong> focused strictly on Zone B (84 acres) to recover protein accumulation prior to Zadoks 55 stage.
                        </p>
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button className="px-space-md py-1.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold flex items-center gap-1.5 transition-colors shadow-xs" type="button">
                            <span className="material-symbols-outlined text-[16px]">file_download</span>
                            <span>Export GeoJSON Rx</span>
                          </button>
                          <button className="px-space-md py-1.5 rounded-lg bg-surface-container-lowest border border-outline-variant hover:bg-surface-container text-primary font-label-md text-label-md font-medium flex items-center gap-1.5 transition-colors" type="button">
                            <span className="material-symbols-outlined text-[16px]">flight_takeoff</span>
                            <span>Schedule Drone Scout</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Input Bar */}
              <div className="pt-space-sm border-t border-surface-container-highest space-y-1.5">
                <div className="relative flex items-center rounded-xl bg-surface-container-low border border-outline-variant focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all p-1.5">
                  <button className="p-2 text-on-surface-variant hover:text-primary rounded-lg transition-colors" title="Upload Field Data">
                    <span className="material-symbols-outlined text-[20px]">add_photo_alternate</span>
                  </button>
                  <input
                    className="flex-1 bg-transparent px-space-sm text-on-surface placeholder:text-on-surface-variant/70 font-body-sm text-body-sm focus:outline-none"
                    placeholder="Ask Rebha about crop health, variable-rate prescriptions, soil chemistry, or weather..."
                    type="text"
                    value={copilotQuery}
                    onChange={(e) => setCopilotQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleCopilotSend();
                    }}
                  />
                  <button
                    onClick={handleCopilotSend}
                    className="px-space-lg py-2 rounded-lg bg-secondary-container hover:bg-secondary-fixed-dim text-on-secondary-container font-headline-sm text-body-md font-semibold flex items-center gap-1.5 transition-all shadow-sm shrink-0 cursor-pointer"
                    type="button"
                  >
                    <span>Dispatch</span>
                    <span className="material-symbols-outlined text-[18px]">north_east</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
