// ─── modules/shopper/store/ordersSlice.test.ts ───────────────────────────────
import ordersReducer, { placeOrder } from './ordersSlice';
import { Order } from '../../../core/types';

const SAMPLE_ORDER: Order = {
  id: 'order-abc',
  items: [
    { shoeId: '1', size: 9,  qty: 1 },
    { shoeId: '2', size: 10, qty: 2 },
  ],
  total: 380,
  date: '2024-01-15T10:00:00.000Z',
};

describe('ordersSlice', () => {
  it('has empty items as initial state', () => {
    expect(ordersReducer(undefined, { type: 'unknown' })).toEqual({ items: [] });
  });

  describe('placeOrder', () => {
    it('adds a new order to the list', () => {
      const state = ordersReducer({ items: [] }, placeOrder(SAMPLE_ORDER));
      expect(state.items).toHaveLength(1);
      expect(state.items[0]).toEqual(SAMPLE_ORDER);
    });

    it('appends multiple orders correctly', () => {
      const order2: Order = { ...SAMPLE_ORDER, id: 'order-def', total: 150 };
      const s1 = ordersReducer({ items: [] }, placeOrder(SAMPLE_ORDER));
      const s2 = ordersReducer(s1,            placeOrder(order2));
      expect(s2.items).toHaveLength(2);
      expect(s2.items[0].id).toBe('order-abc');
      expect(s2.items[1].id).toBe('order-def');
    });

    it('stores the correct total and date', () => {
      const state = ordersReducer({ items: [] }, placeOrder(SAMPLE_ORDER));
      expect(state.items[0].total).toBe(380);
      expect(state.items[0].date).toBe('2024-01-15T10:00:00.000Z');
    });

    it('stores a snapshot of all cart items', () => {
      const state = ordersReducer({ items: [] }, placeOrder(SAMPLE_ORDER));
      expect(state.items[0].items).toHaveLength(2);
      expect(state.items[0].items[1]).toEqual({ shoeId: '2', size: 10, qty: 2 });
    });
  });
});
