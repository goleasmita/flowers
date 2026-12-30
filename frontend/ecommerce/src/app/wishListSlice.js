import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// GET USER WISHLIST
export const fetchWishlist = createAsyncThunk(
  "wishlist/fetchWishlist",
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;

      const { data } = await axios.get("/api/auth/wishlist", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return data.wishlist;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to fetch wishlist",
      );
    }
  },
);

// ADD TO WISHLIST
export const addWishlistItem = createAsyncThunk(
  "wishlist/addWishlistItem",
  async (product, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;

      await axios.post(
        `/api/auth/wishlist/${product._id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      return product;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to add product",
      );
    }
  },
);

// REMOVE FROM WISHLIST
export const removeWishlistItem = createAsyncThunk(
  "wishlist/removeWishlistItem",
  async (productId, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;

      await axios.delete(`/api/auth/wishlist/${productId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return productId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to remove product",
      );
    }
  },
);

const initialState = {
  wishlistItems: [],
  loading: false,
  error: null,
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    clearWishlist: (state) => {
      state.wishlistItems = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchWishlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.wishlistItems = action.payload;
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addWishlistItem.fulfilled, (state, action) => {
        const exists = state.wishlistItems.some(
          (item) => item._id === action.payload._id,
        );

        if (!exists) {
          state.wishlistItems.push(action.payload);
        }
      })
      .addCase(addWishlistItem.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Remove
      .addCase(removeWishlistItem.fulfilled, (state, action) => {
        state.wishlistItems = state.wishlistItems.filter(
          (item) => item._id !== action.payload,
        );
      })
      .addCase(removeWishlistItem.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Clear wishlist whenever user logs out
      .addCase("auth/logout", (state) => {
        state.wishlistItems = [];
        state.loading = false;
        state.error = null;
      });
  },
});

export const { clearWishlist } = wishlistSlice.actions;

export default wishlistSlice.reducer;
