import React, { useState } from "react";

export default function YieldCalculator() {
  const [calcAcres, setCalcAcres] = useState(1250);
  const [calcCrop, setCalcCrop] = useState("wheat");

  const getCalculationOutputs = () => {
    let multiplier = 38.5;
    let boostPct = 26.4;
    let buAvg = 16.5;

    if (calcCrop === "corn") {
      multiplier = 46.2;
      boostPct = 29.1;
      buAvg = 22.4;
    } else if (calcCrop === "soy") {
      multiplier = 34.0;
      boostPct = 24.8;
      buAvg = 14.1;
    } else if (calcCrop === "cotton") {
      multiplier = 52.0;
      boostPct = 27.5;
      buAvg = 19.8;
    }

    const totalSavings = Math.round(Number(calcAcres || 0) * multiplier);
    return {
      savings: "$" + totalSavings.toLocaleString(),
      boost: "+" + boostPct + "%",
      bu: "+" + buAvg + " bu/acre avg",
    };
  };

  const calcOutputs = getCalculationOutputs();

  return (
    <section id="yield-calculator" className="w-full py-space-xl bg-primary-container text-surface">
      <div className="max-w-7xl mx-auto px-gutter">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          {/* Text Left */}
          <div className="lg:col-span-6 space-y-space-md">
            <span className="px-space-md py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold uppercase tracking-wider inline-block">
              Instant Acreage ROI Estimate
            </span>
            <h2 className="font-headline-lg text-headline-lg font-bold tracking-tight text-surface text-3xl md:text-4xl">
              Ready to Transform Your Acreage into a High-Yield Operation?
            </h2>
            <p className="font-body-lg text-body-lg text-surface-container-high leading-relaxed">
              Configure your farm's parameters to forecast annual yield gains, chemical input
              reductions, and net operational profit improvements.
            </p>
            <div className="space-y-space-xs pt-space-xs font-body-sm text-body-sm text-surface-container-highest">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-tertiary-fixed text-[18px]">
                  check_circle
                </span>
                <span>14-day zero-risk trial including satellite telemetry onboarding</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-tertiary-fixed text-[18px]">
                  check_circle
                </span>
                <span>Direct hardware sync with John Deere, Case IH, and AGCO machinery</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-tertiary-fixed text-[18px]">
                  check_circle
                </span>
                <span>Dedicated regional agronomist assigned to your telemetry feed</span>
              </div>
            </div>
          </div>

          {/* Calculator Card Right */}
          <div className="lg:col-span-6 bg-surface-container-lowest text-on-surface rounded-2xl p-space-lg shadow-xl space-y-space-md border border-white/20">
            <div className="flex items-center justify-between">
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold text-xl">
                Interactive Yield Booster
              </h4>
              <span className="font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-surface-container text-primary font-semibold">
                2025 Algorithmic Model
              </span>
            </div>

            {/* Form Fields */}
            <div className="space-y-space-sm">
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-1 font-semibold">
                  TOTAL CULTIVATED ACREAGE
                </label>
                <div className="relative flex items-center">
                  <input
                    className="w-full h-11 px-space-md bg-surface-container-low rounded-lg text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary border border-surface-container-highest"
                    type="number"
                    value={calcAcres}
                    onChange={(e) => setCalcAcres(Number(e.target.value) || 0)}
                  />
                  <span className="absolute right-space-md font-label-md text-label-md text-on-surface-variant font-semibold">
                    ACRES
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-space-sm">
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-1 font-semibold">
                    PRIMARY CROP
                  </label>
                  <select
                    className="w-full h-11 px-space-md bg-surface-container-low rounded-lg text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary border border-surface-container-highest cursor-pointer"
                    value={calcCrop}
                    onChange={(e) => setCalcCrop(e.target.value)}
                  >
                    <option value="wheat">Spring Wheat</option>
                    <option value="corn">Field Corn</option>
                    <option value="soy">Soybeans</option>
                    <option value="cotton">Upland Cotton</option>
                  </select>
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-1 font-semibold">
                    REGION
                  </label>
                  <select className="w-full h-11 px-space-md bg-surface-container-low rounded-lg text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary border border-surface-container-highest cursor-pointer">
                    <option>North American Plains</option>
                    <option>Corn Belt (Midwest)</option>
                    <option>Pacific West Coast</option>
                    <option>European Union Basin</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Outputs */}
            <div className="p-space-md rounded-xl bg-surface-container grid grid-cols-2 gap-space-md">
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-semibold">
                  ESTIMATED YIELD BOOST
                </span>
                <p className="font-headline-lg text-headline-lg font-bold text-primary mt-1 text-3xl">
                  {calcOutputs.boost}
                </p>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {calcOutputs.bu}
                </span>
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-semibold">
                  EST. ANNUAL SAVINGS
                </span>
                <p className="font-headline-lg text-headline-lg font-bold text-secondary mt-1 text-3xl">
                  {calcOutputs.savings}
                </p>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Input &amp; Fuel optimization
                </span>
              </div>
            </div>

            <button
              onClick={() => alert("Your custom field plan request has been registered!")}
              className="w-full h-12 bg-primary hover:bg-primary-container text-on-primary font-headline-sm text-body-md font-semibold rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              type="button"
            >
              <span>Claim Your Custom Field Plan</span>
              <span className="material-symbols-outlined text-[18px]">east</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
