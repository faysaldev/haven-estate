import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Role } from "@/src/utils/roles";
import type { RootState } from "@/src/redux/store/store"; // Make sure this is correct

export interface User {
  name: string;
  email: string;
  image: string | null; // image might be null
  role: Role;
  phoneNumber: string;
  isEmailVerified: boolean;
  _id: string;
}

type TAuthState = {
  user: User | null;
  ready: boolean;
  showLoginToast: boolean;
  loginToastAction: string;
};

const initialState: TAuthState = {
  user: null,
  ready: false,
  showLoginToast: false,
  loginToastAction: "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.ready = true;
    },
    logout: () => ({ ...initialState, ready: true }),
    showLoginToast: (state, action: PayloadAction<string>) => {
      state.showLoginToast = true;
      state.loginToastAction = action.payload;
    },
    hideLoginToast: (state) => {
      state.showLoginToast = false;
      state.loginToastAction = "";
    },
  },
});

export const { setUser, logout, showLoginToast, hideLoginToast } =
  authSlice.actions;

export default authSlice.reducer;

export const selectCurrentUser = (state: RootState): User | null =>
  state.auth.user;
