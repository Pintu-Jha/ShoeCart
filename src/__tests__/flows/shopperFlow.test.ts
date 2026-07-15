// ─── src/__tests__/flows/shopperFlow.test.ts ─────────────────────────────────
// Integration tests for the complete Shopper flow.
// Journey: Login → Browse catalog → View detail → Add to cart →
//          Update qty → Remove item → Checkout → View order history
//
// Uses the real combined store — tests entire Redux state machine in sequence.

import { createTestStore } from '../helpers/testStore';
import { setRole }                                    from '../../modules/auth/store/authSlice';
import { addShoe }                                    from '../../modules/admin/store/shoesSlice';
import { addToCart, removeFromCart, updateCartItemQty, clearCart } from '../../modules/shopper/store/cartSlice';
import { placeOrder }                                 from '../../modules/shopper/store/ordersSlice';
import { Shoe, CartItem, Order }                      from '../../core/types';

// ── Fixtures ──────────────────────────────────────────────────────────────────
const NIKE: Shoe = {
  id: 'nike-1', brand: 'Nike', name: 'Air Max 270', price: 150, sizes: [8, 9, 10, 11], stock: 10,
};
const ADIDAS: Shoe = {
  id: 'adidas-1', brand: 'Adidas', name: 'Ultraboost 22', price: 190, sizes: [7, 8, 9, 10], stock: 15,
};

describe('Shopper Flow', () => {
  let store: ReturnType<typeof createTestStore>;

  beforeEach(() => {
    store = createTestStore();
  });

  // ── Step 1: Login as Shopper ────────────────────────────────────────────────
  describe('Step 1 — Login as Shopper', () => {
    it('sets role to User', () => {
      store.dispatch(setRole('User'));
      expect(store.getState().auth.role).toBe('User');
    });

    it('catalog shows pre-seeded shoes immediately after login', () => {
      store.dispatch(setRole('User'));
      expect(store.getState().shoes.items.length).toBeGreaterThan(0);
    });

    it('cart is empty on fresh login', () => {
      store.dispatch(setRole('User'));
      expect(store.getState().cart.items).toHaveLength(0);
    });
  });

  // ── Step 2: Browse catalog ─────────────────────────────────────────────────
  describe('Step 2 — Browse shoe catalog', () => {
    it('can read all shoes from inventory', () => {
      const shoes = store.getState().shoes.items;
      expect(shoes.length).toBeGreaterThanOrEqual(2);
    });

    it('can find a specific shoe by id (simulates tapping a shoe card)', () => {
      const shoeId = store.getState().shoes.items[0].id;
      const found  = store.getState().shoes.items.find(s => s.id === shoeId);
      expect(found).toBeDefined();
    });

    it('catalog shows admin-added shoes (cross-module state)', () => {
      // Admin adds a new shoe
      store.dispatch(addShoe({ id: 'new-drop', brand: 'Puma', name: 'RS-X', price: 120, sizes: [9, 10], stock: 5 }));
      // Shopper can see it
      const found = store.getState().shoes.items.find(s => s.id === 'new-drop');
      expect(found).toBeDefined();
      expect(found?.brand).toBe('Puma');
    });
  });

  // ── Step 3: View shoe detail & add to cart ─────────────────────────────────
  describe('Step 3 — View detail and add to cart', () => {
    beforeEach(() => {
      store.dispatch(addShoe(NIKE));
    });

    it('adds a single item to cart with correct shoeId and size', () => {
      store.dispatch(addToCart({ shoeId: NIKE.id, size: 9, qty: 1 }));
      const cart = store.getState().cart.items;
      expect(cart).toHaveLength(1);
      expect(cart[0].shoeId).toBe(NIKE.id);
      expect(cart[0].size).toBe(9);
      expect(cart[0].qty).toBe(1);
    });

    it('cart badge count is correct after adding', () => {
      store.dispatch(addToCart({ shoeId: NIKE.id, size: 9,  qty: 1 }));
      store.dispatch(addToCart({ shoeId: NIKE.id, size: 10, qty: 2 }));
      const total = store.getState().cart.items.reduce((a, i) => a + i.qty, 0);
      expect(total).toBe(3); // what the cart badge shows
    });

    it('adding same shoe+size again increments qty (not a new row)', () => {
      store.dispatch(addToCart({ shoeId: NIKE.id, size: 9, qty: 1 }));
      store.dispatch(addToCart({ shoeId: NIKE.id, size: 9, qty: 1 }));
      expect(store.getState().cart.items).toHaveLength(1);
      expect(store.getState().cart.items[0].qty).toBe(2);
    });

    it('same shoe different sizes create separate cart rows', () => {
      store.dispatch(addToCart({ shoeId: NIKE.id, size: 9,  qty: 1 }));
      store.dispatch(addToCart({ shoeId: NIKE.id, size: 10, qty: 1 }));
      expect(store.getState().cart.items).toHaveLength(2);
    });

    it('can add two different shoes to cart', () => {
      store.dispatch(addShoe(ADIDAS));
      store.dispatch(addToCart({ shoeId: NIKE.id,   size: 9, qty: 1 }));
      store.dispatch(addToCart({ shoeId: ADIDAS.id, size: 8, qty: 1 }));
      const ids = store.getState().cart.items.map(i => i.shoeId);
      expect(ids).toContain(NIKE.id);
      expect(ids).toContain(ADIDAS.id);
    });
  });

  // ── Step 4: Manage cart ─────────────────────────────────────────────────────
  describe('Step 4 — Manage cart (update qty, remove)', () => {
    beforeEach(() => {
      store.dispatch(addShoe(NIKE));
      store.dispatch(addShoe(ADIDAS));
      store.dispatch(addToCart({ shoeId: NIKE.id,   size: 9, qty: 1 }));
      store.dispatch(addToCart({ shoeId: ADIDAS.id, size: 8, qty: 2 }));
    });

    describe('Update quantity', () => {
      it('increases qty with + button', () => {
        store.dispatch(updateCartItemQty({ shoeId: NIKE.id, size: 9, qty: 3 }));
        const item = store.getState().cart.items.find(i => i.shoeId === NIKE.id && i.size === 9);
        expect(item?.qty).toBe(3);
      });

      it('decreases qty with - button', () => {
        store.dispatch(updateCartItemQty({ shoeId: ADIDAS.id, size: 8, qty: 1 }));
        const item = store.getState().cart.items.find(i => i.shoeId === ADIDAS.id && i.size === 8);
        expect(item?.qty).toBe(1);
      });

      it('updating one item qty does not affect other items', () => {
        store.dispatch(updateCartItemQty({ shoeId: NIKE.id, size: 9, qty: 5 }));
        const adidas = store.getState().cart.items.find(i => i.shoeId === ADIDAS.id);
        expect(adidas?.qty).toBe(2); // untouched
      });
    });

    describe('Remove item', () => {
      it('removes a single item from cart with X button', () => {
        store.dispatch(removeFromCart({ shoeId: NIKE.id, size: 9 }));
        const found = store.getState().cart.items.find(i => i.shoeId === NIKE.id && i.size === 9);
        expect(found).toBeUndefined();
      });

      it('cart still has other items after removing one', () => {
        store.dispatch(removeFromCart({ shoeId: NIKE.id, size: 9 }));
        expect(store.getState().cart.items).toHaveLength(1);
        expect(store.getState().cart.items[0].shoeId).toBe(ADIDAS.id);
      });
    });

    describe('Cart total calculation', () => {
      it('calculates correct total for mixed cart', () => {
        // Nike size 9 qty 1 = $150, Adidas size 8 qty 2 = $380
        const shoes = store.getState().shoes.items;
        const cart  = store.getState().cart.items;
        const total = cart.reduce((acc, item) => {
          const shoe = shoes.find(s => s.id === item.shoeId);
          return acc + (shoe?.price ?? 0) * item.qty;
        }, 0);
        expect(total).toBe(530); // 150*1 + 190*2
      });

      it('total updates correctly after qty change', () => {
        store.dispatch(updateCartItemQty({ shoeId: NIKE.id, size: 9, qty: 2 }));
        const shoes = store.getState().shoes.items;
        const cart  = store.getState().cart.items;
        const total = cart.reduce((acc, item) => {
          const shoe = shoes.find(s => s.id === item.shoeId);
          return acc + (shoe?.price ?? 0) * item.qty;
        }, 0);
        expect(total).toBe(680); // 150*2 + 190*2
      });
    });
  });

  // ── Step 5: Checkout ────────────────────────────────────────────────────────
  describe('Step 5 — Checkout', () => {
    beforeEach(() => {
      store.dispatch(addShoe(NIKE));
      store.dispatch(addShoe(ADIDAS));
      store.dispatch(addToCart({ shoeId: NIKE.id,   size: 9, qty: 1 }));
      store.dispatch(addToCart({ shoeId: ADIDAS.id, size: 8, qty: 2 }));
    });

    it('places a new order with correct items snapshot', () => {
      const cartItems = store.getState().cart.items;
      const order: Order = {
        id:    'order-checkout-1',
        items: [...cartItems],
        total: 530,
        date:  new Date().toISOString(),
      };
      store.dispatch(placeOrder(order));
      expect(store.getState().orders.items).toHaveLength(1);
      expect(store.getState().orders.items[0].items).toHaveLength(2);
    });

    it('clears cart after checkout', () => {
      const cartItems = store.getState().cart.items;
      store.dispatch(placeOrder({ id: 'o1', items: [...cartItems], total: 530, date: '' }));
      store.dispatch(clearCart());
      expect(store.getState().cart.items).toHaveLength(0);
    });

    it('cart empty + order placed = correct final state', () => {
      const cartItems = store.getState().cart.items;
      store.dispatch(placeOrder({ id: 'o1', items: [...cartItems], total: 530, date: '' }));
      store.dispatch(clearCart());
      expect(store.getState().cart.items).toHaveLength(0);
      expect(store.getState().orders.items).toHaveLength(1);
    });

    it('order contains a snapshot of cart items (immutable at time of order)', () => {
      const cartItems = store.getState().cart.items;
      const snapshot  = [...cartItems];
      store.dispatch(placeOrder({ id: 'o1', items: snapshot, total: 530, date: '' }));
      store.dispatch(clearCart());
      // Cart is empty, but order still has the items
      expect(store.getState().orders.items[0].items).toHaveLength(2);
    });
  });

  // ── Step 6: View order history ──────────────────────────────────────────────
  describe('Step 6 — View order history', () => {
    it('order history is empty before any checkout', () => {
      store.dispatch(setRole('User'));
      expect(store.getState().orders.items).toHaveLength(0);
    });

    it('order history shows 1 order after 1 checkout', () => {
      store.dispatch(addShoe(NIKE));
      store.dispatch(addToCart({ shoeId: NIKE.id, size: 9, qty: 1 }));
      store.dispatch(placeOrder({ id: 'o1', items: [{ shoeId: NIKE.id, size: 9, qty: 1 }], total: 150, date: new Date().toISOString() }));
      expect(store.getState().orders.items).toHaveLength(1);
    });

    it('order history accumulates across multiple checkouts', () => {
      store.dispatch(addShoe(NIKE));
      store.dispatch(addToCart({ shoeId: NIKE.id, size: 9, qty: 1 }));
      // First checkout
      store.dispatch(placeOrder({ id: 'o1', items: [{ shoeId: NIKE.id, size: 9, qty: 1 }], total: 150, date: '' }));
      store.dispatch(clearCart());
      // Second checkout
      store.dispatch(addToCart({ shoeId: NIKE.id, size: 10, qty: 2 }));
      store.dispatch(placeOrder({ id: 'o2', items: [{ shoeId: NIKE.id, size: 10, qty: 2 }], total: 300, date: '' }));
      store.dispatch(clearCart());

      expect(store.getState().orders.items).toHaveLength(2);
    });

    it('each order stores its own total correctly', () => {
      store.dispatch(addShoe(NIKE));
      store.dispatch(placeOrder({ id: 'o1', items: [{ shoeId: NIKE.id, size: 9,  qty: 1 }], total: 150,  date: '' }));
      store.dispatch(placeOrder({ id: 'o2', items: [{ shoeId: NIKE.id, size: 10, qty: 3 }], total: 450, date: '' }));
      expect(store.getState().orders.items[0].total).toBe(150);
      expect(store.getState().orders.items[1].total).toBe(450);
    });
  });

  // ── Full end-to-end journey ─────────────────────────────────────────────────
  describe('Full Shopper journey: Login → Browse → Cart → Checkout → History', () => {
    it('completes the entire shopper flow in sequence', () => {
      // 1. Login
      store.dispatch(setRole('User'));
      expect(store.getState().auth.role).toBe('User');

      // 2. Browse — shoes pre-loaded
      expect(store.getState().shoes.items.length).toBeGreaterThan(0);

      // 3. Add Nike size 9 to cart
      const nikeId = store.getState().shoes.items.find(s => s.brand === 'Nike')!.id;
      store.dispatch(addToCart({ shoeId: nikeId, size: 9, qty: 1 }));
      expect(store.getState().cart.items).toHaveLength(1);

      // 4. Update qty to 2
      store.dispatch(updateCartItemQty({ shoeId: nikeId, size: 9, qty: 2 }));
      expect(store.getState().cart.items[0].qty).toBe(2);

      // 5. Checkout
      const cartItems = store.getState().cart.items;
      const total     = 150 * 2; // Nike $150 × qty 2
      store.dispatch(placeOrder({ id: 'e2e-order', items: [...cartItems], total, date: new Date().toISOString() }));
      store.dispatch(clearCart());

      // 6. Verify final state
      expect(store.getState().cart.items).toHaveLength(0);       // cart cleared
      expect(store.getState().orders.items).toHaveLength(1);     // 1 order placed
      expect(store.getState().orders.items[0].total).toBe(300);  // correct total
      expect(store.getState().orders.items[0].items[0].qty).toBe(2); // snapshot preserved
    });
  });
});
