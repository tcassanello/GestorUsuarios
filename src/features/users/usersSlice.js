// src/features/users/usersSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  status: 'idle',
  error: null,
};

const REQRES_API_KEY = process.env.REQRES_API_KEY || 'reqres-free-v1';
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    const response = await fetch("https://reqres.in/api/users?page=1", {
      headers: {
        "x-api-key": REQRES_API_KEY,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    console.log("STATUS GET:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.log("ERROR GET RESP:", errorText);
      throw new Error("Error al obtener usuarios");
    }

    const data = await response.json();
    console.log("DATA GET COMPLETA:", data);

    return data.data;
  }
);


export const createUser = createAsyncThunk(
  "users/createUser",
  async (newUser) => {
    const response = await fetch("https://reqres.in/api/users", {
      method: "POST",
      headers: { 
        "x-api-key": REQRES_API_KEY,
        "Content-Type": "application/json" 
    },
      body: JSON.stringify(newUser),
    });

    console.log("STATUS POST:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.log("RESPUESTA ERROR:", errorText);
      throw new Error("Error al crear usuario");
    }

    const data = await response.json();
    console.log("RESPUESTA OK:", data);

    return data;
  }
);


const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
    builder
      // GET
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // POST
      .addCase(createUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items.unshift(action.payload);
      })
      .addCase(createUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default usersSlice.reducer;
