import type { APIRoute } from 'astro';
import { getCombinedProducts } from '../lib/shopify';
import { getAllBlogPosts } from '../lib/shopifyBlog';
import { COMPARE_PAGES, USE_CASE_PAGES } from '../data/phase3Pages';
import { CITY_HUBS } from '../data/cityHubs';

function escapeXml(unsafe: string): string {
  if (!unsafe) return '';
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function resolveAbsoluteUrl(baseUrl: string, urlPath: string): string {
  if (!urlPath) return '';
  if (urlPath.startsWith('http://') || urlPath.startsWith('https://')) {
    return urlPath;
  }
  const cleanPath = urlPath.startsWith('/') ? urlPath : `/${urlPath}`;
  return `${baseUrl}${cleanPath}`;
}

export const GET: APIRoute = async () => {
  const baseUrl = 'https://www.skynodesuav.in';
  const today = new Date().toISOString().split('T')[0];

  // 1. Core High-Priority Static Pages
  const staticPages = [
    { url: '/', priority: '1.0', changefreq: 'daily', title: 'SKYNODES UAV | India Official Scale Aeromodels & UAV Store' },
    { url: '/shop', priority: '0.9', changefreq: 'daily', title: 'Shop All Aeromodelling Products' },
    { url: '/engines', priority: '0.9', changefreq: 'daily', title: 'O.S. Nitro & DLE Petrol RC Engines India' },
    { url: '/balsa-wood', priority: '0.9', changefreq: 'daily', title: 'AAA Contest Grade Balsa Wood Sheets India' },
    { url: '/balsa-wood/2mm', priority: '0.8', changefreq: 'weekly', title: '2mm AAA Balsa Wood Sheet India' },
    { url: '/balsa-wood/3mm', priority: '0.8', changefreq: 'weekly', title: '3mm AAA Balsa Wood Sheet India' },
    { url: '/balsa-wood/4mm', priority: '0.8', changefreq: 'weekly', title: '4mm AAA Balsa Wood Sheet India' },
    { url: '/balsa-wood/5mm', priority: '0.8', changefreq: 'weekly', title: '5mm AAA Balsa Wood Sheet India' },
    { url: '/balsa-wood/6mm', priority: '0.8', changefreq: 'weekly', title: '6mm AAA Balsa Wood Sheet India' },
    { url: '/balsa-wood/8mm', priority: '0.8', changefreq: 'weekly', title: '8mm AAA Balsa Wood Sheet India' },
    { url: '/balsa-wood/10mm', priority: '0.8', changefreq: 'weekly', title: '10mm AAA Balsa Wood Sheet India' },
    { url: '/balsa-wood/12mm', priority: '0.8', changefreq: 'weekly', title: '12mm AAA Balsa Wood Sheet India' },
    { url: '/balsa-wood/15mm', priority: '0.8', changefreq: 'weekly', title: '15mm AAA Balsa Wood Sheet India' },
    { url: '/aeromodels', priority: '0.9', changefreq: 'daily', title: 'Seagull Models ARF RC Airplanes India' },
    { url: '/futaba-radios', priority: '0.9', changefreq: 'daily', title: 'Futaba 2.4GHz Transmitters & Receivers India' },
    { url: '/tools', priority: '0.85', changefreq: 'weekly', title: 'Free RC & UAV Engineering Calculators' },
    { url: '/tools/propeller-engine-calculator', priority: '0.85', changefreq: 'weekly', title: 'RC Propeller & Engine Thrust Calculator' },
    { url: '/tools/balsa-sheet-estimator', priority: '0.85', changefreq: 'weekly', title: 'Balsa Wood Sheet & Weight Estimator' },
    { url: '/tools/fuel-mix-calculator', priority: '0.85', changefreq: 'weekly', title: '2T Petrol & Nitro Fuel Mix Calculator' },
    { url: '/tools/wing-loading-cg-calculator', priority: '0.85', changefreq: 'weekly', title: 'RC Wing Loading & CG Calculator' },
    ...COMPARE_PAGES.map(c => ({ url: `/compare/${c.slug}`, priority: '0.8', changefreq: 'monthly', title: c.title })),
    ...USE_CASE_PAGES.map(u => ({ url: `/use-cases/${u.slug}`, priority: '0.8', changefreq: 'monthly', title: u.title })),
    ...CITY_HUBS.map(c => ({ url: `/india/${c.slug}`, priority: '0.75', changefreq: 'monthly', title: `RC Planes & Engines in ${c.city}` })),
    { url: '/blog', priority: '0.9', changefreq: 'daily', title: 'RC Flight Academy & Technical Engineering Guides' },
    { url: '/flight-simulator', priority: '0.8', changefreq: 'weekly', title: 'RealFlight Evolution Simulator Experience' },
    { url: '/faq', priority: '0.8', changefreq: 'weekly', title: 'Pilot Help Center & Technical FAQs' },
    { url: '/about', priority: '0.7', changefreq: 'monthly', title: 'About SKYNODES UAV India' },
    { url: '/contact', priority: '0.7', changefreq: 'monthly', title: 'Contact SKYNODES UAV Pilot Support & FAQ' },
    { url: '/sitemap', priority: '0.6', changefreq: 'weekly', title: 'SKYNODES UAV Complete Site Directory' },
    { url: '/shipping-policy', priority: '0.5', changefreq: 'monthly', title: 'Shipping & Delivery Policy' },
    { url: '/refund-policy', priority: '0.5', changefreq: 'monthly', title: 'Refund & Replacement Policy' },
    { url: '/pricing-policy', priority: '0.5', changefreq: 'monthly', title: 'Pricing & GST Tax Policy' },
    { url: '/privacy', priority: '0.5', changefreq: 'monthly', title: 'Privacy Policy' },
    { url: '/terms', priority: '0.5', changefreq: 'monthly', title: 'Terms of Service' },
  ];

  // 3. Dynamic Products from Shopify & Static Catalog
  let products: any[] = [];
  try {
    products = await getCombinedProducts();
  } catch (err) {
    console.error('[Sitemap] Failed to fetch products:', err);
  }

  // 4. Dynamic Blogs from Shopify Admin & Flight Academy
  let blogs: any[] = [];
  try {
    blogs = await getAllBlogPosts();
  } catch (err) {
    console.error('[Sitemap] Failed to fetch blogs:', err);
  }

  // Build XML String
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">

  <!-- Core Static Pages -->
  ${staticPages
    .map(
      page => `
  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
    )
    .join('')}

  <!-- Official E-Commerce Products (With Google Image Extensions) -->
  ${products
    .map(p => {
      const prodUrl = `${baseUrl}/product/${p.id}`;
      const mainImg = resolveAbsoluteUrl(baseUrl, p.image || (p.images && p.images[0]) || '');
      const galleryImgs = (p.images || [])
        .map((img: string) => resolveAbsoluteUrl(baseUrl, img))
        .filter((img: string) => img && img !== mainImg);

      return `
  <url>
    <loc>${prodUrl}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>${mainImg ? `
    <image:image>
      <image:loc>${escapeXml(mainImg)}</image:loc>
      <image:title>${escapeXml(p.name)}</image:title>
      <image:caption>${escapeXml(`${p.name} - Official SKYNODES UAV India`)}</image:caption>
    </image:image>` : ''}${galleryImgs
      .map(
        (img: string) => `
    <image:image>
      <image:loc>${escapeXml(img)}</image:loc>
      <image:title>${escapeXml(p.name)}</image:title>
    </image:image>`
      )
      .join('')}
  </url>`;
    })
    .join('')}

  <!-- RC Flight Academy Technical Articles (With Google Image Extensions) -->
  ${blogs
    .map(b => {
      const postUrl = `${baseUrl}/blog/${b.slug}`;
      const postDate = b.publishedAt ? new Date(b.publishedAt).toISOString().split('T')[0] : today;
      const featuredImg = resolveAbsoluteUrl(baseUrl, b.image || '');

      return `
  <url>
    <loc>${postUrl}</loc>
    <lastmod>${postDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>${featuredImg ? `
    <image:image>
      <image:loc>${escapeXml(featuredImg)}</image:loc>
      <image:title>${escapeXml(b.title)}</image:title>
      <image:caption>${escapeXml(`${b.title} | SKYNODES UAV Flight Academy`)}</image:caption>
    </image:image>` : ''}
  </url>`;
    })
    .join('')}

</urlset>`.trim();

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      'X-Robots-Tag': 'all',
    },
  });
};

export const HEAD: APIRoute = GET;

