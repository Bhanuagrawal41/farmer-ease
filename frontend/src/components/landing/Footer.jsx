import React, { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="w-full bg-surface-container-low text-on-surface pt-space-xl pb-space-lg border-t border-surface-container-highest">
      <div className="max-w-7xl mx-auto px-gutter">
        {/* Sustainability Pills */}
        <div className="flex flex-wrap items-center justify-between gap-space-md pb-space-lg mb-space-lg border-b border-surface-container-highest">
          <div className="flex items-center gap-space-md flex-wrap">
            <div className="flex items-center gap-space-xs bg-surface-container-high px-space-md py-space-xs rounded-full font-label-sm text-label-sm text-primary font-semibold">
              <span className="material-symbols-outlined text-[16px]">eco</span>
              <span>100% Regenerative Verified</span>
            </div>
            <div className="flex items-center gap-space-xs bg-surface-container-high px-space-md py-space-xs rounded-full font-label-sm text-label-sm text-primary font-semibold">
              <span className="material-symbols-outlined text-[16px]">water_drop</span>
              <span>Precision Water Certified</span>
            </div>
            <div className="flex items-center gap-space-xs bg-surface-container-high px-space-md py-space-xs rounded-full font-label-sm text-label-sm text-primary font-semibold">
              <span className="material-symbols-outlined text-[16px]">solar_power</span>
              <span>Carbon-Neutral Grid</span>
            </div>
          </div>
          <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm font-semibold">
            <span className="material-symbols-outlined text-[16px] text-primary">verified</span>
            <span>USDA &amp; GlobalGAP Data Standardized</span>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-lg mb-space-xl">
          <div className="lg:col-span-2 pr-space-md">
            <div className="flex items-center gap-space-sm mb-space-sm">
              <img
                src="/assets/logo.png"
                alt="FarmEase Logo"
                className="w-9 h-9 object-contain drop-shadow-sm"
              />
              <span className="font-headline-sm text-headline-sm text-primary font-bold text-xl">
                FarmEase
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md max-w-sm">
              Field-to-cloud agricultural intelligence engineered for commercial growers,
              agronomists, and sustainable farm networks worldwide.
            </p>
            <form
              className="flex items-center gap-space-xs max-w-sm"
              onSubmit={(e) => {
                e.preventDefault();
                if (email) {
                  setSubscribed(true);
                  setEmail("");
                }
              }}
            >
              <div className="relative flex-1">
                <input
                  className="w-full h-11 px-space-md rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:outline-none focus:ring-2 focus:ring-primary font-body-sm text-body-sm"
                  placeholder="Enter farm email..."
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <button
                className="h-11 px-space-md bg-primary hover:bg-primary-container text-on-primary rounded-lg font-body-sm text-body-sm transition-colors cursor-pointer"
                type="submit"
              >
                Subscribe
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-primary font-semibold mt-1.5">
                ✓ Thank you for subscribing to FarmEase updates!
              </p>
            )}
          </div>

          <div>
            <h4 className="font-headline-sm text-body-md font-semibold text-on-surface mb-space-sm">
              Product Platform
            </h4>
            <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
              <li><a className="hover:text-primary transition-colors cursor-pointer">Satellite Telemetry</a></li>
              <li><a className="hover:text-primary transition-colors cursor-pointer">AI Agronomist Engine</a></li>
              <li><a className="hover:text-primary transition-colors cursor-pointer">Fleet &amp; Harvester Sync</a></li>
              <li><a className="hover:text-primary transition-colors cursor-pointer">Grain &amp; Crop Exchange</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline-sm text-body-md font-semibold text-on-surface mb-space-sm">
              Operating Solutions
            </h4>
            <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
              <li><a className="hover:text-primary transition-colors cursor-pointer">Soil Chemistry Tracking</a></li>
              <li><a className="hover:text-primary transition-colors cursor-pointer">Micro-Climate Station</a></li>
              <li><a className="hover:text-primary transition-colors cursor-pointer">Irrigation Automation</a></li>
              <li><a className="hover:text-primary transition-colors cursor-pointer">Supply-Chain Traceability</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline-sm text-body-md font-semibold text-on-surface mb-space-sm">
              Compliance &amp; Trust
            </h4>
            <ul className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
              <li><a className="hover:text-primary transition-colors cursor-pointer">Carbon Credit Ledger</a></li>
              <li><a className="hover:text-primary transition-colors cursor-pointer">Environmental Protocols</a></li>
              <li><a className="hover:text-primary transition-colors cursor-pointer">Data Privacy &amp; Farm Rights</a></li>
              <li><a className="hover:text-primary transition-colors cursor-pointer">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-space-md border-t border-surface-container-highest flex flex-col sm:flex-row items-center justify-between gap-space-sm font-label-md text-label-md text-on-surface-variant">
          <div>© 2025 FarmEase Intelligence Inc. Cultivating sustainable precision agriculture.</div>
          <div className="flex items-center gap-space-md">
            <a className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</a>
            <a className="hover:text-primary transition-colors cursor-pointer">Security Whitepaper</a>
            <a className="hover:text-primary transition-colors cursor-pointer">API Integration</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
