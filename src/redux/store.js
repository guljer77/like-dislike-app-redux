import { configureStore } from "@reduxjs/toolkit";
import likeDislikeReducer from './features/like-dislike/likeDislike'

export const store = configureStore({
  reducer:{
    likeDislike: likeDislikeReducer,
  }
})