import ordersReducer, { placeOrder } from '../store/slices/ordersSlice';

describe('ordersSlice', () => {
  const initialState = { items: [] };

  it('should handle initial state', () => {
    expect(ordersReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should handle placeOrder', () => {
    const newOrder = {
      id: 'order-1',
      items: [{ shoeId: '1', size: 9, qty: 1 }],
      total: 150,
      date: '2023-10-01T12:00:00.000Z'
    };
    const actual = ordersReducer(initialState, placeOrder(newOrder));
    expect(actual.items.length).toEqual(1);
    expect(actual.items[0]).toEqual(newOrder);
  });
});
