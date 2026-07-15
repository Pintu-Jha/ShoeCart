// ─── modules/admin/store/shoesSlice.test.ts ──────────────────────────────────
import shoesReducer, { addShoe, updateShoe, deleteShoe } from './shoesSlice';
import { Shoe } from '../../../core/types';

const SEED_SHOE: Shoe = {
  id: 'test-1',
  brand: 'Nike',
  name: 'Air Max Test',
  price: 120,
  stock: 10,
  sizes: [8, 9, 10],
};

describe('shoesSlice', () => {
  it('has 2 seed shoes in initial state', () => {
    const state = shoesReducer(undefined, { type: 'unknown' });
    expect(state.items).toHaveLength(2);
  });

  describe('addShoe', () => {
    it('appends a new shoe to the list', () => {
      const state = shoesReducer(undefined, addShoe(SEED_SHOE));
      expect(state.items).toHaveLength(3);
      expect(state.items.find(s => s.id === 'test-1')).toEqual(SEED_SHOE);
    });
  });

  describe('updateShoe', () => {
    it('updates an existing shoe by id', () => {
      const withShoe  = shoesReducer(undefined, addShoe(SEED_SHOE));
      const updated   = shoesReducer(withShoe, updateShoe({ ...SEED_SHOE, price: 200, name: 'Air Max Updated' }));
      const target    = updated.items.find(s => s.id === 'test-1');
      expect(target?.price).toBe(200);
      expect(target?.name).toBe('Air Max Updated');
    });

    it('does nothing when shoe id does not exist', () => {
      const state   = shoesReducer(undefined, addShoe(SEED_SHOE));
      const updated = shoesReducer(state, updateShoe({ ...SEED_SHOE, id: 'ghost-id', price: 999 }));
      expect(updated.items.find(s => s.id === 'test-1')?.price).toBe(120);
    });
  });

  describe('deleteShoe', () => {
    it('removes a shoe from the list', () => {
      const withShoe = shoesReducer(undefined, addShoe(SEED_SHOE));
      const deleted  = shoesReducer(withShoe, deleteShoe('test-1'));
      expect(deleted.items.find(s => s.id === 'test-1')).toBeUndefined();
      expect(deleted.items).toHaveLength(2); // only seed shoes remain
    });

    it('does nothing when shoe id does not exist', () => {
      const state   = shoesReducer(undefined, addShoe(SEED_SHOE));
      const deleted = shoesReducer(state, deleteShoe('ghost-id'));
      expect(deleted.items).toHaveLength(3);
    });
  });

  describe('placeOrder (extraReducers)', () => {
    it('deducts stock for items in the order', () => {
      const { placeOrder } = require('../../shopper/store/ordersSlice');
      let state = shoesReducer(undefined, addShoe(SEED_SHOE)); // SEED_SHOE has stock: 10
      
      const order = {
        id: 'order-1',
        total: 120,
        date: '2023-01-01',
        items: [
          { shoeId: 'test-1', size: 9, qty: 3 }
        ]
      };
      
      state = shoesReducer(state, placeOrder(order));
      const shoe = state.items.find(s => s.id === 'test-1');
      expect(shoe?.stock).toBe(7); // 10 - 3 = 7
    });
    
    it('does not reduce stock below 0', () => {
      const { placeOrder } = require('../../shopper/store/ordersSlice');
      let state = shoesReducer(undefined, addShoe(SEED_SHOE)); // SEED_SHOE has stock: 10
      
      const order = {
        id: 'order-1',
        total: 1200,
        date: '2023-01-01',
        items: [
          { shoeId: 'test-1', size: 9, qty: 15 } // ordered more than stock
        ]
      };
      
      state = shoesReducer(state, placeOrder(order));
      const shoe = state.items.find(s => s.id === 'test-1');
      expect(shoe?.stock).toBe(0);
    });
  });
});
