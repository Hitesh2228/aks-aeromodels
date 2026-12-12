/**
 * GA4 Enhanced Ecommerce dataLayer helpers for GTM (GTM-KLW96H4Q).
 * Follows Google's official GA4 ecommerce specification.
 */

declare global {
  interface Window {
    dataLayer?: any[];
  }
}

export interface GA4Item {
  item_id: string;
  item_name: string;
  item_brand?: string;
  item_category?: string;
  price: number;
  quantity: number;
}

function toGA4Item(product: any, quantity = 1): GA4Item {
  return {
    item_id: String(product?.id || product?.sku || product?.handle || 'unknown'),
    item_name: String(product?.name || product?.title || 'SKYNODES UAV Product'),
    item_brand: 'SKYNODES UAV',
    item_category: String(product?.categoryLabel || product?.category || 'Aeromodelling'),
    price: Number(product?.price || 0),
    quantity: Number(quantity || 1)
  };
}

function pushEcommerceEvent(eventName: string, ecommercePayload: Record<string, any>) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  // Clear previous ecommerce object per GA4 GTM best practice
  window.dataLayer.push({ ecommerce: null });
  window.dataLayer.push({
    event: eventName,
    ecommerce: {
      currency: 'INR',
      ...ecommercePayload
    }
  });
}

export function trackViewItem(product: any) {
  if (!product) return;
  const item = toGA4Item(product, 1);
  pushEcommerceEvent('view_item', {
    value: item.price,
    items: [item]
  });
}

export function trackAddToCart(product: any, quantity = 1) {
  if (!product) return;
  const item = toGA4Item(product, quantity);
  pushEcommerceEvent('add_to_cart', {
    value: Math.round(item.price * item.quantity * 100) / 100,
    items: [item]
  });
}

export function trackBeginCheckout(cartItems: Array<{ product: any; quantity: number }>, totalValue: number, couponCode?: string) {
  if (!cartItems || cartItems.length === 0) return;
  const items = cartItems.map(ci => toGA4Item(ci.product, ci.quantity));
  const payload: Record<string, any> = {
    value: Number(totalValue || 0),
    items
  };
  if (couponCode) payload.coupon = couponCode;
  pushEcommerceEvent('begin_checkout', payload);
}

export function trackPurchase(order: {
  orderId: string;
  total: number;
  gst?: number;
  appliedCouponCode?: string;
  items: Array<{ product: any; quantity: number }>;
}) {
  if (!order || !order.orderId) return;
  const items = (order.items || []).map(ci => toGA4Item(ci.product, ci.quantity));
  const payload: Record<string, any> = {
    transaction_id: String(order.orderId),
    value: Number(order.total || 0),
    tax: Number(order.gst || 0),
    shipping: 0,
    items
  };
  if (order.appliedCouponCode) payload.coupon = order.appliedCouponCode;
  pushEcommerceEvent('purchase', payload);
}
