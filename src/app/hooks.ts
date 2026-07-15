// ─── src/app/hooks.ts ────────────────────────────────────────────────────────
// Typed Redux hooks — import these everywhere instead of raw useSelector/useDispatch.

import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
