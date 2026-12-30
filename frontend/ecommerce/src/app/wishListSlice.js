import { createSlice } from "@reduxjs/toolkit";

const savedWishlist = JSON.parse(localStorage.getItem("wishlistItems") || "[]");

const initialState = {
  wishlistItems: savedWishlist,
};

const wishlistSlice = createSlice({
  name: "wishlist",

  initialState,

  reducers: {
    addToWishlist: (state, action) => {
      const product = action.payload;

      const exists = state.wishlistItems.some(
        (item) => item._id === product._id,
      );

      if (!exists) {
        state.wishlistItems.push(product);

        localStorage.setItem(
          "wishlistItems",
          JSON.stringify(state.wishlistItems),
        );
      }
    },

    removeFromWishlist: (state, action) => {
      state.wishlistItems = state.wishlistItems.filter(
        (item) => item._id !== action.payload,
      );

      localStorage.setItem(
        "wishlistItems",
        JSON.stringify(state.wishlistItems),
      );
    },

    clearWishlist: (state) => {
      state.wishlistItems = [];

      localStorage.removeItem("wishlistItems");
    },
  },
});

export const { addToWishlist, removeFromWishlist, clearWishlist } =
  wishlistSlice.actions;

export default wishlistSlice.reducer;
