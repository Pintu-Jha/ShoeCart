// ─── modules/shopper/store/cartSlice.test.ts ─────────────────────────────────
import cartReducer, {
  addToCart, removeFromCart, updateCartItemQty, clearCart,
} from './cartSlice';

describe('cartSlice', () => {
  const emptyState = { items: [] };

  it('handles initial state', () => {
    expect(cartReducer(undefined, { type: 'unknown' })).toEqual(emptyState);
  });

  describe('addToCart', () => {
    it('adds a new item when cart is empty', () => {
      const state = cartReducer(emptyState, addToCart({ shoeId: '1', size: 9, qty: 1 }));
      expect(state.items).toHaveLength(1);
      expect(state.items[0]).toEqual({ shoeId: '1', size: 9, qty: 1 });
    });

    it('adds a new item when shoe+size combination is different', () => {
      const s1 = cartReducer(emptyState, addToCart({ shoeId: '1', size: 9,  qty: 1 }));
      const s2 = cartReducer(s1,        addToCart({ shoeId: '1', size: 10, qty: 1 }));
      expect(s2.items).toHaveLength(2); // same shoe, different size = separate row
    });

    it('increments qty when same shoe+size is added again', () => {
      const s1 = cartReducer(emptyState, addToCart({ shoeId: '1', size: 9, qty: 1 }));
      const s2 = cartReducer(s1,        addToCart({ shoeId: '1', size: 9, qty: 3 }));
      expect(s2.items).toHaveLength(1);
      expect(s2.items[0].qty).toBe(4);
    });
  });

  describe('removeFromCart', () => {
    it('removes the matching shoe+size item', () => {
      const withItems = {
        items: [
          { shoeId: '1', size: 9,  qty: 1 },
          { shoeId: '2', size: 10, qty: 2 },
        ],
      };
      const state = cartReducer(withItems, removeFromCart({ shoeId: '1', size: 9 }));
      expect(state.items).toHaveLength(1);
      expect(state.items[0].shoeId).toBe('2');
    });

    it('does nothing when item does not exist', () => {
      const withItem = { items: [{ shoeId: '1', size: 9, qty: 1 }] };
      const state    = cartReducer(withItem, removeFromCart({ shoeId: 'ghost', size: 9 }));
      expect(state.items).toHaveLength(1);
    });
  });

  describe('updateCartItemQty', () => {
    it('updates qty for the matching item', () => {
      const withItem = { items: [{ shoeId: '1', size: 9, qty: 1 }] };
      const state    = cartReducer(withItem, updateCartItemQty({ shoeId: '1', size: 9, qty: 5 }));
      expect(state.items[0].qty).toBe(5);
    });

    it('does not change other items when updating qty', () => {
      const withItems = {
        items: [
          { shoeId: '1', size: 9,  qty: 1 },
          { shoeId: '2', size: 10, qty: 3 },
        ],
      };
      const state = cartReducer(withItems, updateCartItemQty({ shoeId: '1', size: 9, qty: 7 }));
      expect(state.items[0].qty).toBe(7);
      expect(state.items[1].qty).toBe(3); // untouched
    });
  });

  describe('clearCart', () => {
    it('empties all items from the cart', () => {
      const withItems = { items: [{ shoeId: '1', size: 9, qty: 2 }, { shoeId: '2', size: 10, qty: 1 }] };
      const state     = cartReducer(withItems, clearCart());
      expect(state.items).toHaveLength(0);
    });

    it('is idempotent on an already empty cart', () => {
      const state = cartReducer(emptyState, clearCart());
      expect(state.items).toHaveLength(0);
    });
  });
});
