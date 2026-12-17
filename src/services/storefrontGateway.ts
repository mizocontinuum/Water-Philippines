/**
 * Storefront integration boundary.
 *
 * The React UI talks to this gateway instead of creating order references
 * inside a component. The current implementation is intentionally demo-only:
 * it creates an in-memory preview order and never contacts Odoo or processes
 * a payment. Replace this implementation with a server API adapter when the
 * Odoo 20 environment is available; keep the UI-facing contract stable.
 */

export type StorefrontPaymentMethod = 'cod' | 'installment';

export interface StorefrontOrderLineInput {
  productId: string;
  title: string;
  unitPricePhp: number;
  quantity: number;
}

export interface CreateStorefrontOrderInput {
  lines: StorefrontOrderLineInput[];
  recipient: string;
  phone: string;
  address: string;
  paymentMethod: StorefrontPaymentMethod;
}

export interface StorefrontOrder {
  orderNo: string;
  totalPhp: number;
  status: 'preview';
  mode: 'demo';
  createdAt: string;
}

export interface StorefrontGateway {
  createOrder(input: CreateStorefrontOrderInput): Promise<StorefrontOrder>;
}

const demoOrders: StorefrontOrder[] = [];

const demoStorefrontGateway: StorefrontGateway = {
  async createOrder(input) {
    const recipient = input.recipient.trim();
    const phone = input.phone.trim();
    const address = input.address.trim();

    if (!recipient || !phone || !address) {
      throw new Error('Complete the delivery details before placing the demo order.');
    }

    if (input.lines.length === 0) {
      throw new Error('Add at least one product before placing the demo order.');
    }

    const hasInvalidLine = input.lines.some(
      (line) =>
        !line.productId ||
        !line.title.trim() ||
        !Number.isFinite(line.unitPricePhp) ||
        line.unitPricePhp < 0 ||
        !Number.isInteger(line.quantity) ||
        line.quantity < 1
    );

    if (hasInvalidLine) {
      throw new Error('One or more cart items are invalid. Please review your cart.');
    }

    const totalPhp = input.lines.reduce(
      (total, line) => total + line.unitPricePhp * line.quantity,
      0
    );

    const createdAt = new Date().toISOString();
    const orderNo = `WPH-DEMO-${Date.now().toString(36).toUpperCase()}`;
    const order: StorefrontOrder = {
      orderNo,
      totalPhp,
      status: 'preview',
      mode: 'demo',
      createdAt,
    };

    // In-memory only. No customer data is persisted in browser storage or sent
    // to an external service in demo mode.
    demoOrders.unshift(order);
    return order;
  },
};

export const storefrontGateway: StorefrontGateway = demoStorefrontGateway;
export const STOREFRONT_MODE = 'demo' as const;
