import type { APIRoute } from 'astro';
import { getCombinedProducts } from '../lib/shopify';

export const prerender = false;

function escapeXml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function resolveBrand(name: string): string {
  const lower = (name || '').toLowerCase();
  if (lower.includes('o.s.') || lower.includes('os max')) return 'O.S. Engines';
  if (lower.includes('dle')) return 'DLE Engines';
  if (lower.includes('futaba')) return 'Futaba';
  if (lower.includes('seagull')) return 'Seagull Models';
  if (lower.includes('balsa')) return 'AAA Contest Grade Balsa';
  if (lower.includes('realflight')) return 'RealFlight';
  if (lower.includes('du-bro')) return 'DU-BRO';
  return 'SKYNODES UAV';
}

function toAbsoluteUrl(img: string, baseUrl: string): string {
  if (!img) return `${baseUrl}/favicon-512x512.png`;
  if (img.startsWith('http://') || img.startsWith('https://')) return img;
  return `${baseUrl}${img.startsWith('/') ? img : '/' + img}`;
}

export const GET: APIRoute = async () => {
  const baseUrl = 'https://www.skynodesuav.in';
  const products = await getCombinedProducts();

  const itemsXml = products.map((p: any) => {
    const brand = resolveBrand(p.name);
    const link = `${baseUrl}/product/${p.id}`;
    const mainImg = toAbsoluteUrl(p.image, baseUrl);
    const extraImgs = (p.images || [])
      .filter((im: string) => im && toAbsoluteUrl(im, baseUrl) !== mainImg)
      .slice(0, 3)
      .map((im: string) => `      <g:additional_image_link>${escapeXml(toAbsoluteUrl(im, baseUrl))}</g:additional_image_link>`)
      .join('\n');

    const hasDiscount = p.originalPrice && p.originalPrice > p.price;
    const basePriceXml = hasDiscount
      ? `      <g:price>${Number(p.originalPrice).toFixed(2)} INR</g:price>\n      <g:sale_price>${Number(p.price).toFixed(2)} INR</g:sale_price>`
      : `      <g:price>${Number(p.price).toFixed(2)} INR</g:price>`;

    return `    <item>
      <g:id>${escapeXml(p.id)}</g:id>
      <g:title>${escapeXml(p.name)}</g:title>
      <g:description>${escapeXml(p.description || p.name)}</g:description>
      <g:link>${escapeXml(link)}</g:link>
      <g:image_link>${escapeXml(mainImg)}</g:image_link>
${extraImgs ? extraImgs + '\n' : ''}      <g:availability>${p.inStock !== false ? 'in_stock' : 'out_of_stock'}</g:availability>
${basePriceXml}
      <g:brand>${escapeXml(brand)}</g:brand>
      <g:mpn>${escapeXml(p.id)}</g:mpn>
      <g:identifier_exists>false</g:identifier_exists>
      <g:condition>new</g:condition>
      <g:google_product_category>Toys &amp; Games &gt; Toys &gt; Radio Control &amp; Operated Toys</g:google_product_category>
      <g:product_type>${escapeXml(`SKYNODES UAV > ${p.categoryLabel || p.category || 'Aeromodelling'}`)}</g:product_type>
      <g:shipping>
        <g:country>IN</g:country>
        <g:service>Express Air Freight (Pan-India)</g:service>
        <g:price>0.00 INR</g:price>
      </g:shipping>
    </item>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>SKYNODES UAV Official Product Catalog (India)</title>
    <link>${baseUrl}</link>
    <description>Authorized India store for O.S. Max Nitro Engines, DLE Gas Engines, Futaba 2.4GHz Radios, Seagull ARF Aircraft &amp; AAA Contest Balsa Wood.</description>
${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      'X-Robots-Tag': 'all'
    }
  });
};
