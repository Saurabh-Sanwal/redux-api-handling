import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "../features/users/usersSlice";
import postsReducer from "../features/posts/postsSlice";
import githubReducer from "../features/github/githubSlice";

export const stores = configureStore({
  reducer: {
    users: usersReducer,
    posts: postsReducer,
    github: githubReducer
  }
});