// ─── src/__tests__/flows/authFlow.test.ts ────────────────────────────────────
// Integration tests for the complete Auth flow.
// Tests role selection, role switching, and logout through the real store.

import { createTestStore } from '../helpers/testStore';
import { setRole } from '../../modules/auth/store/authSlice';

describe('Auth Flow', () => {
  let store: ReturnType<typeof createTestStore>;

  beforeEach(() => {
    store = createTestStore();
  });

  // ── Initial state ───────────────────────────────────────────────────────────
  describe('Initial state', () => {
    it('starts with no role selected (unauthenticated)', () => {
      expect(store.getState().auth.role).toBeNull();
    });
  });

  // ── Admin role selection ────────────────────────────────────────────────────
  describe('Admin role selection', () => {
    it('sets role to Admin', () => {
      store.dispatch(setRole('Admin'));
      expect(store.getState().auth.role).toBe('Admin');
    });

    it('Admin role gives access to the admin module (role check)', () => {
      store.dispatch(setRole('Admin'));
      const { role } = store.getState().auth;
      expect(role === 'Admin').toBe(true);
      expect(role === 'User').toBe(false);
    });
  });

  // ── Shopper role selection ──────────────────────────────────────────────────
  describe('Shopper role selection', () => {
    it('sets role to User', () => {
      store.dispatch(setRole('User'));
      expect(store.getState().auth.role).toBe('User');
    });

    it('User role gives access to the shopper module (role check)', () => {
      store.dispatch(setRole('User'));
      const { role } = store.getState().auth;
      expect(role === 'User').toBe(true);
      expect(role === 'Admin').toBe(false);
    });
  });

  // ── Role switching ──────────────────────────────────────────────────────────
  describe('Role switching', () => {
    it('can switch from Admin to User', () => {
      store.dispatch(setRole('Admin'));
      store.dispatch(setRole('User'));
      expect(store.getState().auth.role).toBe('User');
    });

    it('can switch from User to Admin', () => {
      store.dispatch(setRole('User'));
      store.dispatch(setRole('Admin'));
      expect(store.getState().auth.role).toBe('Admin');
    });
  });

  // ── Logout ──────────────────────────────────────────────────────────────────
  describe('Logout (role → null)', () => {
    it('clears role back to null from Admin', () => {
      store.dispatch(setRole('Admin'));
      store.dispatch(setRole(null));
      expect(store.getState().auth.role).toBeNull();
    });

    it('clears role back to null from User', () => {
      store.dispatch(setRole('User'));
      store.dispatch(setRole(null));
      expect(store.getState().auth.role).toBeNull();
    });

    it('clearing role does not affect other state (cart, shoes, orders)', () => {
      store.dispatch(setRole('User'));
      store.dispatch(setRole(null));
      // Other slices should still have their initial states
      expect(store.getState().shoes.items.length).toBeGreaterThan(0);
      expect(store.getState().cart.items).toHaveLength(0);
      expect(store.getState().orders.items).toHaveLength(0);
    });
  });
});
