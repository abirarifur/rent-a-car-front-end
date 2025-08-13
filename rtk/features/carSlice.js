/* eslint-disable no-unsafe-optional-chaining */
import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

export const carSlice = createSlice({
  name: "carSlice",
  initialState,
  reducers: {
    setCars: (state, action) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      return (state = action.payload);
    },
  },
});

// Action creators are generated for each case reducer function
export const { setCars } = carSlice.actions;

export default carSlice.reducer;
