// Tests live next to the source they test — enterprise best practice.
import cartReducer, { addToCart, removeFromCart, updateCartItemQty, clearCart } from './cartSlice';

describe('cartSlice', () => {
  const initialState = { items: [] };

  it('handles initial state', () => {
    expect(cartReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('adds new item to cart', () => {
    const actual = cartReducer(initialState, addToCart({ shoeId: '1', size: 9, qty: 1 }));
    expect(actual.items).toHaveLength(1);
    expect(actual.items[0]).toEqual({ shoeId: '1', size: 9, qty: 1 });
  });

  it('increments qty when same shoe+size added again', () => {
    const state  = { items: [{ shoeId: '1', size: 9, qty: 1 }] };
    const actual = cartReducer(state, addToCart({ shoeId: '1', size: 9, qty: 2 }));
    expect(actual.items).toHaveLength(1);
    expect(actual.items[0].qty).toBe(3);
  });

  it('removes item from cart', () => {
    const state  = { items: [{ shoeId: '1', size: 9, qty: 1 }, { shoeId: '2', size: 10, qty: 1 }] };
    const actual = cartReducer(state, removeFromCart({ shoeId: '1', size: 9 }));
    expect(actual.items).toHaveLength(1);
    expect(actual.items[0].shoeId).toBe('2');
  });

  it('updates item quantity', () => {
    const state  = { items: [{ shoeId: '1', size: 9, qty: 1 }] };
    const actual = cartReducer(state, updateCartItemQty({ shoeId: '1', size: 9, qty: 5 }));
    expect(actual.items[0].qty).toBe(5);
  });

  it('clears the entire cart', () => {
    const state  = { items: [{ shoeId: '1', size: 9, qty: 1 }] };
    const actual = cartReducer(state, clearCart());
    expect(actual.items).toHaveLength(0);
  });
});
