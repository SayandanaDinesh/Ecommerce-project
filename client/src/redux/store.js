
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import productReducer from "./ProductSlice";
import cartReducer from "./cartSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    cart: cartReducer,
  },
});

// Save authentication whenever it changes
store.subscribe(() => {
  const auth = store.getState().auth;

  if (auth.isLoggedIn && auth.access && auth.refresh) {
    localStorage.setItem(
      "auth",
      JSON.stringify({
        user: auth.user,
        access: auth.access,
        refresh: auth.refresh,
      })
    );
  } else {
    localStorage.removeItem("auth");
  }
});

export default store;
