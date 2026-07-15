// ─── src/__tests__/flows/adminFlow.test.ts ───────────────────────────────────
// Integration tests for the complete Admin flow.
// Tests the full CRUD lifecycle: login as Admin → Add shoe → Edit shoe → Delete shoe.
// Uses the real combined store to verify cross-slice correctness.

import { createTestStore } from '../helpers/testStore';
import { setRole }                        from '../../modules/auth/store/authSlice';
import { addShoe, updateShoe, deleteShoe } from '../../modules/admin/store/shoesSlice';
import { Shoe } from '../../core/types';

// Helper: build a shoe object
const makeShoe = (overrides: Partial<Shoe> = {}): Shoe => ({
  id:    overrides.id    ?? 'shoe-test-1',
  brand: overrides.brand ?? 'TestBrand',
  name:  overrides.name  ?? 'Test Runner',
  price: overrides.price ?? 99,
  sizes: overrides.sizes ?? [8, 9, 10],
  stock: overrides.stock ?? 10,
  imageUri: overrides.imageUri,
});

describe('Admin Flow', () => {
  let store: ReturnType<typeof createTestStore>;

  beforeEach(() => {
    store = createTestStore();
  });

  // ── Step 1: Login as Admin ──────────────────────────────────────────────────
  describe('Step 1 — Login as Admin', () => {
    it('sets role to Admin', () => {
      store.dispatch(setRole('Admin'));
      expect(store.getState().auth.role).toBe('Admin');
    });

    it('seed inventory is pre-loaded (2 shoes)', () => {
      store.dispatch(setRole('Admin'));
      expect(store.getState().shoes.items).toHaveLength(2);
    });
  });

  // ── Step 2: View inventory ──────────────────────────────────────────────────
  describe('Step 2 — View inventory list', () => {
    it('inventory contains the default Nike and Adidas shoes', () => {
      const shoes = store.getState().shoes.items;
      const brands = shoes.map(s => s.brand);
      expect(brands).toContain('Nike');
      expect(brands).toContain('Adidas');
    });
  });

  // ── Step 3: Add a new shoe ──────────────────────────────────────────────────
  describe('Step 3 — Add new shoe', () => {
    it('adds a shoe to inventory', () => {
      store.dispatch(setRole('Admin'));
      store.dispatch(addShoe(makeShoe()));
      expect(store.getState().shoes.items).toHaveLength(3);
    });

    it('new shoe appears in the inventory with correct data', () => {
      const shoe = makeShoe({ name: 'Brand New Runner', price: 149 });
      store.dispatch(addShoe(shoe));
      const found = store.getState().shoes.items.find(s => s.id === 'shoe-test-1');
      expect(found?.name).toBe('Brand New Runner');
      expect(found?.price).toBe(149);
    });

    it('can add multiple shoes sequentially', () => {
      store.dispatch(addShoe(makeShoe({ id: 'shoe-A', name: 'Shoe A' })));
      store.dispatch(addShoe(makeShoe({ id: 'shoe-B', name: 'Shoe B' })));
      store.dispatch(addShoe(makeShoe({ id: 'shoe-C', name: 'Shoe C' })));
      expect(store.getState().shoes.items).toHaveLength(5); // 2 seed + 3 new
    });

    it('new shoe with image URI is stored correctly', () => {
      const shoe = makeShoe({ imageUri: 'file://local/photo.jpg' });
      store.dispatch(addShoe(shoe));
      const found = store.getState().shoes.items.find(s => s.id === 'shoe-test-1');
      expect(found?.imageUri).toBe('file://local/photo.jpg');
    });
  });

  // ── Step 4: Edit a shoe ─────────────────────────────────────────────────────
  describe('Step 4 — Edit shoe', () => {
    beforeEach(() => {
      store.dispatch(addShoe(makeShoe()));
    });

    it('updates the price of an existing shoe', () => {
      store.dispatch(updateShoe(makeShoe({ price: 199 })));
      const shoe = store.getState().shoes.items.find(s => s.id === 'shoe-test-1');
      expect(shoe?.price).toBe(199);
    });

    it('updates the name of an existing shoe', () => {
      store.dispatch(updateShoe(makeShoe({ name: 'Ultra Runner Pro' })));
      const shoe = store.getState().shoes.items.find(s => s.id === 'shoe-test-1');
      expect(shoe?.name).toBe('Ultra Runner Pro');
    });

    it('updates available sizes of an existing shoe', () => {
      store.dispatch(updateShoe(makeShoe({ sizes: [7, 8, 9, 10, 11, 12] })));
      const shoe = store.getState().shoes.items.find(s => s.id === 'shoe-test-1');
      expect(shoe?.sizes).toEqual([7, 8, 9, 10, 11, 12]);
    });

    it('total inventory count stays the same after edit', () => {
      const before = store.getState().shoes.items.length;
      store.dispatch(updateShoe(makeShoe({ price: 250 })));
      expect(store.getState().shoes.items.length).toBe(before);
    });

    it('does not modify other shoes when editing one', () => {
      const nikeBefore = store.getState().shoes.items.find(s => s.brand === 'Nike');
      store.dispatch(updateShoe(makeShoe({ price: 999 })));
      const nikeAfter = store.getState().shoes.items.find(s => s.brand === 'Nike');
      expect(nikeAfter?.price).toBe(nikeBefore?.price); // Nike untouched
    });
  });

  // ── Step 5: Delete a shoe ───────────────────────────────────────────────────
  describe('Step 5 — Delete shoe', () => {
    beforeEach(() => {
      store.dispatch(addShoe(makeShoe({ id: 'del-shoe' })));
    });

    it('removes the shoe from inventory', () => {
      store.dispatch(deleteShoe('del-shoe'));
      const found = store.getState().shoes.items.find(s => s.id === 'del-shoe');
      expect(found).toBeUndefined();
    });

    it('inventory count decreases by 1 after delete', () => {
      const before = store.getState().shoes.items.length;
      store.dispatch(deleteShoe('del-shoe'));
      expect(store.getState().shoes.items.length).toBe(before - 1);
    });

    it('other shoes remain after deleting one', () => {
      store.dispatch(deleteShoe('del-shoe'));
      const brands = store.getState().shoes.items.map(s => s.brand);
      expect(brands).toContain('Nike');
      expect(brands).toContain('Adidas');
    });
  });

  // ── Full lifecycle ──────────────────────────────────────────────────────────
  describe('Full Admin lifecycle: Add → Edit → Delete', () => {
    it('completes the full CRUD cycle on a single shoe', () => {
      // Add
      store.dispatch(addShoe(makeShoe({ id: 'lifecycle-shoe', name: 'Original', price: 100 })));
      expect(store.getState().shoes.items.find(s => s.id === 'lifecycle-shoe')?.name).toBe('Original');

      // Edit
      store.dispatch(updateShoe(makeShoe({ id: 'lifecycle-shoe', name: 'Updated', price: 200 })));
      expect(store.getState().shoes.items.find(s => s.id === 'lifecycle-shoe')?.name).toBe('Updated');
      expect(store.getState().shoes.items.find(s => s.id === 'lifecycle-shoe')?.price).toBe(200);

      // Delete
      store.dispatch(deleteShoe('lifecycle-shoe'));
      expect(store.getState().shoes.items.find(s => s.id === 'lifecycle-shoe')).toBeUndefined();

      // Seed shoes still intact
      expect(store.getState().shoes.items).toHaveLength(2);
    });
  });

  // ── Admin state is isolated from shopper state ──────────────────────────────
  describe('Admin state isolation', () => {
    it('adding shoes does not affect cart or orders', () => {
      store.dispatch(addShoe(makeShoe()));
      expect(store.getState().cart.items).toHaveLength(0);
      expect(store.getState().orders.items).toHaveLength(0);
    });

    it('deleting a shoe does not affect cart or orders', () => {
      store.dispatch(addShoe(makeShoe({ id: 'iso-shoe' })));
      store.dispatch(deleteShoe('iso-shoe'));
      expect(store.getState().cart.items).toHaveLength(0);
      expect(store.getState().orders.items).toHaveLength(0);
    });
  });
});
