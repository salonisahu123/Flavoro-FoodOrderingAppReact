import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cart: []
  },
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.cart.find(
        (item)=> item.id === action.payload.id)

    if (existingItem) {
     state.cart = state.cart.map((item)=> item.id === action.payload.id ? {...item, qty : item.qty + 1} : item
    );
    }
     else{
      state.cart.push({ ...action.payload, qty: 1 })
    }
    },

    removeFromCart: (state, action) => {
      state.cart = state.cart.filter(item => item.id !== action.payload);
    },

    decrementCart: (state, action) => {
      const product = action.payload;
      state.cart = state.cart
        .map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0); // qty 0 wale remove
    },

    incrementCart: (state, action) => {
      const product = action.payload;

      state.cart = state.cart
        .map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
        .filter((item) => item.qty > 0); // qty 0 wale remove
    },

  }
});

export const { addToCart, removeFromCart, decrementCart, incrementCart } = cartSlice.actions;
export default cartSlice.reducer;
