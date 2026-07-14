import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Shoe } from '../../types';

interface ShoesState {
  items: Shoe[];
}

const initialState: ShoesState = {
  items: [
    {
      id: '1',
      brand: 'Nike',
      name: 'Air Max 270',
      price: 150,
      sizes: [8, 9, 10, 11],
    },
    {
      id: '2',
      brand: 'Adidas',
      name: 'Ultraboost 22',
      price: 190,
      sizes: [7, 8, 9, 10],
    },
  ],
};

const shoesSlice = createSlice({
  name: 'shoes',
  initialState,
  reducers: {
    addShoe: (state, action: PayloadAction<Shoe>) => {
      state.items.push(action.payload);
    },
    updateShoe: (state, action: PayloadAction<Shoe>) => {
      const index = state.items.findIndex(shoe => shoe.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteShoe: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(shoe => shoe.id !== action.payload);
    },
  },
});

export const { addShoe, updateShoe, deleteShoe } = shoesSlice.actions;
export default shoesSlice.reducer;
