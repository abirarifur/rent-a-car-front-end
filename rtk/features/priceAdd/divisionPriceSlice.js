/* eslint-disable no-unsafe-optional-chaining */
import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

export const divisionPriceSlice = createSlice({
  name: "divisionPrice",
  initialState,
  reducers: {
    setDivisionPrice: (state, action) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      return (state = action.payload);
    },
    setSingleDivisionPrice: (state, action) => {
      state.push(action.payload);

      return state;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setDivisionPrice, setSingleDivisionPrice } =
  divisionPriceSlice.actions;

export default divisionPriceSlice.reducer;
