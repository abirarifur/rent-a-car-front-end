/* eslint-disable no-unsafe-optional-chaining */
import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

export const dailyPriceSlice = createSlice({
  name: "dailyPrice",
  initialState,
  reducers: {
    setDailyPrice: (state, action) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      return (state = action.payload);
    },
    setSingleDailyPrice: (state, action) => {
      return (state = action.payload);
    },
  },
});

// Action creators are generated for each case reducer function
export const { setDailyPrice, setSingleDailyPrice } = dailyPriceSlice.actions;

export default dailyPriceSlice.reducer;
