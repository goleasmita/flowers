import { createSlice } from "@reduxjs/toolkit";

// Get cart from localStorage
const savedCart = localStorage.getItem("cartItems");

const initialState = {
  cartItems: savedCart ? JSON.parse(savedCart) : [],
};

const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;

      const existingProduct = state.cartItems.find(
        (item) => item._id === product._id,
      );

      if (existingProduct) {
        if (existingProduct.cartQuantity < existingProduct.quantity) {
          existingProduct.cartQuantity += 1;
        }
      } else {
        state.cartItems.push({
          ...product,
          cartQuantity: 1,
        });
      }

      // Save to localStorage
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

    increaseQuantity: (state, action) => {
      const product = state.cartItems.find(
        (item) => item._id === action.payload,
      );

      if (product && product.cartQuantity < product.quantity) {
        product.cartQuantity += 1;
      }

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

    decreaseQuantity: (state, action) => {
      const product = state.cartItems.find(
        (item) => item._id === action.payload,
      );

      if (product) {
        product.cartQuantity -= 1;

        if (product.cartQuantity <= 0) {
          state.cartItems = state.cartItems.filter(
            (item) => item._id !== action.payload,
          );
        }
      }

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item._id !== action.payload,
      );

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

    clearCart: (state) => {
      state.cartItems = [];

      localStorage.removeItem("cartItems");
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
