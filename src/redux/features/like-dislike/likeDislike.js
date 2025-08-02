import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  like: 0,
  dislike: 0,
};

const likeDislikeSlice = createSlice({
  name: "likeDislike",
  initialState,
  reducers: {
    likeAdd: state => {
      state.like += 1;
    },
    dislikeAdd: state => {
      state.dislike += 1;
    },
    resets: state => {
      state.like = 0;
      state.dislike = 0;
    },
  },
});

export const { likeAdd, dislikeAdd, resets } = likeDislikeSlice.actions;
export default likeDislikeSlice.reducer;
