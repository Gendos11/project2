import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import {
  createAccount,
  deleteAccount,
  fetchAccounts,
  updateAccount,
} from '../api/accountsApi'

export const loadAccounts = createAsyncThunk('accounts/load', async () => {
  return fetchAccounts()
})

export const addAccount = createAsyncThunk('accounts/add', async (payload) => {
  return createAccount(payload)
})

export const editAccount = createAsyncThunk('accounts/edit', async (payload) => {
  return updateAccount(payload)
})

export const removeAccount = createAsyncThunk('accounts/remove', async (id) => {
  return deleteAccount(id)
})

const accountsSlice = createSlice({
  name: 'accounts',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadAccounts.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(loadAccounts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(loadAccounts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(addAccount.fulfilled, (state, action) => {
        state.items.push(action.payload)
      })
      .addCase(editAccount.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id)
        if (index >= 0) {
          state.items[index] = { ...state.items[index], ...action.payload }
        }
      })
      .addCase(removeAccount.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload)
      })
  },
})

export default accountsSlice.reducer
