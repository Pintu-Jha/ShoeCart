import cartReducer, { addToCart, removeFromCart, updateCartItemQty, clearCart } from '../store/slices/cartSlice';

describe('cartSlice', () => {
  const initialState = { items: [] };

  it('should handle initial state', () => {
    expect(cartReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should handle addToCart with new item', () => {
    const actual = cartReducer(initialState, addToCart({ shoeId: '1', size: 9, qty: 1 }));
    expect(actual.items.length).toEqual(1);
    expect(actual.items[0]).toEqual({ shoeId: '1', size: 9, qty: 1 });
  });

  it('should handle addToCart with existing item by increasing qty', () => {
    const state = { items: [{ shoeId: '1', size: 9, qty: 1 }] };
    const actual = cartReducer(state, addToCart({ shoeId: '1', size: 9, qty: 2 }));
    expect(actual.items.length).toEqual(1);
    expect(actual.items[0].qty).toEqual(3);
  });

  it('should handle removeFromCart', () => {
    const state = { items: [{ shoeId: '1', size: 9, qty: 1 }, { shoeId: '2', size: 10, qty: 1 }] };
    const actual = cartReducer(state, removeFromCart({ shoeId: '1', size: 9 }));
    expect(actual.items.length).toEqual(1);
    expect(actual.items[0].shoeId).toEqual('2');
  });

  it('should handle updateCartItemQty', () => {
    const state = { items: [{ shoeId: '1', size: 9, qty: 1 }] };
    const actual = cartReducer(state, updateCartItemQty({ shoeId: '1', size: 9, qty: 5 }));
    expect(actual.items[0].qty).toEqual(5);
  });

  it('should handle clearCart', () => {
    const state = { items: [{ shoeId: '1', size: 9, qty: 1 }] };
    const actual = cartReducer(state, clearCart());
    expect(actual.items.length).toEqual(0);
  });
});
