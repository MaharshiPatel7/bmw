export interface TelemetryStat {
  label: string;
  value: string;
  unit?: string;
  detail: string;
}

export interface EngineeringNode {
  id: string;
  code: string;
  title: string;
  metric: string;
  summary: string;
  x: number;
  y: number;
}

export interface InteriorTrim {
  id: string;
  name: string;
  subtitle: string;
  leatherHex: string;
  stitchHex: string;
  accentHex: string;
  description: string;
}

export interface TurntableAngle {
  id: string;
  label: string;
  angleDeg: string;
  headline: string;
  subheadline: string;
  description: string;
  caption: string;
  image: string;
}

export const BMW_MODEL = {
  brand: "BMW Motorsport",
  model: "M3 GTR (E46)",
  edition: "Most Wanted · Silver & Blue Livery",
  tagline: "Built for Rockport. Forged at the Nürburgring.",
  subline: "4.0L P60B40 V8 · 444 HP · 8,250 RPM",
  basePrice: "Homologation Legend",
  allocationStatus: "Collector Specification Open",
} as const;

export const NAV_CHAPTERS = [
  { id: "hero", num: "00", label: "Prelude" },
  { id: "stage-3d", num: "01", label: "3D Wind Tunnel" },
  { id: "design", num: "02", label: "The Design" },
  { id: "performance", num: "03", label: "The Performance" },
  { id: "engineering", num: "04", label: "The Engineering" },
  { id: "interior", num: "05", label: "The Interior" },
  { id: "experience", num: "06", label: "The Experience" },
  { id: "finale", num: "07", label: "Final Reveal" },
] as const;

export const HERO_SPECS: TelemetryStat[] = [
  { label: "Output", value: "444", unit: "HP", detail: "P60B40 4.0L V8" },
  { label: "Redline", value: "8,250", unit: "RPM", detail: "Dry-Sump Race V8" },
  { label: "Top Speed", value: "183", unit: "MPH", detail: "295 km/h Vmax" },
  { label: "0–60 MPH", value: "3.4", unit: "SEC", detail: "6-Speed Straight-Cut" },
];

export const TURNTABLE_ANGLES: TurntableAngle[] = [
  {
    id: "front-elevation",
    label: "Front Elevation",
    angleDeg: "000°",
    headline: "Front Splitter",
    subheadline: "& Twin Kidney Intake",
    description:
      "Carbon-reinforced front air dam, twin kidney brake-cooling ducts, and dual hood heat-extraction louvers built for 24-hour endurance.",
    caption: "Widebody E46 splitter, hood louvers & twin kidney aero intake",
    image: "/images/bmw-m3-gtr/pose-000.jpg",
  },
  {
    id: "front-three-quarter",
    label: "Motorsport Stance",
    angleDeg: "045°",
    headline: "Widebody Aero",
    subheadline: "Silver, Red & Cobalt",
    description:
      "Boxed carbon-fiber front fenders widen the track by 60 mm, wrapping the iconic BMW Motorsport tri-color racing livery.",
    caption: "Iconic BMW Motorsport livery across flared carbon fenders",
    image: "/images/bmw-m3-gtr/pose-045.jpg",
  },
  {
    id: "lateral-profile",
    label: "Lateral Profile",
    angleDeg: "090°",
    headline: "Forged Profile",
    subheadline: "& Side-Exit Exhaust",
    description:
      "Deep aerodynamic side skirts, 18-inch BBS center-lock forged alloys, and short-path side-exit headers ahead of the rear wheels.",
    caption: "Deep side skirts, BBS center-lock alloys & louvered front arches",
    image: "/images/bmw-m3-gtr/pose-090.jpg",
  },
  {
    id: "rear-three-quarter",
    label: "Rear Diffuser & Wing",
    angleDeg: "135°",
    headline: "GT Rear Wing",
    subheadline: "& Venturi Diffuser",
    description:
      "Twin-strut carbon GT rear wing and deep multi-strake Venturi underbody diffuser generating balanced downforce above 180 mph.",
    caption: "High-downforce carbon GT rear wing & motorsport Venturi diffuser",
    image: "/images/bmw-m3-gtr/pose-135.jpg",
  },
  {
    id: "rear-elevation",
    label: "Rear Elevation",
    angleDeg: "180°",
    headline: "Rear Elevation",
    subheadline: "& Endurance Tunnel",
    description:
      "Full-width carbon GT wing endplates, flared rear quarter panels, and straight-through Venturi diffuser tunnel.",
    caption: "Pure rear stance with full-width GT wing & Venturi aero floor",
    image: "/images/bmw-m3-gtr/pose-180.jpg",
  },
];

export const PERFORMANCE_METRICS: TelemetryStat[] = [
  {
    label: "Peak Power",
    value: "444",
    unit: "HP",
    detail: "Naturally aspirated 4.0L P60B40 V8 at 7,500 RPM",
  },
  {
    label: "Peak Torque",
    value: "480",
    unit: "NM",
    detail: "Crisp flat-plane race response up to 8,250 RPM",
  },
  {
    label: "Maximum Velocity",
    value: "183",
    unit: "MPH",
    detail: "Long-geared endurance ratio tuned for Döttinger Höhe",
  },
  {
    label: "Dry Weight",
    value: "1,100",
    unit: "KG",
    detail: "Carbon-fiber roof, hood, fenders & stripped race tub",
  },
  {
    label: "Braking Rotors",
    value: "380",
    unit: "MM",
    detail: "6-piston motorsport calipers with cooling ducts",
  },
  {
    label: "Gearbox",
    value: "6-SPD",
    unit: "DOG",
    detail: "Iconic straight-cut whine through a sequential race box",
  },
];

export const ENGINEERING_NODES: EngineeringNode[] = [
  {
    id: "p60b40-v8",
    code: "ENG-01",
    title: "4.0L P60B40 Dry-Sump V8",
    metric: "444 HP · 8,250 RPM",
    summary:
      "Bespoke 90-degree aluminum V8 engineered specifically for the E46 M3 GTR, featuring individual throttle bodies and a dry-sump lubrication system.",
    x: 46,
    y: 44,
  },
  {
    id: "straight-cut",
    code: "TRN-02",
    title: "6-Speed Straight-Cut Sequential",
    metric: "Signature Gearbox Whine",
    summary:
      "Straight-cut motorsport gears eliminate helical thrust losses, delivering lightning shifts and the unmistakable Most Wanted mechanical scream.",
    x: 32,
    y: 35,
  },
  {
    id: "carbon-widebody",
    code: "AER-03",
    title: "Carbon-Fiber Widebody Shell",
    metric: "1,100 KG Dry Weight",
    summary:
      "Carbon-reinforced front splitter, vented hood, flared arches, and rear decklid wing balance front-to-rear downforce at 180+ mph.",
    x: 70,
    y: 58,
  },
  {
    id: "side-exhaust",
    code: "EXH-04",
    title: "Side-Exit Motorsport Exhaust",
    metric: "Unrestricted V8 Flow",
    summary:
      "Short-path side-exit headers route exhaust gases directly ahead of the rear wheels to keep the rear Venturi diffuser floor unobstructed.",
    x: 54,
    y: 72,
  },
];

export const INTERIOR_TRIMS: InteriorTrim[] = [
  {
    id: "most-wanted-spec",
    name: "Silver & Royal Blue Race Spec",
    subtitle: "Blacklist #1 Telemetry Trim",
    leatherHex: "#1c2430",
    stitchHex: "#1e88ff",
    accentHex: "#0057b8",
    description:
      "Brushed metallic silver dash inlays paired with Alcantara motorsport wheel, blue-anodized toggle bank, and carbon-kevlar bucket shell.",
  },
  {
    id: "clubsport-carbon",
    name: "Carbon Schwarz & Titanium",
    subtitle: "Nürburgring 24h Specification",
    leatherHex: "#11151c",
    stitchHex: "#d0d7df",
    accentHex: "#1e293b",
    description:
      "Raw 2x2 twill carbon center console, full chromoly roll-cage gussets, and digital lap-telemetry stack calibrated for endurance stints.",
  },
  {
    id: "street-straßen",
    name: "Straßenversion Homologation",
    subtitle: "1 of 10 Road-Legal Trim",
    leatherHex: "#1e2024",
    stitchHex: "#e11d48",
    accentHex: "#0f172a",
    description:
      "Hand-stitched E46 M-tri-color steering wheel, 6-speed gated shifter, and sculpted bolstered leather for road and circuit.",
  },
];
