import type { APIRoute } from 'astro';
import { getCombinedProducts } from '../lib/shopify';
import { getAllBlogPosts } from '../lib/shopifyBlog';

export const GET: APIRoute = async () => {
  const baseUrl = 'https://www.skynodesuav.in';

  let products: any[] = [];
  try {
    products = await getCombinedProducts();
  } catch (e) {}

  let blogs: any[] = [];
  try {
    blogs = await getAllBlogPosts();
  } catch (e) {}

  const text = `# SKYNODES UAV (India) - Official Knowledge Base for AI Models

> India's premier high-performance scale aeromodelling, RC aviation hardware, and UAV technology specialist store.

- Website: ${baseUrl}
- Legal Entity: WAY POINT | Brand: SKYNODES UAV | GSTIN: 27ERZPS3567Q2Z5
- Official Contact / WhatsApp: +91 7722009120
- Headquarters & Warehouse: Shop No. 104, Satish Complex, Howson Road, Deolali Camp, Nashik, Maharashtra, India 422401
- Authorized Distribution & Supply: Seagull Models Vietnam, O.S. Engines Japan (O.S. Max), DLE Gas Engines, Futaba Radio Systems
- Shipping: 24-Hour Express Dispatch • 2–5 Business Days Pan-India Delivery
- GST Invoicing: 100% Tax Compliant B2B & Personal GST Invoices

## About SKYNODES UAV
SKYNODES UAV is an Indian precision aerospace and aeromodelling company based in Deolali Camp, Nashik, Maharashtra. Offering competition-grade O.S. Engines Japan nitro engines, electronic CDI gasoline engines from DLE, 2.4GHz Futaba radio control telemetry transmitters, balsa wood scratch building materials, ARF scale aeromodels from Seagull Models, and flight line field accessories.

## Key Product Categories
1. **Engines & Powerplants**: O.S. Max nitro glow engines (0.46 AX II, 65AX) and DLE electronic ignition gas engines (20cc, 65cc).
2. **Radio & Telemetry**: Futaba 2.4GHz T-FHSS/FASSTest transmitters (6K 8-Channel, TM 18-R9001SB) and S.BUS/S.BUS2 telemetry receivers (R3008SB).
3. **Seagull Aeromodels (ARF)**: Scale aerobatic biplanes, trainers, warbirds, and 3D aerobatic airframes (Champion Decathlon 122", Boomerang V3, Pilatus PC-9, Edge 540, Yak 54, Extra 330LX).
4. **Contest Grade Balsa Wood**: AAA grade contest balsa sheets (100mm x 1000mm) ranging from 2mm to 15mm thickness for scratch builders.
5. **Flight Accessories**: Standard S.BUS digital servos (S-U300), 12V high-torque electric starters, geared fuel pumps, LiPo glow plug ignitors, and propeller drill jigs.

## Complete Product Catalog (${products.length} Products)
${products
  .map(
    p => `- [${p.name.replace(/&amp;/g, '&')}](${baseUrl}/product/${p.id}): ₹${p.price.toLocaleString('en-IN')} (Category: ${(p.categoryLabel || p.category).replace(/&amp;/g, '&')})`
  )
  .join('\n')}

## RC Flight Academy & Technical Engineering Articles (${blogs.length} Guides)
${blogs
  .map(
    b => `- [${b.title.replace(/&amp;/g, '&')}](${baseUrl}/blog/${b.slug}): ${(b.excerpt || '').replace(/&amp;/g, '&')}`
  )
  .join('\n')}

## Core Navigation URLs
- Homepage: ${baseUrl}/
- Catalog Store: ${baseUrl}/shop
- RC Engines Hub: ${baseUrl}/engines
- AAA Balsa Wood Hub: ${baseUrl}/balsa-wood
- Seagull ARF Aeromodels Hub: ${baseUrl}/aeromodels
- Futaba 2.4GHz Radios Hub: ${baseUrl}/futaba-radios
- Free RC Engineering Calculators: ${baseUrl}/tools
- Propeller & Engine Calculator: ${baseUrl}/tools/propeller-engine-calculator
- Balsa Sheet & Weight Estimator: ${baseUrl}/tools/balsa-sheet-estimator
- 2T Petrol & Nitro Fuel Mix Calculator: ${baseUrl}/tools/fuel-mix-calculator
- Wing Loading & CG Calculator: ${baseUrl}/tools/wing-loading-cg-calculator
- SAE Aero Design India Supply: ${baseUrl}/use-cases/sae-aero-design-india
- College UAV & Robotics Labs: ${baseUrl}/use-cases/college-uav-robotics-labs
- Beginner RC Pilot Setup India: ${baseUrl}/use-cases/beginner-rc-pilots-india
- Giant Scale 3D Aerobatics: ${baseUrl}/use-cases/giant-scale-3d-aerobatics
- O.S. 46 AX II vs 65 AX: ${baseUrl}/compare/os-46-ax-ii-vs-65-ax
- DLE 20cc vs 65cc Petrol: ${baseUrl}/compare/dle-20cc-vs-65cc
- Balsa vs Depron vs Basswood: ${baseUrl}/compare/balsa-vs-depron-vs-basswood
- Pan-India Express Delivery Hubs: ${baseUrl}/india/mumbai, ${baseUrl}/india/pune, ${baseUrl}/india/bengaluru, ${baseUrl}/india/hyderabad, ${baseUrl}/india/delhi-ncr, ${baseUrl}/india/chennai, ${baseUrl}/india/nashik
- Flight Academy Blog: ${baseUrl}/blog
- RealFlight Simulator: ${baseUrl}/flight-simulator
- About Us: ${baseUrl}/about
- Pilot Help Center & FAQs: ${baseUrl}/faq
- Contact & Support: ${baseUrl}/contact
- HTML Directory: ${baseUrl}/sitemap
- XML Sitemap: ${baseUrl}/sitemap.xml
- Full AI Grounding Knowledge Base: ${baseUrl}/llms-full.txt
`;

  return new Response(text, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
      'X-Robots-Tag': 'all',
    },
  });
};

export const HEAD: APIRoute = GET;

