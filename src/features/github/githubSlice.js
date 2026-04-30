import { createSlice } from "@reduxjs/toolkit";
import { fetchGithubUsers } from "./githubAPI";

const githubSlice = createSlice({
  name: "github",
  initialState: { data: [], loading: false },

  extraReducers: (builder) => {
    builder
      .addCase(fetchGithubUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchGithubUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      });
  }
});

export default githubSlice.reducer;