import { PRODUCTS as staticProducts, type Product } from '../data/products';
import { formatCleanProductTitle } from './productTitleHelper';
import { getAllAdminProducts } from './shopifyAdmin';

export interface ShopifyProduct {
  id: string;
  safeId: string;
  title: string;
  handle: string;
  description: string;
  vendor: string;
  productType: string;
  tags: string[];
  price: number;
  compareAtPrice: number;
  currencyCode: string;
  imageUrl: string;
  images: string[];
  imageAlt: string;
  variantId: string;
  availableForSale: boolean;
  stock?: number;
}

const SHOPIFY_DOMAIN = (typeof import.meta !== 'undefined' && import.meta.env?.PUBLIC_SHOPIFY_STORE_DOMAIN) || "skynodesuav.myshopify.com";
const SHOPIFY_TOKEN = (typeof import.meta !== 'undefined' && import.meta.env?.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN) || "ec578fcbf0e0c5a4b6234c56dd36288a";
const SHOPIFY_API_VERSION = (typeof import.meta !== 'undefined' && import.meta.env?.PUBLIC_SHOPIFY_API_VERSION) || "2024-04";

export async function fetchShopifyStorefront<T = any>(query: string, variables: Record<string, any> = {}): Promise<T | null> {
  try {
    const res = await fetch(`https://${SHOPIFY_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json?_t=${Date.now()}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': SHOPIFY_TOKEN,
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      },
      cache: 'no-store',
      body: JSON.stringify({ query, variables })
    });

    if (!res.ok) {
      console.error(`[Shopify Error] HTTP status ${res.status}`);
      return null;
    }

    const json = await res.json();
    if (json.errors) {
      console.error("[Shopify GraphQL Errors]", json.errors);
    }
    return json.data;
  } catch (err) {
    console.error("[Shopify Fetch Exception]", err);
    return null;
  }
}

// 1. Fetch All Active Products from Shopify Storefront
export async function getAllShopifyProducts(): Promise<ShopifyProduct[]> {
  const query = `
    query getProducts {
      products(first: 250, sortKey: UPDATED_AT, reverse: true) {
        edges {
          node {
            id
            title
            handle
            description
            vendor
            productType
            tags
            totalInventory
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 10) {
              edges {
                node {
                  url
                  altText
                }
              }
            }
            variants(first: 1) {
              edges {
                node {
                  id
                  price {
                    amount
                    currencyCode
                  }
                  compareAtPrice {
                    amount
                    currencyCode
                  }
                  availableForSale
                  quantityAvailable
                }
              }
            }
          }
        }
      }
    }
  `;

  let items: ShopifyProduct[] = [];
  try {
    const data = await fetchShopifyStorefront(query);
    if (data?.products?.edges) {
      items = data.products.edges.map((edge: any) => {
        const node = edge.node;
        const variantNode = node.variants?.edges?.[0]?.node;
        const imageEdges = node.images?.edges || [];
        const imageList = imageEdges.map((e: any) => e.node?.url).filter(Boolean);
        const mainImg = imageList[0] || "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=800";
        const rawId = node.id;
        const numericId = rawId.includes('/') ? rawId.split('/').pop() : rawId;
        const safeId = `shopify-${numericId}`;
        const priceVal = parseFloat(node.priceRange?.minVariantPrice?.amount || variantNode?.price?.amount || "0");
        const compareAtVal = parseFloat(variantNode?.compareAtPrice?.amount || "0");

        const rawTotalInv = typeof node.totalInventory === 'number' ? node.totalInventory : null;
        const rawQtyAvail = typeof variantNode?.quantityAvailable === 'number' ? variantNode.quantityAvailable : null;
        let isAvail = variantNode?.availableForSale ?? true;
        if (rawTotalInv !== null && rawTotalInv <= 0) isAvail = false;
        else if (rawQtyAvail !== null && rawQtyAvail <= 0) isAvail = false;

        return {
          id: node.id,
          safeId,
          title: node.title,
          handle: node.handle || safeId,
          description: node.description || "",
          vendor: node.vendor || "SKYNODES UAV",
          productType: node.productType || "Aeromodel",
          tags: Array.isArray(node.tags) ? node.tags : [],
          price: priceVal,
          compareAtPrice: compareAtVal,
          currencyCode: node.priceRange?.minVariantPrice?.currencyCode || "INR",
          imageUrl: mainImg,
          images: imageList.length > 0 ? imageList : [mainImg],
          imageAlt: imageEdges[0]?.node?.altText || node.title,
          variantId: variantNode?.id || "",
          availableForSale: isAvail,
          stock: rawTotalInv ?? rawQtyAvail ?? (isAvail ? 10 : 0)
        };
      });
    }
  } catch (err) {
    console.error("[Storefront query error]", err);
  }

  // Merge with Admin REST API so ANY newly created or edited product appears immediately!
  try {
    const adminRes = await getAllAdminProducts();
    if (adminRes.success && Array.isArray(adminRes.products)) {
      const existingHandles = new Set(items.map(i => i.handle?.toLowerCase()));
      const existingIds = new Set(items.map(i => i.id));
      const existingNumericIds = new Set(items.map(i => i.id.replace(/[^0-9]/g, '')));

      for (const ap of adminRes.products) {
        const apHandle = (ap.handle || '').toLowerCase();
        const apId = String(ap.id);

        if (!existingHandles.has(apHandle) && !existingIds.has(apId) && !existingNumericIds.has(apId)) {
          // New product created via Admin API that is not yet in Storefront GraphQL!
          items.unshift({
            id: apId,
            safeId: `shopify-${apId}`,
            title: ap.title,
            handle: ap.handle || `shopify-${apId}`,
            description: ap.rawBodyHtml || ap.description || '',
            vendor: ap.vendor || 'SKYNODES UAV',
            productType: ap.productType || ap.category || 'Aeromodel',
            tags: Array.isArray(ap.tags) ? ap.tags : (typeof ap.tags === 'string' ? ap.tags.split(',').map((t: string) => t.trim()) : []),
            price: ap.price,
            compareAtPrice: ap.compareAtPrice,
            currencyCode: 'INR',
            imageUrl: ap.images?.[0] || 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=800',
            images: ap.images || [],
            imageAlt: ap.title,
            variantId: apId,
            availableForSale: true,
            stock: ap.stock !== undefined ? ap.stock : 0
          });
        } else {
          // If already in items, enrich description if admin has embedded metadata comment!
          const match = items.find(i => i.handle?.toLowerCase() === apHandle || i.id === apId || i.id.replace(/[^0-9]/g, '') === apId);
          if (match) {
            if (ap.rawBodyHtml && ap.rawBodyHtml.includes('<!-- SKYNODES_METADATA:')) {
              match.description = ap.rawBodyHtml;
            }
            if (ap.stock !== undefined) {
              match.stock = ap.stock;
            }
          }
        }
      }
    }
  } catch (adminErr) {
    console.warn('[Admin fallback in getAllShopifyProducts failed]', adminErr);
  }

  // Filter out mock demo items so official aeromodelling client products display 100%
  return items.filter((p: any) => 
    !p.title.toLowerCase().includes('snowboard') && 
    !p.title.toLowerCase().includes('ski wax') &&
    !p.title.toLowerCase().includes('gift card')
  );
}

// Helper: Convert Shopify product to standard site Product format
export function mapShopifyToProduct(sp: ShopifyProduct, idx = 0): Product {
  let embeddedMetadata: any = null;
  if (sp.description) {
    const match = sp.description.match(/<!-- SKYNODES_METADATA: ([\s\S]*?) -->/);
    if (match && match[1]) {
      try {
        embeddedMetadata = JSON.parse(match[1]);
      } catch (e) {
        // Non-blocking
      }
    }
  }

  const price = Math.round(sp.price);
  const compareAtPrice = Math.round(sp.compareAtPrice);
  const origPrice = compareAtPrice > price ? compareAtPrice : Math.round(price * 1.2);
  const pctOff = origPrice > price ? Math.round(((origPrice - price) / origPrice) * 100) : 0;

  const tagsLower = (sp.tags || []).map(t => t.toLowerCase().trim());

  // Check tags for Bestseller, Crazy Deal, New Arrival, Hero Slider
  const isBestsellerTag = tagsLower.some(t => t === 'bestseller' || t === 'best-seller' || t === 'best seller' || t.includes('bestseller'));
  const isCrazyDealTag = tagsLower.some(t => t === 'crazy-deal' || t === 'crazydeal' || t === 'crazy deal' || t.includes('crazy'));
  const isNewArrivalTag = tagsLower.some(t => t === 'new' || t === 'new-arrival' || t === 'new arrival');

  let isHeroTag = false;
  let heroOrder = 99;
  for (const raw of (sp.tags || [])) {
    const t = raw.trim().toLowerCase();
    if (t === 'hero' || t === 'hero-slider' || t === 'slider') {
      isHeroTag = true;
      heroOrder = Math.min(heroOrder, 50);
    } else if (t.startsWith('hero:') || t.startsWith('slider:')) {
      isHeroTag = true;
      const num = parseInt(t.split(':')[1]?.trim() || '99', 10);
      if (!isNaN(num)) heroOrder = num;
    }
  }

  function getTagValue(prefix: string): string | undefined {
    if (!sp.tags || !Array.isArray(sp.tags)) return undefined;
    const p = prefix.toLowerCase();
    for (const raw of sp.tags) {
      const t = raw.trim();
      const tLower = t.toLowerCase();
      if (tLower.startsWith(p)) {
        const remainder = t.substring(prefix.length).trim();
        if (remainder.startsWith(':') || remainder.startsWith('-')) {
          return remainder.substring(1).trim();
        }
      }
    }
    return undefined;
  }

  let customBadge = pctOff > 0 ? `${pctOff}% OFF` : 'SPECIAL OFFER';
  const badgeVal = getTagValue('badge');
  if (badgeVal) {
    customBadge = badgeVal;
  }

  const heroBadge = getTagValue('hero-badge') || getTagValue('herobadge');
  const heroSub = getTagValue('hero-sub') || getTagValue('herosub');

  // Parse Configurable Prepaid Discount Tag (e.g. "prepaid:10%", "prepaid: 7%", "prepaid : 10")
  let prepaidDiscountPct = 5;
  const prepaidVal = getTagValue('prepaid');
  if (prepaidVal) {
    const parsed = parseInt(prepaidVal.replace(/[^0-9]/g, ''), 10);
    if (!isNaN(parsed) && parsed > 0 && parsed <= 90) {
      prepaidDiscountPct = parsed;
    }
  }

  // Parse Configurable GST Rate Tag (e.g. "gst:12%", "gst: 12%", "gst: 28%", "gst:5%")
  let gstRate: number = 18;
  const gstVal = getTagValue('gst');
  if (gstVal) {
    const parsed = parseInt(gstVal.replace(/[^0-9]/g, ''), 10);
    if (!isNaN(parsed) && parsed >= 0 && parsed <= 40) {
      gstRate = parsed;
    }
  }

  // Parse Configurable HSN Code Tag (e.g. "hsn:95030020" or "hsn: 84071000")
  let hsnCode: string | undefined = undefined;
  const hsnVal = getTagValue('hsn');
  if (hsnVal) {
    hsnCode = hsnVal;
  }

  const basePrice = Math.round(price / (1 + gstRate / 100));

  // Parse Configurable Warranty Tag (e.g. "warranty:2-Year", "warranty: 6-Months")
  let warrantyPeriod: string | undefined = undefined;
  const warrantyVal = getTagValue('warranty');
  if (warrantyVal) {
    warrantyPeriod = warrantyVal;
  }

  // Parse Configurable YouTube Video Tag (e.g. "yt:l4J81G3H5e0" or "video:https://youtu.be/...")
  let youtubeVideoId: string | undefined = undefined;
  const videoVal = getTagValue('yt') || getTagValue('video');
  if (videoVal) {
    if (videoVal.includes('v=')) {
      youtubeVideoId = videoVal.split('v=')[1]?.split('&')[0];
    } else if (videoVal.includes('youtu.be/')) {
      youtubeVideoId = videoVal.split('youtu.be/')[1]?.split('?')[0];
    } else if (videoVal) {
      youtubeVideoId = videoVal;
    }
  }

  // Parse Configurable Best Selling Combo Paired Product Tag (e.g. "combo:acc-13")
  let comboId: string | undefined = undefined;
  const comboVal = getTagValue('combo');
  if (comboVal) comboId = comboVal;

  // Parse Material / Ingredients Tag (e.g. "material:Aircraft aluminum, balsa wood, steel crankshaft")
  let materialText: string | undefined = undefined;
  const matVal = getTagValue('material');
  if (matVal) materialText = matVal;

  // Parse How To Use / Break-In Steps Tag (e.g. "howtouse:Run 3 cycles at idle before flying")
  let howToUseText: string | undefined = undefined;
  const useVal = getTagValue('howtouse') || getTagValue('use');
  if (useVal) howToUseText = useVal;

  // Parse FAQ Tag (single tag "faq:Q: ... A: ... | Q: ... A: ..." or individual "faq1:...", "faq2:...")
  let faqList: Array<{ q: string; a: string }> | undefined = undefined;
  const faqVal = getTagValue('faq');
  if (faqVal) {
    const parts = faqVal.split('|');
    faqList = parts.map(p => {
      const m = p.match(/Q:\s*(.*?)\s*A:\s*(.*)/i);
      if (m) return { q: m[1].trim(), a: m[2].trim() };
      return { q: 'FAQ', a: p.trim() };
    }).filter(f => f.a);
  } else {
    const numberedFaqs: Array<{ q: string; a: string }> = [];
    for (let i = 1; i <= 10; i++) {
      const fVal = getTagValue(`faq${i}`);
      if (fVal) {
        const m = fVal.match(/Q:\s*(.*?)\s*A:\s*(.*)/i);
        if (m) numberedFaqs.push({ q: m[1].trim(), a: m[2].trim() });
        else numberedFaqs.push({ q: `FAQ ${i}`, a: fVal.trim() });
      }
    }
    if (numberedFaqs.length > 0) faqList = numberedFaqs;
  }

  // Parse 4 Trust Badges Tag (single tag "trust:A | B | C" or individual "trust1:...", "trust2:...")
  let trustBadges: string[] | undefined = undefined;
  const trustVal = getTagValue('trust');
  if (trustVal) {
    trustBadges = trustVal.split(/[|/]/).map(b => b.trim()).filter(Boolean);
  } else {
    const numberedTrust: string[] = [];
    for (let i = 1; i <= 10; i++) {
      const tVal = getTagValue(`trust${i}`);
      if (tVal) numberedTrust.push(tVal.trim());
    }
    if (numberedTrust.length > 0) trustBadges = numberedTrust;
  }

  // Parse Notes in This Set Tag (single tag "notes:Name - Desc | Name - Desc" or individual "note1:...", "note2:...")
  function parseNoteItem(raw: string): { name: string; desc: string } {
    const s = raw.trim();
    // Prioritize ' - ' (with spaces) so hyphenated model codes like 'E-4040 Silencer' aren't prematurely cut!
    let idx = s.indexOf(' - ');
    let delimLen = 3;
    if (idx === -1) {
      idx = s.indexOf(' : ');
      delimLen = 3;
    }
    if (idx === -1) {
      idx = s.indexOf(': ');
      delimLen = 2;
    }
    if (idx === -1) {
      idx = s.indexOf(' | ');
      delimLen = 3;
    }
    if (idx > -1) {
      return { name: s.substring(0, idx).trim(), desc: s.substring(idx + delimLen).trim() };
    }
    return { name: s, desc: '' };
  }

  let notesInSet: Array<{ name: string; desc: string }> | undefined = undefined;
  const notesVal = getTagValue('notes');
  if (notesVal) {
    notesInSet = notesVal.split('|').map(parseNoteItem).filter(n => n.name);
  } else {
    const numberedNotes: Array<{ name: string; desc: string }> = [];
    for (let i = 1; i <= 10; i++) {
      const nVal = getTagValue(`note${i}`);
      if (nVal) {
        const item = parseNoteItem(nVal);
        if (item.name) numberedNotes.push(item);
      }
    }
    if (numberedNotes.length > 0) notesInSet = numberedNotes;
  }

  // Parse Where To Fly Applications Tag (single tag "fly:A | B | C" or individual "fly1:...", "fly2:...")
  let whereToFly: string[] | undefined = undefined;
  const flyVal = getTagValue('fly');
  if (flyVal) {
    whereToFly = flyVal.split(/[|/]/).map(f => f.trim()).filter(Boolean);
  } else {
    const numberedFly: string[] = [];
    for (let i = 1; i <= 10; i++) {
      const fVal = getTagValue(`fly${i}`);
      if (fVal) numberedFly.push(fVal.trim());
    }
    if (numberedFly.length > 0) whereToFly = numberedFly;
  }

  // Parse Vibes Tag (e.g. "vibes:Versatile, confident, bold, high-performance flight")
  let vibesText: string | undefined = undefined;
  const vibesVal = getTagValue('vibes');
  if (vibesVal) vibesText = vibesVal;

  const catList: Array<{ id: 'engine' | 'radio-receiver' | 'aeromodels' | 'balsa-wood' | 'accessories'; label: string }> = [
    { id: 'engine', label: 'Engine' },
    { id: 'radio-receiver', label: 'Radio & Receiver' },
    { id: 'aeromodels', label: 'Seagull Aeromodels' },
    { id: 'balsa-wood', label: 'Balsa Wood' },
    { id: 'accessories', label: 'Aeromodel Accessories' }
  ];

  const titleLower = (sp.title || '').toLowerCase();
  const typeLower = (sp.productType || '').toLowerCase();

  let assignedCat = catList[2]; // Default to Seagull Aeromodels
  if (
    titleLower.includes('glow plug') ||
    titleLower.includes('tygon') ||
    titleLower.includes('tubing') ||
    titleLower.includes('drill guide') ||
    titleLower.includes('battery checker') ||
    titleLower.includes('simulator') ||
    titleLower.includes('ignitor') ||
    titleLower.includes('starter') ||
    titleLower.includes('fuel pump')
  ) {
    assignedCat = catList[4];
  } else if (
    titleLower.includes('engine') || 
    typeLower.includes('engine') || 
    tagsLower.includes('engine') ||
    titleLower.includes('nitro') || 
    titleLower.includes('gasoline') || 
    titleLower.includes('o.s.') || 
    titleLower.includes('os max') ||
    (titleLower.includes('stroke') && !titleLower.includes('arf') && !titleLower.includes('trainer') && !titleLower.includes('sea'))
  ) {
    assignedCat = catList[0];
  } else if (
    titleLower.includes('radio') || 
    titleLower.includes('receiver') || 
    titleLower.includes('futaba') || 
    titleLower.includes('transmitter') || 
    typeLower.includes('radio') ||
    tagsLower.includes('radio') ||
    tagsLower.includes('receiver') ||
    titleLower.includes('telemetry')
  ) {
    assignedCat = catList[1];
  } else if (
    titleLower.includes('balsa') || 
    titleLower.includes('wood') || 
    titleLower.includes('plywood') || 
    titleLower.includes('sheet') || 
    typeLower.includes('balsa') ||
    tagsLower.includes('balsa')
  ) {
    assignedCat = catList[3];
  } else if (
    titleLower.includes('servo') || 
    titleLower.includes('propeller') || 
    titleLower.includes('accessory') || 
    titleLower.includes('accessories') || 
    titleLower.includes('spinner') || 
    titleLower.includes('wheel') || 
    titleLower.includes('fuel tank') || 
    typeLower.includes('accessory') ||
    tagsLower.includes('accessory') ||
    tagsLower.includes('accessories')
  ) {
    assignedCat = catList[4];
  } else if (
    typeLower.includes('aeromodel') || 
    typeLower.includes('seagull') || 
    tagsLower.includes('aeromodels') || 
    tagsLower.includes('aeromodel') || 
    tagsLower.includes('seagull') ||
    titleLower.includes('sea') || 
    titleLower.includes('boomerang') || 
    titleLower.includes('trainer') || 
    titleLower.includes('arf') || 
    titleLower.includes('yak') || 
    titleLower.includes('pilatus') || 
    titleLower.includes('decathlon') || 
    titleLower.includes('edge') || 
    titleLower.includes('extra') || 
    titleLower.includes('bi-plane') ||
    titleLower.includes('plane') ||
    titleLower.includes('aircraft')
  ) {
    assignedCat = catList[2];
  }

  const prodId = sp.handle || sp.safeId || sp.id;
  const staticProd = staticProducts.find(p => 
    p.id === prodId || 
    p.handle === sp.handle || 
    p.id === sp.handle ||
    (sp.handle && p.id.toLowerCase() === sp.handle.toLowerCase()) ||
    p.name.toLowerCase().trim() === (sp.title || '').toLowerCase().trim()
  );

  const nonPlaceholderShopifyImgs = (sp.images || []).filter(u => u && !u.includes('photo-1') && !u.includes('unsplash.com'));
  const resolvedMainImage = nonPlaceholderShopifyImgs.length > 0
    ? nonPlaceholderShopifyImgs[0]
    : (staticProd?.image || sp.imageUrl);
  const resolvedGallery = nonPlaceholderShopifyImgs.length > 0
    ? nonPlaceholderShopifyImgs
    : (staticProd?.images && staticProd.images.length > 0 ? staticProd.images : [resolvedMainImage]);

  // Parse any dynamic specs from Shopify tags (format: "spec:Key=Value" or "spec:Key:Value")
  const dynamicSpecs: Record<string, string> = {};
  for (const raw of (sp.tags || [])) {
    const t = raw.trim();
    if (t.toLowerCase().startsWith('spec:')) {
      const rest = t.substring(5).trim();
      const eqIdx = rest.indexOf('=') !== -1 ? rest.indexOf('=') : rest.indexOf(':');
      if (eqIdx !== -1) {
        let k = rest.substring(0, eqIdx).trim();
        if (k === 'WingArea') k = 'Wing Area';
        const v = rest.substring(eqIdx + 1).trim();
        if (k && v) {
          const existingStaticVal = staticProd?.specs?.[k];
          // Avoid overwriting full static specs when Shopify splits a tag value on commas (e.g. "16,000 RPM")
          if (existingStaticVal && existingStaticVal.startsWith(v + ',')) {
            dynamicSpecs[k] = existingStaticVal;
          } else {
            dynamicSpecs[k] = v;
          }
        }
      }
    }
  }

  const mergedSpecs = Object.keys(dynamicSpecs).length > 0
    ? { ...(staticProd?.specs || {}), ...dynamicSpecs }
    : (staticProd?.specs || { Vendor: sp.vendor, Type: sp.productType, Status: sp.availableForSale ? 'In Stock' : 'Out of Stock' });

  const cleanDescription = (sp.description || '')
    .replace(/<!-- SKYNODES_METADATA: [\s\S]*? -->/g, '')
    .trim();

  const finalSpecs = embeddedMetadata?.specs && Object.keys(embeddedMetadata.specs).length > 0
    ? embeddedMetadata.specs
    : mergedSpecs;

  const finalStock = embeddedMetadata?.stock !== undefined
    ? embeddedMetadata.stock
    : (sp.stock !== undefined ? sp.stock : (staticProd?.stock ?? (sp.availableForSale ? 1 : 0)));

  return {
    id: prodId,
    handle: sp.handle,
    name: (sp.title && sp.title.trim().length > 0) ? formatCleanProductTitle(sp.title) : (staticProd?.name || ''),
    category: embeddedMetadata?.category || assignedCat.id,
    categoryLabel: embeddedMetadata?.category ? embeddedMetadata.category.toUpperCase() : assignedCat.label,
    subCategory: embeddedMetadata?.subCategory || '',
    tags: Array.isArray(sp.tags) ? sp.tags : (typeof sp.tags === 'string' ? sp.tags.split(',').map((t: string) => t.trim()) : []),
    price: price,
    originalPrice: origPrice,
    discountBadge: (origPrice > price && Math.round(((origPrice - price) / origPrice) * 100) > 0)
      ? `${Math.round(((origPrice - price) / origPrice) * 100)}% OFF`
      : (embeddedMetadata?.discountBadge || customBadge || staticProd?.discountBadge),
    prepaidDiscountPct,
    gstRate: embeddedMetadata?.gstRate ?? (gstVal ? gstRate : (staticProd?.gstRate || 18)),
    hsnCode: embeddedMetadata?.hsnCode || hsnCode || staticProd?.hsnCode || '95030020',
    basePrice: basePrice || staticProd?.basePrice,
    stock: finalStock,
    warrantyPeriod: embeddedMetadata?.warrantyPeriod || warrantyPeriod || staticProd?.warrantyPeriod || '1-Year Official Warranty',
    youtubeVideoId: embeddedMetadata?.youtubeVideoId || youtubeVideoId || staticProd?.youtubeVideoId,
    rating: staticProd?.rating || 4.9,
    reviewsCount: staticProd?.reviewsCount || 3,
    isBestseller: embeddedMetadata?.isBestseller ?? isBestsellerTag,
    isNewArrival: embeddedMetadata?.isNewArrival ?? isNewArrivalTag,
    isCrazyDeal: embeddedMetadata?.isCrazyDeal ?? isCrazyDealTag,
    isHero: embeddedMetadata?.isHero ?? isHeroTag,
    heroOrder: embeddedMetadata?.heroOrder ?? heroOrder,
    heroBadge: heroBadge,
    heroSub: heroSub,
    isFromShopify: true,
    image: resolvedMainImage,
    images: resolvedGallery,
    description: (cleanDescription && cleanDescription.length > 0) ? cleanDescription : (staticProd?.description || 'Official SKYNODES UAV product synced live from Shopify Storefront.'),
    specs: finalSpecs,
    inStock: finalStock > 0,
    variantId: sp.variantId,
    comboId: embeddedMetadata?.comboId || comboId || staticProd?.comboId,
    materialText: embeddedMetadata?.materialText || materialText || staticProd?.materialText,
    howToUseText: embeddedMetadata?.howToUseText || howToUseText || staticProd?.howToUseText,
    faqList: (embeddedMetadata?.faqList && embeddedMetadata.faqList.length > 0) ? embeddedMetadata.faqList : (faqList || staticProd?.faqList),
    trustBadges: (embeddedMetadata?.trustBadges && embeddedMetadata.trustBadges.length > 0) ? embeddedMetadata.trustBadges : (trustBadges || staticProd?.trustBadges),
    notesInSet: (embeddedMetadata?.notesInSet && embeddedMetadata.notesInSet.length > 0) ? embeddedMetadata.notesInSet : (notesInSet || staticProd?.notesInSet),
    whereToFly: prodId === 'sea-7'
      ? ['Trainer Flight', 'Club Flying', 'Weekend Sport', 'Beginner Solo']
      : ((embeddedMetadata?.whereToFly && embeddedMetadata.whereToFly.length > 0) ? embeddedMetadata.whereToFly : (whereToFly || staticProd?.whereToFly)),
    vibesText: embeddedMetadata?.vibesText || vibesText || staticProd?.vibesText
  };
}

// Get Combined Products for Static Routes & Registry
export async function getCombinedProducts(): Promise<Product[]> {
  const shopifyList = await getAllShopifyProducts();
  const convertedShopify = shopifyList.map((sp, idx) => mapShopifyToProduct(sp, idx));
  
  if (convertedShopify.length === 0) {
    return staticProducts;
  }

  const shopifyIds = new Set(convertedShopify.map(p => p.id));
  const shopifyHandles = new Set(convertedShopify.map(p => p.handle).filter(Boolean));
  
  const filteredStatic = staticProducts.filter(p => !shopifyIds.has(p.id) && !shopifyHandles.has(p.id));

  return [...convertedShopify, ...filteredStatic];
}

// 2. Sync Cart / Order to Shopify Storefront API and Return Official Checkout URL
export async function syncCartToShopifyStorefront(order: any): Promise<string> {
  try {
    const lines = (order.items || []).map((item: any) => {
      let variantId = item.product?.variantId || item.product?.id || "";
      if (!variantId.startsWith('gid://')) {
        const num = variantId.replace(/[^0-9]/g, '');
        variantId = num ? `gid://shopify/ProductVariant/${num}` : `gid://shopify/ProductVariant/53673599598868`;
      }
      return {
        merchandiseId: variantId,
        quantity: item.quantity || 1
      };
    });

    const mutation = `
      mutation createCart($input: CartInput!) {
        cartCreate(input: $input) {
          cart {
            id
            checkoutUrl
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    const validEmail = order.customer.email && order.customer.email.includes('@') ? order.customer.email : 'pilot@gmail.com';

    const variables = {
      input: {
        lines,
        buyerIdentity: {
          email: validEmail
        }
      }
    };

    const res = await fetchShopifyStorefront(mutation, variables);
    const checkoutUrl = res?.cartCreate?.cart?.checkoutUrl;

    if (checkoutUrl) {
      return checkoutUrl;
    }
  } catch (err) {
    console.error('[Shopify Cart Sync Exception]', err);
  }

  // Fallback to Shopify Cart permalink
  return buildShopifyCheckoutUrl(order.items);
}

// 3. Generate Shopify Direct Checkout URL or Cart Permalink
export function buildShopifyCheckoutUrl(cartItems: any[]): string {
  if (!cartItems || cartItems.length === 0) {
    return `https://${SHOPIFY_DOMAIN}/cart`;
  }

  const validLines = cartItems.map(item => {
    let variantId = item.product?.variantId || item.variantId || item.product?.id || "";
    if (variantId.includes("ProductVariant/")) {
      variantId = variantId.split("ProductVariant/")[1];
    } else if (variantId.includes("Product/")) {
      variantId = variantId.split("Product/")[1];
    }
    return { variantId, quantity: item.quantity || 1 };
  }).filter(l => l.variantId);

  if (validLines.length === 0) {
    return `https://${SHOPIFY_DOMAIN}/cart`;
  }

  const permalink = validLines.map(l => `${l.variantId}:${l.quantity}`).join(",");
  return `https://${SHOPIFY_DOMAIN}/cart/${permalink}`;
}
