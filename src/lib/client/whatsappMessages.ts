// =====================================================================
// WhatsApp Business Message Builder — Client-side
// Generates structured WhatsApp order messages for Gavran Heritage Poultry
// Business Number: 9420272066
// =====================================================================

const BUSINESS_WHATSAPP = '919420272066';

export interface OrderMessageData {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerType: string;
  items: Array<{ name: string; quantity: number; weight?: string; price: number; subtotal: number }>;
  deliveryAddress: {
    houseNo?: string;
    landmark?: string;
    area?: string;
    city?: string;
    district?: string;
    state?: string;
    pinCode?: string;
    fullAddress?: string;
    deliveryInstructions?: string;
  };
  gpsLocation?: { lat: number; lng: number; mapsLink?: string };
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  taxes: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  preferredDate: string;
  preferredTime: string;
}

export function buildBusinessWhatsAppMessage(data: OrderMessageData): string {
  let msg = `🐔 *GAVRAN HERITAGE POULTRY — NEW ORDER*\n\n`;
  msg += `📋 *Order:* ${data.orderNumber}\n`;
  msg += `👤 *Customer:* ${data.customerName}\n`;
  msg += `📱 *Phone:* +91 ${data.customerPhone}\n`;
  msg += `🏷️ *Type:* ${data.customerType}\n\n`;

  msg += `*━━━ ORDER ITEMS ━━━*\n`;
  data.items.forEach((item, i) => {
    msg += `${i + 1}. ${item.name}`;
    if (item.weight) msg += ` (${item.weight})`;
    msg += ` × ${item.quantity} = ₹${item.subtotal}\n`;
  });

  msg += `\n*━━━ PRICING ━━━*\n`;
  msg += `Subtotal: ₹${data.subtotal}\n`;
  if (data.discount > 0) msg += `Discount: -₹${data.discount}\n`;
  if (data.deliveryCharge > 0) msg += `Delivery: ₹${data.deliveryCharge}\n`;
  if (data.taxes > 0) msg += `Taxes: ₹${data.taxes}\n`;
  msg += `*TOTAL: ₹${data.totalAmount}*\n\n`;

  msg += `*━━━ DELIVERY ━━━*\n`;
  msg += `📍 ${data.deliveryAddress.fullAddress || [data.deliveryAddress.houseNo, data.deliveryAddress.area, data.deliveryAddress.city].filter(Boolean).join(', ')}\n`;
  if (data.gpsLocation?.mapsLink) msg += `📌 GPS: ${data.gpsLocation.mapsLink}\n`;
  if (data.deliveryAddress.deliveryInstructions) msg += `📝 Note: ${data.deliveryAddress.deliveryInstructions}\n`;
  msg += `📅 Date: ${data.preferredDate}\n`;
  msg += `⏰ Time: ${data.preferredTime}\n\n`;

  msg += `💳 *Payment:* ${data.paymentMethod} (${data.paymentStatus})\n\n`;
  msg += `_Order placed via Gavran Heritage Web Checkout_`;

  return `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

export function buildSimpleWhatsAppUrl(text: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

export function buildStatusUpdateMessage(
  orderNumber: string,
  customerName: string,
  customerPhone: string,
  newStatus: string,
  note?: string
): string {
  let msg = `🐔 *GAVRAN HERITAGE — ORDER UPDATE*\n\n`;
  msg += `📋 *Order:* ${orderNumber}\n`;
  msg += `👤 *Customer:* ${customerName}\n`;
  msg += `📱 *Phone:* +91 ${customerPhone}\n\n`;
  msg += `✅ *New Status:* ${newStatus}\n`;
  if (note) msg += `📝 *Note:* ${note}\n`;
  msg += `\n_Updated by Gavran Heritage Admin_`;

  return `https://wa.me/91${customerPhone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
}
