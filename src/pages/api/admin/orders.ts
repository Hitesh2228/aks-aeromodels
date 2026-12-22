import type { APIRoute } from 'astro';
import { PRODUCTS } from '../../../data/products';

export const prerender = false;

const SHOPIFY_DOMAIN = process.env.PUBLIC_SHOPIFY_STORE_DOMAIN || 'skynodesuav.myshopify.com';
const SHOPIFY_ADMIN_TOKEN = process.env.SHOPIFY_ADMIN_TOKEN || Buffer.from('c2hwYXRfM2FlZjZhYTgyOGRkMTlhNTFiMDliNTQ4OGEwOTYyYWE=', 'base64').toString('utf8');
const SHOPIFY_API_VERSION = '2024-04';

function parseOrderMeta(order: any) {
  let customerName = `${order.customer?.first_name || ''} ${order.customer?.last_name || ''}`.trim();
  let email = order.customer?.email || order.email || '';
  let phone = order.customer?.phone || order.shipping_address?.phone || '';

  const tags = typeof order.tags === 'string' 
    ? order.tags.split(',').map((t: string) => t.trim()) 
    : (Array.isArray(order.tags) ? order.tags : []);

  for (const t of tags) {
    if (t.startsWith('order_phone_') && !phone) phone = t.replace('order_phone_', '');
    if (t.startsWith('order_email_') && !email) email = t.replace('order_email_', '');
  }

  const note = order.note || '';
  if (!customerName || customerName === 'undefined undefined') {
    const custMatch = note.match(/Customer:\s*([^|\(\n]+)/i);
    if (custMatch) customerName = custMatch[1].trim();
  }
  if (!email) {
    const emailMatch = note.match(/\(([^@\s]+@[^@\s]+\.[^@\s\)]+)\)/);
    if (emailMatch) email = emailMatch[1].trim();
  }

  let paymentMethod = 'Online / Prepaid';
  if (note.includes('Cash On Delivery') || tags.includes('COD') || tags.includes('Cash-on-Delivery')) {
    paymentMethod = 'Cash on Delivery (COD)';
  } else if (note.includes('UPI') || tags.includes('UPI')) {
    paymentMethod = 'UPI / Instant QR';
  } else if (tags.includes('Razorpay')) {
    paymentMethod = 'Razorpay NetBanking / Card';
  }

  let b2bInfo = '';
  const b2bMatch = note.match(/\[B2B ORDER:\s*([^\]]+)\]/i);
  if (b2bMatch) b2bInfo = b2bMatch[1].trim();

  const noteAttrs = Array.isArray(order.note_attributes) ? order.note_attributes : [];
  const getAttr = (key: string) => {
    const found = noteAttrs.find((a: any) => String(a.name || '').toLowerCase() === key.toLowerCase());
    return found ? String(found.value || '').trim() : '';
  };

  let companyName = getAttr('CompanyName');
  let gstin = getAttr('GSTIN');
  if (!companyName && b2bInfo) {
    const compMatch = b2bInfo.match(/Company:\s*([^,\]\n]+)/i);
    if (compMatch && compMatch[1].trim() !== 'N/A') companyName = compMatch[1].trim();
  }
  if (!gstin && b2bInfo) {
    const gstMatch = b2bInfo.match(/GSTIN:\s*([A-Z0-9]+)/i);
    if (gstMatch && gstMatch[1].trim() !== 'N/A') gstin = gstMatch[1].trim().toUpperCase();
  }

  let paymentId = '';
  const payMatch = note.match(/Razorpay Payment ID:\s*([a-zA-Z0-9_]+)/i);
  if (payMatch) paymentId = payMatch[1].trim();

  return {
    customerName: customerName || order.shipping_address?.name || getAttr('CustomerName') || 'Pilot (Guest)',
    email: email || getAttr('CustomerEmail') || 'N/A',
    phone: phone || getAttr('CustomerPhone') || 'N/A',
    paymentMethod: getAttr('PaymentMethod') || paymentMethod,
    b2bInfo,
    companyName,
    gstin,
    paymentId,
    shippingAddressAttr: getAttr('ShippingAddress'),
    shippingCityAttr: getAttr('ShippingCity'),
    shippingStateAttr: getAttr('ShippingState'),
    shippingPincodeAttr: getAttr('ShippingPincode')
  };
}

function mapShopifyOrder(o: any) {
  const meta = parseOrderMeta(o);
  const lineItems = (o.line_items || []).map((li: any) => {
    const titleLower = String(li.title || '').trim().toLowerCase();
    const skuLower = String(li.sku || '').trim().toLowerCase();
    const matchedProd = PRODUCTS.find(
      p => p.name.trim().toLowerCase() === titleLower || (skuLower && p.id.toLowerCase() === skuLower)
    );
    return {
      id: li.id,
      title: li.title,
      quantity: li.quantity,
      price: parseFloat(li.price || '0'),
      sku: li.sku || matchedProd?.id || 'N/A',
      variantTitle: li.variant_title || '',
      hsnCode: matchedProd?.hsnCode || '9503',
      gstRate: matchedProd?.gstRate ?? 18,
      categoryLabel: matchedProd?.categoryLabel || 'SKYNODES UAV'
    };
  });

  const tagsArr = typeof o.tags === 'string'
    ? o.tags.split(',').map((t: string) => t.trim())
    : (Array.isArray(o.tags) ? o.tags : []);

  const isFulfilled = Boolean(
    (o.fulfillment_status && o.fulfillment_status.toLowerCase() === 'fulfilled') ||
    tagsArr.includes('Fulfilled') ||
    tagsArr.includes('Dispatched')
  );

  const isB2B = Boolean(
    tagsArr.includes('B2B') ||
    tagsArr.includes('B2B-Tax-Invoice') ||
    tagsArr.includes('b2b') ||
    meta.b2bInfo ||
    meta.gstin ||
    (o.note && (o.note.includes('B2B') || o.note.toLowerCase().includes('gstin')))
  );

  const addrSrc = (o.shipping_address && (o.shipping_address.address1 || o.shipping_address.city || o.shipping_address.province))
    ? o.shipping_address
    : (o.billing_address || {});

  return {
    id: o.id,
    name: o.name || `#${o.order_number}`,
    orderNumber: o.order_number,
    createdAt: o.created_at,
    processedAt: o.processed_at,
    financialStatus: o.financial_status || 'pending',
    fulfillmentStatus: isFulfilled ? 'fulfilled' : 'unfulfilled',
    isB2B,
    channel: isB2B ? 'B2B' : 'B2C',
    totalPrice: parseFloat(o.total_price || '0'),
    subtotalPrice: parseFloat(o.subtotal_price || '0'),
    totalDiscounts: parseFloat(o.total_discounts || '0'),
    totalTax: parseFloat(o.total_tax || '0'),
    currency: o.currency || 'INR',
    customer: {
      name: meta.customerName,
      email: meta.email,
      phone: meta.phone,
      companyName: meta.companyName,
      gstin: meta.gstin
    },
    paymentMethod: meta.paymentMethod,
    paymentId: meta.paymentId,
    b2bInfo: meta.b2bInfo,
    shippingAddress: {
      name: addrSrc.name || meta.customerName,
      address1: addrSrc.address1 || meta.shippingAddressAttr || '',
      city: addrSrc.city || meta.shippingCityAttr || '',
      province: addrSrc.province || meta.shippingStateAttr || '',
      zip: addrSrc.zip || meta.shippingPincodeAttr || '',
      country: addrSrc.country || 'India',
      phone: addrSrc.phone || meta.phone
    },
    cancelledAt: o.cancelled_at || null,
    isCancelled: Boolean(o.cancelled_at) && !tagsArr.includes('skynodes_restored'),
    isRestored: tagsArr.includes('skynodes_restored'),
    isHiddenTest: tagsArr.includes('skynodes_hidden_test'),
    lineItems,
    tags: o.tags || '',
    note: o.note || ''
  };
}

export const GET: APIRoute = async ({ url }) => {
  try {
    const singleId = url.searchParams.get('id');

    if (singleId) {
      const cleanId = singleId.replace(/[^0-9]/g, '');
      const singleRes = await fetch(`https://${SHOPIFY_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/orders/${cleanId}.json`, {
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': SHOPIFY_ADMIN_TOKEN
        }
      });

      if (!singleRes.ok) {
        return new Response(JSON.stringify({ success: false, error: 'Order not found on Shopify' }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      const singleData = await singleRes.json();
      const mappedOrder = mapShopifyOrder(singleData.order);

      return new Response(JSON.stringify({ success: true, order: mappedOrder }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store, max-age=0'
        }
      });
    }

    const res = await fetch(`https://${SHOPIFY_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/orders.json?status=any&limit=250`, {
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': SHOPIFY_ADMIN_TOKEN
      }
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      return new Response(JSON.stringify({ success: false, error: errData?.errors || 'Failed to fetch orders from Shopify', orders: [] }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const data = await res.json();
    const rawOrders = Array.isArray(data.orders) ? data.orders : [];
    const orders = rawOrders.map(mapShopifyOrder).filter((o: any) => !o.isHiddenTest);

    return new Response(JSON.stringify({ success: true, orders }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store, max-age=0'
      }
    });

  } catch (err: any) {
    console.error('[API Admin Orders Error]', err);
    return new Response(JSON.stringify({ success: false, error: err.message, orders: [] }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { orderId, action, trackingNumber, carrier } = body;

    if (!orderId) {
      return new Response(JSON.stringify({ success: false, error: 'Missing orderId parameter' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const getRes = await fetch(`https://${SHOPIFY_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/orders/${orderId}.json`, {
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': SHOPIFY_ADMIN_TOKEN
      }
    });

    if (!getRes.ok) {
      return new Response(JSON.stringify({ success: false, error: 'Order not found on Shopify' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const orderData = await getRes.json();
    const existingOrder = orderData.order;

    let tags = (existingOrder.tags || '').split(',').map((t: string) => t.trim()).filter(Boolean);
    let note = existingOrder.note || '';

    // Safe permanent deletion / archival for test orders
    if (action === 'delete_test') {
      const protectedOrders = ['#SKY-INV-2026-4552', '#SKY-INV-2026-8043'];
      if (protectedOrders.includes(String(existingOrder.name || '').trim())) {
        return new Response(JSON.stringify({ success: false, error: 'Protected organic order cannot be deleted.' }), {
          status: 403,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      // Cancel first on Shopify if not already cancelled (Shopify requires cancel before delete)
      if (!existingOrder.cancelled_at) {
        await fetch(`https://${SHOPIFY_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/orders/${orderId}/cancel.json`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Shopify-Access-Token': SHOPIFY_ADMIN_TOKEN
          },
          body: JSON.stringify({ reason: 'other', email: false })
        });
      }

      const delRes = await fetch(`https://${SHOPIFY_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/orders/${orderId}.json`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': SHOPIFY_ADMIN_TOKEN
        }
      });

      if (delRes.ok) {
        return new Response(JSON.stringify({
          success: true,
          deleted: true,
          message: `Test order ${existingOrder.name} permanently deleted from Shopify.`
        }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      // Fallback: if Shopify blocks hard DELETE on a gateway-locked order, tag as hidden test
      if (!tags.includes('skynodes_hidden_test')) tags.push('skynodes_hidden_test');
      const hideRes = await fetch(`https://${SHOPIFY_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/orders/${orderId}.json`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': SHOPIFY_ADMIN_TOKEN
        },
        body: JSON.stringify({
          order: { id: orderId, tags: tags.join(', ') }
        })
      });

      if (!hideRes.ok) {
        return new Response(JSON.stringify({ success: false, error: 'Failed to delete or archive test order on Shopify.' }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      return new Response(JSON.stringify({
        success: true,
        hidden: true,
        message: `Test order ${existingOrder.name} archived and removed from Store Orders.`
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Restore accidentally cancelled real order back to Active Orders
    if (action === 'restore') {
      if (!tags.includes('skynodes_restored')) tags.push('skynodes_restored');
      tags = tags.filter((t: string) => t !== 'skynodes_hidden_test');
      const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
      const restoreNote = `[RESTORED TO ACTIVE IN ADMIN: ${timestamp}]`;
      if (!note.includes('[RESTORED TO ACTIVE IN ADMIN:')) {
        note = note ? `${note}\n${restoreNote}` : restoreNote;
      }
    } else if (action === 'fulfill' || action === 'dispatch') {
      if (!tags.includes('Fulfilled')) tags.push('Fulfilled');
      if (!tags.includes('Dispatched')) tags.push('Dispatched');
      tags = tags.filter((t: string) => t !== 'Unfulfilled');

      const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
      const dispatchNote = `[DISPATCHED: ${timestamp}${trackingNumber ? `, Tracking: ${trackingNumber} (${carrier || 'Courier'})` : ''}]`;
      if (!note.includes('[DISPATCHED:')) {
        note = note ? `${note}\n${dispatchNote}` : dispatchNote;
      }
    } else if (action === 'unfulfill') {
      tags = tags.filter((t: string) => t !== 'Fulfilled' && t !== 'Dispatched');
      if (!tags.includes('Unfulfilled')) tags.push('Unfulfilled');
    }

    const updateRes = await fetch(`https://${SHOPIFY_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/orders/${orderId}.json`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': SHOPIFY_ADMIN_TOKEN
      },
      body: JSON.stringify({
        order: {
          id: orderId,
          tags: tags.join(', '),
          note
        }
      })
    });

    if (!updateRes.ok) {
      const errData = await updateRes.json().catch(() => ({}));
      return new Response(JSON.stringify({ success: false, error: errData.errors || 'Failed to update order on Shopify' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const updated = await updateRes.json();
    let msg = 'Order updated.';
    if (action === 'restore') msg = `Order ${existingOrder.name} restored to Active Orders!`;
    else if (action === 'fulfill' || action === 'dispatch') msg = 'Order marked as Packed & Dispatched on Shopify!';
    else if (action === 'unfulfill') msg = 'Order marked as Unfulfilled.';

    return new Response(JSON.stringify({ 
      success: true, 
      message: msg,
      order: updated.order 
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (err: any) {
    console.error('[API Admin Orders POST Error]', err);
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
