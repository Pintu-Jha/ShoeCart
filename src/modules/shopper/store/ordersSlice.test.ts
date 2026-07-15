// Tests live next to the source they test — enterprise best practice.
import ordersReducer, { placeOrder } from './ordersSlice';

describe('ordersSlice', () => {
  const initialState = { items: [] };

  it('handles initial state', () => {
    expect(ordersReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('places a new order', () => {
    const newOrder = {
      id: 'order-1',
      items: [{ shoeId: '1', size: 9, qty: 1 }],
      total: 150,
      date: '2023-10-01T12:00:00.000Z',
    };
    const actual = ordersReducer(initialState, placeOrder(newOrder));
    expect(actual.items).toHaveLength(1);
    expect(actual.items[0]).toEqual(newOrder);
  });
});
