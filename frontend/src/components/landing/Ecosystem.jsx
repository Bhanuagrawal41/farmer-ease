import React from "react";

const ECOSYSTEM_CARDS = [
  {
    icon: "sensors",
    tag: "Telemetry Core",
    title: "Smart Field Sensors",
    desc: "Multi-spectral canopy scans, in-ground moisture probes at 3 depths, and hyper-local micro-climate wind sensing.",
    badge: "24/7 Sensor Ping",
  },
  {
    icon: "psychology",
    tag: "Neural Bio-Models",
    title: "AI Crop Intelligence",
    desc: "Predictive phenology tracking, variable-rate fertilizer prescription, and pinpoint yield forecasting algorithms.",
    badge: "99.4% F1-Score",
  },
  {
    icon: "agriculture",
    tag: "Fleet Automation",
    title: "Autonomous Fleet Sync",
    desc: "Centimeter-accurate RTK harvester guidance, automated pivot irrigation triggers, and scheduled drone scouting passes.",
    badge: "ISOBUS Compatible",
  },
  {
    icon: "storefront",
    tag: "Open Exchange",
    title: "Direct Smart Market",
    desc: "Lock in forward grain contracts without intermediary fees, source organic soil amendments, and rent heavy machinery.",
    badge: "Zero Brokerage Cut",
  },
];

export default function Ecosystem() {
  return (
    <section id="ecosystem" className="w-full py-space-xl bg-surface">
      <div className="max-w-7xl mx-auto px-gutter space-y-space-xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div className="max-w-xl space-y-space-xs">
            <div className="inline-flex items-center gap-2 text-primary font-label-md text-label-md uppercase tracking-wider font-semibold">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              Integrated Smart Ecosystem
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface text-3xl font-bold">
              Engineered for Precision Across Every Hectare
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Harmonizing multi-spectral satellite intelligence, soil robotics, and machine telemetry into one unified command center.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
          {ECOSYSTEM_CARDS.map((card, i) => (
            <div
              key={i}
              className="group relative rounded-xl bg-surface-container-lowest p-space-lg shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between border border-surface-container-highest"
            >
              <div className="space-y-space-md">
                <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-surface transition-colors">
                  <span className="material-symbols-outlined text-[24px]">{card.icon}</span>
                </div>
                <div className="space-y-1">
                  <span className="font-label-sm text-label-sm text-secondary font-semibold uppercase">
                    {card.tag}
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                    {card.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {card.desc}
                  </p>
                </div>
              </div>
              <div className="pt-space-md mt-space-md flex items-center justify-between text-primary font-label-md text-label-md font-semibold border-t border-surface-container-highest/60">
                <span>{card.badge}</span>
                <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
