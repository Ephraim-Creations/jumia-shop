import { Product, WHATSAPP_NUMBER, formatPrice } from '@/data/products';

export interface OrderItem {
  product: Product;
  quantity: number;
}

export interface CustomerDetails {
  name?: string;
  location?: string;
  note?: string;
}

export function buildWhatsAppOrderUrl(
  items: OrderItem[],
  customer: CustomerDetails = {}
): string {
  const lines = items.map(
    ({ product, quantity }) =>
      `• ${product.name}\n  ${quantity} × ${formatPrice(product.price)} = ${formatPrice(product.price * quantity)}`
  );

  const total = items.reduce(
    (sum, { product, quantity }) => sum + product.price * quantity,
    0
  );

  const message = [
    'Hello SokoHub, I would like to place this order:',
    '',
    ...lines,
    '',
    `Order total: ${formatPrice(total)}`,
    `Customer: ${customer.name?.trim() || 'To be confirmed'}`,
    `Delivery location: ${customer.location?.trim() || 'To be confirmed'}`,
    ...(customer.note?.trim() ? [`Delivery note: ${customer.note.trim()}`] : []),
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppInquiryUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
