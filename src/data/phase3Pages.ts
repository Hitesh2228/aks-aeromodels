export interface ComparePageData {
  slug: string;
  badge: string;
  h1: string;
  title: string;
  description: string;
  directAnswer: string;
  leftName: string;
  rightName: string;
  leftHref: string;
  rightHref: string;
  rows: Array<{ feature: string; left: string; right: string }>;
  verdictLeft: string;
  verdictRight: string;
  faqs: Array<{ q: string; a: string }>;
}

export interface UseCasePageData {
  slug: string;
  badge: string;
  h1: string;
  title: string;
  description: string;
  directAnswer: string;
  bom: Array<{ role: string; item: string; href: string; note: string }>;
  highlights: string[];
  faqs: Array<{ q: string; a: string }>;
}

export const COMPARE_PAGES: ComparePageData[] = [
  {
    slug: 'os-46-ax-ii-vs-65-ax',
    badge: 'ENGINE COMPARISON',
    h1: 'O.S. Max 46 AX II vs 65 AX Nitro Engine in India',
    title: 'O.S. Max 46 AX II vs 65 AX Nitro Engine | SKYNODES UAV',
    description: 'Compare O.S. Max 46 AX II vs 65 AX nitro engines in India: HP output, weight, prop size, airframe class & GST pricing at SKYNODES UAV.',
    directAnswer: 'Choose the O.S. Max 46 AX II (7.45cc, 1.65 HP) for .40–.46 size trainers and sport planes using 10.5×6 to 11×6 props. Step up to the O.S. Max 65 AX (10.63cc) for heavier .60–.75 scale warbirds and pattern aircraft needing 12×6 to 14×6 propellers.',
    leftName: 'O.S. Max 0.46 AX II',
    rightName: 'O.S. Max 0.65 AX',
    leftHref: '/product/eng-1',
    rightHref: '/engines',
    rows: [
      { feature: 'Displacement', left: '7.45 cc (0.455 cu.in)', right: '10.63 cc (0.649 cu.in)' },
      { feature: 'Power Output', left: '1.65 HP @ 16,000 RPM', right: '1.75 HP @ 16,000 RPM (High Torque)' },
      { feature: 'Weight (with Muffler)', left: '378 g (Engine) / 486 g (Total)', right: '495 g (Engine) / 643 g (Total)' },
      { feature: 'Recommended Props', left: '10.5×6, 11×6, 11×7, 12×6', right: '12×6, 13×6, 13×7, 14×6' },
      { feature: 'Ideal Airframe', left: 'Seagull Boomerang V3 / Arising Star', right: '.60–.75 Scale Warbirds & Pattern' },
      { feature: 'Glow Plug', left: 'O.S. Glow Plug No. 8', right: 'O.S. Glow Plug No. 8' },
    ],
    verdictLeft: 'Best for first glow trainers, club sport flyers, and lower fuel consumption.',
    verdictRight: 'Best for heavy scale models, vertical climb performance, and larger 13–14 inch props.',
    faqs: [
      { q: 'Do both O.S. 46 AX II and 65 AX use the same glow plug?', a: 'Yes, both engines use the genuine Japanese O.S. Glow Plug No. 8 (Medium-Hot) with 10%–15% nitromethane fuel.' },
      { q: 'Which engine fits a Seagull Boomerang V3 or Arising Star V2?', a: 'The O.S. Max 0.46 AX II is the exact factory-matched powerplant for 40–46 class trainers.' },
    ],
  },
  {
    slug: 'dle-20cc-vs-65cc',
    badge: 'PETROL ENGINE COMPARISON',
    h1: 'DLE 20cc vs DLE 65cc Petrol RC Engine Price & Specs India',
    title: 'DLE 20cc vs DLE 65cc Petrol RC Engine India | SKYNODES UAV',
    description: 'Compare DLE 20cc vs DLE 65cc CDI petrol RC engines in India: thrust, weight, prop size, 30:1 fuel ratio & GST-inclusive pricing.',
    directAnswer: 'The DLE 20cc (~5.5–6.4 kg thrust) suits 1.6m–1.8m sport planes and fixed-wing UAVs on 15×6 to 17×6 props. The DLE 65cc (8.5 HP, ~14.5–16.5 kg thrust) powers 85–95 inch giant-scale 3D aerobatic airframes like the Decathlon 122" on 23×10 to 24×10 props.',
    leftName: 'DLE 20cc / 20RA',
    rightName: 'DLE 65cc Gas Engine',
    leftHref: '/product/eng-5',
    rightHref: '/product/eng-4',
    rows: [
      { feature: 'Displacement', left: '20 cc (2-Stroke Petrol)', right: '65 cc (2-Stroke Petrol)' },
      { feature: 'Max Output', left: '2.5 HP @ 9,000 RPM', right: '8.5 HP @ 8,500 RPM' },
      { feature: 'Engine Weight', left: '~650 g + Ignition/Muffler', right: '1,450 g + Ignition/Muffler' },
      { feature: 'Recommended Props', left: '15×6, 16×6, 16×8, 17×6', right: '23×10, 24×8, 24×10' },
      { feature: 'Fuel Mix Ratio', left: 'Unleaded Petrol + 2T Oil (30:1)', right: 'Unleaded Petrol + 2T Oil (30:1)' },
      { feature: 'Ignition System', left: 'Electronic CDI (4.8V–8.4V)', right: 'Electronic CDI Auto-Advance' },
    ],
    verdictLeft: 'Best entry into low-cost petrol flying and long-endurance mapping UAVs.',
    verdictRight: 'Built for competition giant-scale 3D aerobatics and heavy payload platforms.',
    faqs: [
      { q: 'How much does petrol flying save compared to nitro glow fuel?', a: 'Petrol mixed 30:1 with 2T oil costs roughly 70%–80% less per flight hour than imported nitromethane fuel.' },
      { q: 'What fuel tubing should I use with DLE 20cc or 65cc?', a: 'Always use genuine yellow DU-BRO Tygon gasoline tubing (1/8" ID × 1/4" OD); silicone nitro tubing dissolves in petrol.' },
    ],
  },
  {
    slug: 'balsa-vs-depron-vs-basswood',
    badge: 'AIRFRAME MATERIALS',
    h1: 'Balsa Wood vs Depron Foam vs Basswood for RC Planes in India',
    title: 'Balsa Wood vs Depron vs Basswood RC Planes | SKYNODES UAV',
    description: 'Compare AAA Balsa Wood vs Depron foam vs Basswood for RC airplanes & SAE Aero teams in India: weight, strength, glue & cost.',
    directAnswer: 'AAA Contest Balsa Wood offers the highest stiffness-to-weight ratio for nitro, petrol, and SAE Aero Design wings. Depron foam is best for cheap indoor/park electric flyers, while Basswood is denser and reserved for high-load wing spars and motor mounts.',
    leftName: 'AAA Contest Balsa Wood',
    rightName: 'Depron Foam / Basswood',
    leftHref: '/balsa-wood',
    rightHref: '/tools/balsa-sheet-estimator',
    rows: [
      { feature: 'Density', left: '96–192 kg/m³ (6–12 lb/cu.ft)', right: 'Depron: ~35 kg/m³ | Basswood: ~415 kg/m³' },
      { feature: 'Strength-to-Weight', left: 'Highest for ribbed wings & fuselages', right: 'Depron: Low | Basswood: Heavy but tough' },
      { feature: 'Fuel / Glow Engine Safe', left: 'Yes (with epoxy/dope/Oracover)', right: 'Depron: No (melts) | Basswood: Yes' },
      { feature: 'Laser Cutting', left: 'Clean single-pass CO2 laser', right: 'Depron melts edge | Basswood chars more' },
      { feature: 'Recommended Adhesive', left: 'Thin/Medium CA & Aliphatic Wood Glue', right: 'Depron: Foam-safe CA / UHU Por' },
    ],
    verdictLeft: 'Essential for glow/gas aircraft, laser-cut ribs, and SAE Aero Design structures.',
    verdictRight: 'Use Depron only for light electric park flyers; use Basswood only for main spars/firewalls.',
    faqs: [
      { q: 'Why do SAE Aero Design teams prefer AAA balsa over Depron?', a: 'Balsa handles high G-load wing bending moments and engine vibration while keeping empty airframe weight minimal.' },
      { q: 'Where can I buy calibrated 2mm–15mm balsa sheets in India?', a: 'SKYNODES UAV stocks 100×1000mm AAA contest balsa from 2mm to 15mm with 5-sheet MOQ and rigid armor packing.' },
    ],
  },
  {
    slug: 'futaba-6k-vs-tm18',
    badge: 'RADIO SYSTEMS',
    h1: 'Futaba 6K (8-Channel) vs Futaba TM-18 Radio System India',
    title: 'Futaba 6K vs Futaba TM-18 Transmitter India | SKYNODES UAV',
    description: 'Compare Futaba 6K T-FHSS vs Futaba TM-18 FASSTest systems in India: channels, telemetry, S.BUS2 support & aircraft suitability.',
    directAnswer: 'The Futaba 6K (8-Channel T-FHSS) is the ideal computerized radio for glow trainers, sport planes, and electric/nitro heli flyers. The Futaba TM-18 with R9001SB FASSTest is built for giant-scale 3D aircraft and complex multi-servo telemetry setups.',
    leftName: 'Futaba 6K V3S (8-Ch)',
    rightName: 'Futaba TM-18 + R9001SB',
    leftHref: '/product/rad-1',
    rightHref: '/product/rad-2',
    rows: [
      { feature: 'Protocol', left: 'T-FHSS 2.4GHz / S-FHSS', right: 'FASSTest 2.4GHz (18-Ch)' },
      { feature: 'Channels', left: '8 Channels', right: '18 Channels (16 Proportional + 2 Switch)' },
      { feature: 'Telemetry', left: 'Built-in T-FHSS Voice/Vibration', right: 'FASSTest Bi-Directional Telemetry' },
      { feature: 'S.BUS / S.BUS2', left: 'Yes (Compatible with R3006SB/R3008SB)', right: 'Yes (R9001SB S.BUS2)' },
      { feature: 'Ideal Pilots', left: 'Trainers, Sport, .46–20cc Aircraft', right: 'Giant Scale 3D, Jets & Multi-Servo UAVs' },
    ],
    verdictLeft: 'Best value entry into genuine Futaba 2.4GHz telemetry.',
    verdictRight: 'Built for competition giant-scale and redundant dual-battery setups.',
    faqs: [
      { q: 'Does Futaba 6K support S.BUS telemetry receivers?', a: 'Yes, Futaba 6K pairs natively with R3006SB and R3008SB T-FHSS S.BUS2 receivers.' },
    ],
  },
  {
    slug: 'nitro-vs-petrol-rc-engines',
    badge: 'PROPULSION GUIDE',
    h1: 'Nitro Glow vs Petrol (Gas) RC Airplane Engines in India',
    title: 'Nitro vs Petrol RC Airplane Engines India | SKYNODES UAV',
    description: 'Should you buy a Nitro glow engine or a Petrol CDI gas engine in India? Compare running cost, weight, reliability & break-in.',
    directAnswer: 'Choose Nitro Glow (.46–.65 class) for lighter aircraft under 4 kg, instant setup without an ignition battery, and lower upfront cost. Choose Petrol CDI (20cc–65cc) for larger airframes over 4.5 kg, 70%+ lower fuel cost per flight, and 20–40 minute UAV endurance.',
    leftName: 'Nitro Glow (O.S. Max)',
    rightName: 'Petrol CDI (DLE Gas)',
    leftHref: '/product/eng-1',
    rightHref: '/product/eng-5',
    rows: [
      { feature: 'Airframe Size', left: '1.2m – 1.7m (.40–.75 class)', right: '1.7m – 3.1m (20cc–65cc+)' },
      { feature: 'Fuel Cost per Flight', left: 'Higher (10–15% Nitromethane)', right: 'Very Low (Petrol + 2T Oil 30:1)' },
      { feature: 'Ignition', left: 'Glow Plug + 1.5V Ignitor at start', right: 'Onboard Electronic CDI (4.8–8.4V)' },
      { feature: 'Cleanup', left: 'Requires wiping castor/synthetic oil', right: 'Minimal exhaust residue' },
    ],
    verdictLeft: 'Best for beginners, club trainers, and compact sport planes.',
    verdictRight: 'Best for frequent flyers, giant scale 3D, and long-endurance UAVs.',
    faqs: [
      { q: 'Which is easier for a beginner in India: nitro or petrol?', a: 'An O.S. Max 46 AX II nitro engine on a trainer like Boomerang V3 is lighter and simpler to mount for first-time builders.' },
    ],
  },
  {
    slug: 'trainer-arf-vs-3d-aerobatic',
    badge: 'AIRFRAME GUIDE',
    h1: 'High-Wing Trainer ARF vs Giant Scale 3D Aerobatic RC Planes',
    title: 'Trainer ARF vs 3D Aerobatic RC Planes India | SKYNODES UAV',
    description: 'Compare Seagull high-wing ARF trainers (Boomerang V3, Arising Star) vs 3D aerobatic planes (Decathlon 122", Edge 540) in India.',
    directAnswer: 'Beginners must start with a high-wing, dihedral-stabilized ARF trainer (.40–.46 class) for self-leveling stability and gentle stall behavior. Experienced pilots move to mid/low-wing 3D aerobatic airframes with oversized control surfaces for knife-edge and hovering.',
    leftName: 'High-Wing Trainer ARF',
    rightName: '3D Aerobatic / Giant Scale',
    leftHref: '/aeromodels',
    rightHref: '/product/sea-1',
    rows: [
      { feature: 'Wing Position', left: 'High-wing with positive dihedral', right: 'Mid/Low-wing symmetrical airfoil' },
      { feature: 'Stall Behavior', left: 'Gentle mush, easy recovery', right: 'Snappy at low speed if mismanaged' },
      { feature: 'Engine Class', left: '.40–.46 Nitro (O.S. 46 AX II)', right: '20cc–65cc Petrol (DLE 20/65)' },
      { feature: 'Control Throws', left: 'Mild & forgiving', right: '40°–55° extreme 3D deflection' },
    ],
    verdictLeft: 'Start here to master takeoffs, circuits, and crosswind landings without crashes.',
    verdictRight: 'Upgrade here once you land consistently and want IMAC/3D maneuvers.',
    faqs: [
      { q: 'Can I practice on a simulator before flying my first trainer?', a: 'Yes! Practising 10 hours on RealFlight Evolution or our free browser Flight Simulator cuts first-flight crash risk dramatically.' },
    ],
  },
];

export const USE_CASE_PAGES: UseCasePageData[] = [
  {
    slug: 'sae-aero-design-india',
    badge: 'SAE AERO INDIA',
    h1: 'SAE Aero Design India: Balsa Wood, Engines & Futaba Radio Supply',
    title: 'SAE Aero Design India Hardware & Balsa Supply | SKYNODES UAV',
    description: 'Official GST ITC supply for SAE Aero Design India & university teams: AAA 2mm–15mm balsa sheets, O.S. engines, Futaba radios & 24h dispatch.',
    directAnswer: 'SKYNODES UAV equips Indian university SAE Aero Design teams (Regular, Micro & Advanced classes) with calibrated AAA 2mm–15mm balsa wood sheets, genuine O.S. Max engines, Futaba telemetry radios, and formal B2B GST Input Tax Credit invoices for college reimbursement.',
    bom: [
      { role: 'Wing Ribs & Skins', item: 'AAA Balsa Wood Sheets (2mm, 3mm, 5mm)', href: '/balsa-wood', note: 'Straight grain 6–12 lb/cu.ft; 5-sheet MOQ' },
      { role: 'Propulsion', item: 'O.S. Max 0.46 AX II / DLE 20cc', href: '/engines', note: 'Consistent thrust & competition reliability' },
      { role: 'Radio Link', item: 'Futaba 6K + R3008SB Telemetry', href: '/futaba-radios', note: 'Dual-antenna 2.4GHz interference immunity' },
      { role: 'Sizing Check', item: 'Wing Loading & Balsa Sheet Calculators', href: '/tools', note: 'Free pre-build weight & sheet estimation' },
    ],
    highlights: [
      'Same-day / 24h dispatch from Nashik so tight college fabrication deadlines never slip.',
      'Formal GST tax invoice (WAY POINT | GSTIN: 27ERZPS3567Q2Z5) for university finance & club grants.',
      'Rigid Triple-Layer Armor Packing prevents 1000mm balsa sheets from warping in transit.',
    ],
    faqs: [
      { q: 'Can college clubs get a GST invoice in their university name?', a: 'Yes! Check the B2B / GSTIN option at checkout and enter your institution name and 15-digit GSTIN.' },
      { q: 'Do you help estimate how many balsa sheets our SAE wing needs?', a: 'Use our free Balsa Sheet & Weight Estimator at /tools/balsa-sheet-estimator or WhatsApp +91 7722009120.' },
    ],
  },
  {
    slug: 'college-uav-robotics-labs',
    badge: 'UNIVERSITY UAV LABS',
    h1: 'Aerospace & Robotics Lab Fixed-Wing UAV Hardware Supplier India',
    title: 'College UAV & Aerospace Lab Hardware India | SKYNODES UAV',
    description: 'Procurement-ready RC & UAV hardware for Indian engineering colleges: DLE petrol engines, Futaba S.BUS2 radios, balsa & GST ITC billing.',
    directAnswer: 'Indian IITs, NITs, and aerospace engineering departments procure genuine DLE CDI petrol engines, Futaba S.BUS2 receivers, and calibrated AAA balsa stock from SKYNODES UAV with transparent INR pricing, 24-hour dispatch, and audit-ready GST invoices.',
    bom: [
      { role: 'Long-Endurance Power', item: 'DLE 20cc / 65cc CDI Petrol Engines', href: '/engines', note: '20–40 min flight endurance on 30:1 petrol' },
      { role: 'Avionics Bus', item: 'Futaba S.BUS2 Receivers & Transmitters', href: '/futaba-radios', note: 'Clean autopilot/servo integration' },
      { role: 'Airframe Stock', item: 'AAA Balsa Wood 2mm–15mm Planks', href: '/balsa-wood', note: 'Laser-cutter ready uniform sheets' },
    ],
    highlights: [
      '100% genuine OEM components with manufacturer serial integrity.',
      'Pan-India insured air freight in 2–5 business days.',
      'Direct technical support from Deolali Camp aerospace engineers.',
    ],
    faqs: [
      { q: 'Can we request bulk quotes for institutional lab orders?', a: 'Yes, visit /bulk-orders or WhatsApp +91 7722009120 for institutional quantity scheduling.' },
    ],
  },
  {
    slug: 'beginner-rc-pilots-india',
    badge: 'BEGINNER PILOTS',
    h1: 'Complete Beginner RC Airplane Setup Guide in India',
    title: 'Beginner RC Airplane Setup Guide India | SKYNODES UAV',
    description: 'Start RC flying in India the right way: Seagull Boomerang V3 trainer, O.S. 46 AX II nitro engine, Futaba 6K radio & RealFlight simulator.',
    directAnswer: 'A reliable beginner glow RC setup in India pairs a high-wing Seagull Boomerang V3 or Arising Star V2 trainer with an O.S. Max 46 AX II nitro engine, a Futaba 6K 8-channel radio, and pre-flight simulator practice on RealFlight Evolution.',
    bom: [
      { role: 'Trainer Airframe', item: 'Seagull Boomerang V3 / Arising Star V2', href: '/aeromodels', note: 'Forgiving high-wing ARF airframe' },
      { role: 'Engine', item: 'O.S. Max 0.46 AX II + No. 8 Glow Plug', href: '/product/eng-1', note: 'Easy starting & rock-solid idle' },
      { role: 'Radio System', item: 'Futaba 6K 2.4GHz Transmitter', href: '/product/rad-1', note: '8 channels + dual rates + trainer port' },
      { role: 'Sim Practice', item: 'RealFlight Evolution + InterLink DX', href: '/product/acc-12', note: 'Zero-cost crash practice before maiden' },
    ],
    highlights: [
      'Avoid cheap unbranded clones that dead-stick mid-flight.',
      'Free online Browser Flight Simulator at /flight-simulator to test orientation.',
    ],
    faqs: [
      { q: 'What is the safest first nitro airplane in India?', a: 'The Seagull Boomerang V3 or Arising Star V2 powered by an O.S. Max 46 AX II is the most widely trusted club trainer setup.' },
    ],
  },
  {
    slug: 'giant-scale-3d-aerobatics',
    badge: 'GIANT SCALE 3D',
    h1: 'Giant Scale 3D & IMAC Aerobatic RC Plane Hardware India',
    title: 'Giant Scale 3D & IMAC RC Airplane Gear India | SKYNODES UAV',
    description: 'Build 60–85cc giant scale 3D planes in India: Seagull Decathlon 122", DLE 65cc petrol engine, Futaba TM-18 & DU-BRO Tygon tubing.',
    directAnswer: 'Giant-scale 3D and IMAC builds require zero-compromise mechanical reliability: pair DLE 65cc CDI petrol power with FASSTest 18-channel Futaba telemetry, genuine USA-made DU-BRO Tygon fuel lines, and factory-covered Seagull giant airframes.',
    bom: [
      { role: 'Airframe', item: 'Seagull Champion Decathlon 122" V2 ARF', href: '/product/sea-1', note: '60–80cc giant-scale Oracover airframe' },
      { role: 'Powerplant', item: 'DLE 65cc CDI Gas Engine', href: '/product/eng-4', note: '8.5 HP output for 23×10–24×10 props' },
      { role: 'Radio Link', item: 'Futaba TM-18 + R9001SB FASSTest', href: '/product/rad-2', note: 'High-channel redundancy & telemetry' },
      { role: 'Fuel System', item: 'DU-BRO Tygon Gas Tubing (30ft Spool)', href: '/product/acc-11', note: 'Never hardens or cracks in petrol' },
    ],
    highlights: [
      'Insured heavy-box freight across India with 48-hour transit damage protection.',
      'Free propeller & 30:1 petrol mix calculators under /tools.',
    ],
    faqs: [
      { q: 'What prop and fuel ratio does a DLE 65cc 3D setup use?', a: 'Run 30:1 unleaded petrol + synthetic 2T oil after break-in, turning a 23×10 or 24×8 prop.' },
    ],
  },
  {
    slug: 'architectural-balsa-models',
    badge: 'ARCHITECTURE & CRAFT',
    h1: 'AAA Balsa Wood Sheets for Architectural & Scale Models in India',
    title: 'Architectural Balsa Wood Sheets India | SKYNODES UAV',
    description: 'Buy straight-grain AAA balsa wood sheets (2mm–15mm, 100×1000mm) in India for architectural scale models, bridge trusses & industrial design.',
    directAnswer: 'Architects, NID/IIT industrial design students, and civil engineering bridge-truss teams rely on SKYNODES UAV AAA balsa sheets (2mm to 15mm) for clean knife/laser cutting, smooth sanding finish, and warp-free flat delivery across India.',
    bom: [
      { role: 'Facades & Walls', item: '2mm & 3mm AAA Balsa Sheets', href: '/balsa-wood/2mm', note: 'Easy #11 blade & laser cutting' },
      { role: 'Trusses & Columns', item: '4mm, 5mm & 6mm Balsa Sheets', href: '/balsa-wood/5mm', note: 'High stiffness-to-weight ratio' },
      { role: 'Contours & Massing', item: '10mm, 12mm & 15mm Planks', href: '/balsa-wood/15mm', note: 'Easy carving & block sanding' },
    ],
    highlights: [
      'Calibrated 100mm × 1000mm dimensions with uniform straight grain.',
      '5-sheet MOQ allows mixing multiple thicknesses in one shipment.',
    ],
    faqs: [
      { q: 'Can I mix 2mm, 3mm, and 5mm sheets to reach the 5-sheet MOQ?', a: 'Yes, any combination of 5 or more balsa sheets across 2mm–15mm thicknesses qualifies.' },
    ],
  },
  {
    slug: 'flying-club-bulk-orders',
    badge: 'FLYING CLUBS',
    h1: 'RC Flying Club Bulk Spares, Glow Plugs & Trainer Supply India',
    title: 'RC Flying Club Bulk Hardware & Spares India | SKYNODES UAV',
    description: 'Stock your Indian RC flying club with bulk O.S. No. 8 glow plugs, AAA balsa sheets, field starters, fuel pumps & Seagull trainer kits.',
    directAnswer: 'Indian aeromodelling clubs keep members flying every weekend by stocking consumables from SKYNODES UAV: genuine O.S. No. 8 glow plugs, 12V field starters, geared fuel pumps, AAA balsa repair sheets, and B2B GST invoicing.',
    bom: [
      { role: 'Consumables', item: 'O.S. Glow Plug No. 8 (Medium-Hot)', href: '/product/acc-13', note: 'Essential spares for every .15–.91 nitro club plane' },
      { role: 'Repair Stock', item: 'AAA Balsa Wood 2mm–6mm Bundle', href: '/balsa-wood', note: 'Quick field rib & wing repairs' },
      { role: 'Club Trainers', item: 'Seagull ARF Trainers + O.S. 46 AX II', href: '/aeromodels', note: 'Standardized club training fleet' },
    ],
    highlights: [
      '24-hour dispatch ensures weekend flying is never missed.',
      'Dedicated WhatsApp club desk at +91 7722009120.',
    ],
    faqs: [
      { q: 'Are O.S. Glow Plug No. 8 units genuine Japanese OEM?', a: 'Yes, 100% authentic factory-packed O.S. Engines Japan plugs—never unbranded clones.' },
    ],
  },
  {
    slug: 'scale-warbird-kits',
    badge: 'SCALE WARBIRDS',
    h1: 'Seagull Scale Warbird & Vintage Biplane ARF Airframes India',
    title: 'Seagull Scale Warbird ARF RC Planes India | SKYNODES UAV',
    description: 'Explore Seagull Models scale warbirds & biplanes in India: Oracover-covered laser-cut balsa ARF kits with insured pan-India shipping.',
    directAnswer: 'Scale warbird builders in India choose Seagull Models ARF kits for authentic factory Oracover finishes, fiberglass cowls, laser-cut balsa/plywood airframes, and clean compatibility with O.S. nitro and DLE petrol engines.',
    bom: [
      { role: 'Scale Airframes', item: 'Seagull Models ARF Collection', href: '/aeromodels', note: 'Factory-built & Oracover covered' },
      { role: 'Scale Power', item: 'O.S. Max Nitro & DLE Petrol Engines', href: '/engines', note: 'Reliable scale thrust & sound' },
      { role: 'Precision Control', item: 'Futaba 2.4GHz Radios & Servos', href: '/futaba-radios', note: 'Retract, flap & split-elevator mixing' },
    ],
    highlights: [
      'Complete hardware pack included inside every Seagull ARF box.',
      '100% Transit Damage Protection on oversized airframe parcels.',
    ],
    faqs: [
      { q: 'Do Seagull warbirds work with both nitro and petrol engines?', a: 'Yes, .46–.91 models pair cleanly with O.S. nitro engines, while 20cc–65cc models accept DLE CDI petrol engines.' },
    ],
  },
  {
    slug: 'fpv-fixed-wing-uav-platforms',
    badge: 'FIXED-WING UAV',
    h1: 'Fixed-Wing UAV Propulsion, Telemetry & Balsa Prototyping India',
    title: 'Fixed-Wing UAV Engines & Airframe Parts India | SKYNODES UAV',
    description: 'Source DLE 20cc–65cc petrol UAV engines, Futaba S.BUS2 long-range links & AAA balsa prototyping sheets in India with GST ITC.',
    directAnswer: 'Commercial fixed-wing UAV and mapping startups in India source DLE CDI petrol engines for high-endurance payload flight, Futaba FASSTest/T-FHSS S.BUS2 links for redundant control, and AAA balsa for rapid aerodynamic prototyping.',
    bom: [
      { role: 'Endurance Propulsion', item: 'DLE 20cc / 65cc Petrol Engines', href: '/engines', note: 'High power-to-weight + long flight time' },
      { role: 'Redundant RC Link', item: 'Futaba TM-18 / 6K + R3008SB', href: '/futaba-radios', note: 'S.BUS2 telemetry & dual-antenna diversity' },
      { role: 'Rapid Prototyping', item: 'AAA Contest Balsa 2mm–15mm', href: '/balsa-wood', note: 'Fast wing/fuselage iteration' },
    ],
    highlights: [
      'GSTIN-compliant corporate billing (WAY POINT) for R&D startups.',
      'Direct fuel & prop sizing tools under /tools.',
    ],
    faqs: [
      { q: 'Why use DLE petrol engines for fixed-wing UAV R&D?', a: 'Petrol provides far higher energy density than LiPo batteries, enabling longer endurance and rapid 2-minute refueling between test sorties.' },
    ],
  },
];
