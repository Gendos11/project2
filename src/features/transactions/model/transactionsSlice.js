import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import {
  createTransaction,
  deleteTransaction,
  fetchTransactions,
} from '../api/transactionsApi'

export const loadTransactions = createAsyncThunk('transactions/load', async () => {
  return fetchTransactions()
})

export const addTransaction = createAsyncThunk('transactions/add', async (payload) => {
  return createTransaction(payload)
})

export const removeTransaction = createAsyncThunk('transactions/remove', async (id) => {
  return deleteTransaction(id)
})

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    filters: {
      type: 'all',
      accountId: 'all',
      categoryId: 'all',
      search: '',
    },
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    resetFilters: (state) => {
      state.filters = {
        type: 'all',
        accountId: 'all',
        categoryId: 'all',
        search: '',
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadTransactions.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(loadTransactions.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(loadTransactions.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(addTransaction.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
      })
      .addCase(removeTransaction.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload)
      })
  },
})

export const { setFilters, resetFilters } = transactionsSlice.actions
export default transactionsSlice.reducer
