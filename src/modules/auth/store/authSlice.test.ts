// ─── modules/auth/store/authSlice.test.ts ────────────────────────────────────
import authReducer, { setRole } from './authSlice';

describe('authSlice', () => {
  it('has null role as initial state', () => {
    expect(authReducer(undefined, { type: 'unknown' })).toEqual({ role: null });
  });

  it('sets role to Admin', () => {
    const state = authReducer(undefined, setRole('Admin'));
    expect(state.role).toBe('Admin');
  });

  it('sets role to User', () => {
    const state = authReducer(undefined, setRole('User'));
    expect(state.role).toBe('User');
  });

  it('clears role back to null', () => {
    const withRole = authReducer(undefined, setRole('Admin'));
    const cleared  = authReducer(withRole, setRole(null));
    expect(cleared.role).toBeNull();
  });
});
