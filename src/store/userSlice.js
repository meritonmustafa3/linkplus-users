import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!response.ok) throw new Error(`HTTP ERROR : ${response.status}`);
  return await response.json();
});

const userSlice = createSlice({
  name: "users",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {
    addUser: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },
      prepare({ name, email, phone, website, street, city, companyName }) {
        return {
          payload: {
            id: Date.now(),
            name,
            email,
            phone: phone || "",
            website: website || "",
            company: { name: companyName || "Link Plus IT" },
            address: { street: street || "", city: city || "" },
          },
        };
      },
    },
    updateUser: (state, action) => {
      const { id, updates } = action.payload;
      const user = state.items.find((u) => u.id === id);
      if (user) {
        Object.assign(user, updates);
      }
    },
    deleteUser: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((u) => u.id !== id);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "failed to fetch the users";
      });
  },
});

export const { addUser, updateUser, deleteUser } = userSlice.actions;
export default userSlice.reducer;

export const selectUsers = (state) => state.users.items;
export const selectUsersStatus = (state) => state.users.status;
export const selectUsersError = (state) => state.users.error;
export const selectUserById = (id) => (state) =>
  state.users.items.find((u) => String(u.id) === String(id));
