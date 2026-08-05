import crypto from 'crypto';

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || 'rzp_test_gavran_heritage_2026';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || 'rzp_secret_gavran_heritage_key';

export interface RazorpayOrderResponse {
  id: string;
  entity: string;
  amount: number;
  currency: string;
  receipt: string;
  status: string;
  created_at: number;
}

export function createRazorpayOrderPayload(amountInRupees: number, receiptId: string): {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
} {
  const amountInPaise = Math.round(amountInRupees * 100);
  const order_id = `order_rzp_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  return {
    key: RAZORPAY_KEY_ID,
    amount: amountInPaise,
    currency: 'INR',
    name: 'Gavran Heritage Poultry',
    description: 'Fresh Native Poultry & Farm Produce Order',
    order_id: order_id,
  };
}

export function verifyRazorpaySignature(
  razorpayOrderId: string,
  razorpayPaymentId: string,
  razorpaySignature: string
): boolean {
  const payload = `${razorpayOrderId}|${razorpayPaymentId}`;
  const expectedSignature = crypto
    .createHmac('sha256', RAZORPAY_KEY_SECRET)
    .update(payload)
    .digest('hex');

  return expectedSignature === razorpaySignature;
}

export function generateUpiDeepLink(
  payeeVpa: string = 'narulink@upi',
  payeeName: string = 'Gavran Heritage Poultry',
  amount: number,
  transactionNote: string
): string {
  return `upi://pay?pa=${encodeURIComponent(payeeVpa)}&pn=${encodeURIComponent(payeeName)}&am=${amount.toFixed(2)}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;
}
