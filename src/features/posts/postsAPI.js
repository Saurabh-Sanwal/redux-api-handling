import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async (limit = 6) => {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_limit=${limit}`
    );
    return res.json();
  }
);