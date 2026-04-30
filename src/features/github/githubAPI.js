import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchGithubUsers = createAsyncThunk(
  "github/fetchGithubUsers",
  async () => {
    const res = await fetch("https://api.github.com/users");
    return res.json();
  }
);