/* eslint-disable no-param-reassign */

import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  user: null,
  userToken: null,
  walk_through_completed: false,
  initialToken: null,
};

export const authSlice = createSlice({
  name: 'authSlice',

  initialState,
  reducers: {
    setInitialToken: (state, action) => {
      state.initialToken = action.payload;
    },
    setUserToken: (state, action) => {
      state.userToken = action.payload;
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setWalkThrough: (state, action) => {
      state.walk_through_completed = action.payload;
    },
  },
});

export const {setUser, setUserToken, setWalkThrough, setInitialToken} =
  authSlice.actions;

export default authSlice.reducer;
