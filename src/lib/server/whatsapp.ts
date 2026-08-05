// WhatsApp Business API Webhook & Payload Engine

export interface WhatsAppOrderPayload {
  customerName: string;
  mobileNumber: string;
  deliveryAddress: string;
  items: Array<{ name: string; quantity: number; price: number }>;
  orderValue: number;
  deliverySlot: string;
  paymentMethod: string;
  orderId: string;
}

export function buildWhatsAppBusinessMessage(data: WhatsAppOrderPayload): string {
  let itemsFormatted = '';
  data.items.forEach((item, index) => {
    itemsFormatted += `${index + 1}. ${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
  });

  return `*GAVRAN HERITAGE POULTRY - OFFICIAL ORDER CONFIRMATION*

*Order ID:* ${data.orderId}
*Customer Name:* ${data.customerName}
*Mobile Number:* ${data.mobileNumber}
*Delivery Address:* ${data.deliveryAddress}

*Order Items:*
${itemsFormatted}
*Total Value:* ₹${data.orderValue}
*Preferred Slot:* ${data.deliverySlot}
*Payment Method:* ${data.paymentMethod}

_Thank you for supporting community-raised native poultry!_`;
}

export function parseWhatsAppWebhook(body: any): { event: string; phone: string; text: string } | null {
  try {
    const entry = body?.entry?.[0];
    const changes = entry?.changes?.[0];
    const message = changes?.value?.messages?.[0];

    if (!message) return null;

    return {
      event: 'message_received',
      phone: message.from,
      text: message.text?.body || '',
    };
  } catch (err) {
    return null;
  }
}
