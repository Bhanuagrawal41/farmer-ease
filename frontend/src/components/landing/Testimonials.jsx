import React from "react";

const TESTIMONIALS = [
  {
    quote:
      "We shaved $47,000 off our fertilizer bill on our 4,200-acre corn operation in Iowa. FarmEase pointed out that our east slope had excess nitrogen while the sandy bench was starving.",
    name: "Marcus Vance",
    role: "Managing Partner, PrairieRidge Ag (Iowa)",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCwWn50grMc9MUMd5LbcyRRPNedbmjFJaWUPowsETsyvvLsWHHnNXI-DMpm8qtyjZga9u7uxcdvkV94u1j1eYFCd0p9YpRAYnqQCs9CCZV8nN6pKXLnA21mz8LLiKQj_pHmAeL3BPfK8CLfukNanptVAB1wdrzfaFKM_L0zLf_Sz9Gd7VCdEzIPsqrNp2MpY0EuwzJMRYPgO4YBW37R1i8Kf1Olm1KR7qEH3JrWFp4",
  },
  {
    quote:
      "The early pest alerts flagged wheat stem sawfly larvae three weeks before our visual scouts would have spotted it. That alert alone preserved 32% of our winter durum harvest.",
    name: "Dr. Elena Rostova",
    role: "Lead Agronomist, Great Plains Cooperative",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDtWdoo6FwjzRfExM5R9mUjlJaKDAmrvZFMhEQlRvheqZR-LfdXI-SKf3dv4s8TwWPzeO2zvTMf9j-9ULeN0Iyr1PFWjGHeLWrYMhrTaWtX7YTpTVd4wcqg_8sd4nV4Y_EKgWb-GKCqvhjkoiMS62EgEKik-zvFFy5vdb1Sl9Fejr-Cbw2a4yjABEwEIdm1qk0MudLzGiZKm1fMtA4hvb8-OIh90hmCr01SXkm5Ymc",
  },
  {
    quote:
      "Integrating our automated center pivot rigs with FarmEase soil sensors lowered our aquifer water extraction by 41% with absolutely zero dip in almond kernel density.",
    name: "Julian Chen",
    role: "Operations Director, Central Valley Orchards",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBDZ1ovT6LrX48bQbXma1efKT5sQtnl9NarT0OBMhK2gmK9u6OrEx6tS7AzyC3W_cTSfrgUy1nHn0x4rHysRCWJH0bQ2si8_mdHK4w77aq6gJC3IMm5UMPOZxbjUGUtCnQOTprbOuJWkzz4iGMJN5oRdLsNoR-qO3Ksjb2d_AKCgpY44lAged_e0TSIqleiDFQDCWvJeQm_LmNxFkShvTBTkOzcSR2nVqayNzye8NQ",
  },
];

const CERTIFICATIONS = [
  { icon: "verified_user", text: "USDA Organic Certified API" },
  { icon: "workspace_premium", text: "ISO 22000 Ag Safety" },
  { icon: "hub", text: "AgTech Alliance Standard" },
  { icon: "cloud_done", text: "SOC-2 Certified Farm Cloud" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-space-xl bg-surface">
      <div className="max-w-7xl mx-auto px-gutter space-y-space-xl">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-space-xs">
          <span className="font-label-md text-label-md text-secondary uppercase font-semibold tracking-wider">
            Trusted by 14,000+ Growers Globally
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface text-3xl font-bold">
            Why Agricultural Leaders Rely on FarmEase
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            From multi-generational family farms to enterprise agribusinesses with 50,000+ acres under management.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-surface-container-lowest p-space-lg shadow-sm flex flex-col justify-between space-y-space-md border border-surface-container-highest"
            >
              <div className="space-y-space-sm">
                <div className="flex text-secondary">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined text-[18px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body-md text-body-md text-on-surface italic leading-relaxed">
                  "{t.quote}"
                </p>
              </div>
              <div className="flex items-center gap-space-sm pt-space-xs border-t border-surface-container-highest/60">
                <img
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                  src={t.avatar}
                />
                <div>
                  <h5 className="font-headline-sm text-body-md font-bold text-on-surface">
                    {t.name}
                  </h5>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Strip */}
        <div className="pt-space-lg flex flex-wrap items-center justify-center gap-space-xl opacity-80 border-t border-surface-container-highest">
          {CERTIFICATIONS.map((c, i) => (
            <div key={i} className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant">
              <span className="material-symbols-outlined text-primary text-[24px]">
                {c.icon}
              </span>
              <span>{c.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
