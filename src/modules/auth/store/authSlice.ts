// ─── modules/auth/store/authSlice.ts ─────────────────────────────────────────
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Role } from '../../../core/types';

interface AuthState {
  role: Role;
}

const initialState: AuthState = { role: null };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setRole: (state, action: PayloadAction<Role>) => {
      state.role = action.payload;
    },
  },
});

export const { setRole } = authSlice.actions;
export default authSlice.reducer;
