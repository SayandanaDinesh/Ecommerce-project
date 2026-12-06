


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api";

const calculateTotals = (state) => {
  state.totalQuantity = state.items.reduce(
    (sum, item) => sum + Number(item.quantity),
    0
  );

  state.totalPrice = state.items.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity),
    0
  );
};

const normalizeCartItem = (item) => ({
  ...item,
  id: item.product_id ?? item.id,
  cartItemId: item.cartItemId ?? item.id,
  quantity: Number(item.quantity),
});

export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("cart/");
      return response.data.map(normalizeCartItem);
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Unable to load cart"
      );
    }
  }
);

export const addCartItem = createAsyncThunk(
  "cart/addCartItem",
  async (product, { rejectWithValue }) => {
    try {
      await api.post("cart/", {
        product_id: product.id,
        quantity: product.quantity || 1,
        color: product.color || "",
        size: product.size || "",
      });

      const response = await api.get("cart/");
      return response.data.map(normalizeCartItem);
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Unable to add product"
      );
    }
  }
);

export const updateCartItem = createAsyncThunk(
  "cart/updateCartItem",
  async ({ cartItemId, quantity }, { rejectWithValue }) => {
    try {
      await api.patch("cart/", {
        cart_item_id: cartItemId,
        quantity,
      });

      const response = await api.get("cart/");
      return response.data.map(normalizeCartItem);
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Unable to update quantity"
      );
    }
  }
);

export const removeCartItem = createAsyncThunk(
  "cart/removeCartItem",
  async (cartItemId, { rejectWithValue }) => {
    try {
      await api.delete("cart/", {
        data: { cart_item_id: cartItemId },
      });

      const response = await api.get("cart/");
      return response.data.map(normalizeCartItem);
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Unable to remove item"
      );
    }
  }
);

export const clearBackendCart = createAsyncThunk(
  "cart/clearBackendCart",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("cart/");
      const items = response.data;

      await Promise.all(
        items.map((item) =>
          api.delete("cart/", {
            data: { cart_item_id: item.id },
          })
        )
      );

      return [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Unable to clear cart"
      );
    }
  }
);

const initialState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
  loading: false,
  error: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
 reducers: {
  resetCart: (state) => {
    state.items = [];
    state.totalQuantity = 0;
    state.totalPrice = 0;
    state.error = null;
  },
},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.items = action.payload;
        calculateTotals(state);
      })
      .addCase(addCartItem.fulfilled, (state, action) => {
        state.items = action.payload;
        calculateTotals(state);
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.items = action.payload;
        calculateTotals(state);
      })
      .addCase(removeCartItem.fulfilled, (state, action) => {
        state.items = action.payload;
        calculateTotals(state);
      })
      .addCase(clearBackendCart.fulfilled, (state) => {
        state.items = [];
        calculateTotals(state);
      })
      .addMatcher(
        (action) => action.type.startsWith("cart/") &&
          action.type.endsWith("/pending"),
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )
      .addMatcher(
        (action) => action.type.startsWith("cart/") &&
          action.type.endsWith("/rejected"),
        (state, action) => {
          state.loading = false;
          state.error = action.payload || "Cart request failed";
        }
      )
      .addMatcher(
        (action) => action.type.startsWith("cart/") &&
          action.type.endsWith("/fulfilled"),
        (state) => {
          state.loading = false;
        }
      );
  },
});

export const { resetCart } = cartSlice.actions;

export default cartSlice.reducer;
