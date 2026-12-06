
import { createSlice } from "@reduxjs/toolkit";

// Restore saved authentication when the application starts
const getSavedAuth = () => {
  try {
    const savedAuth = localStorage.getItem("auth");

    if (savedAuth) {
      return JSON.parse(savedAuth);
    }
  } catch (error) {
    console.error("Unable to restore login:", error);
  }

  return null;
};

const savedAuth = getSavedAuth();

const initialState = {
  user: savedAuth?.user || null,
  token: savedAuth?.access || null,
  access: savedAuth?.access || null,
  refresh: savedAuth?.refresh || null,
  isLoggedIn: Boolean(savedAuth?.access),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.access = action.payload.access;
      state.token = action.payload.access;
      state.refresh = action.payload.refresh;
      state.isLoggedIn = true;
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.access = null;
      state.refresh = null;
      state.isLoggedIn = false;
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;


