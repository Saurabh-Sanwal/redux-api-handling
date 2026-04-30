import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (limit = 5) => {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/users?_limit=${limit}`
    );
    return res.json();
  }
);