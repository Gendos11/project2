import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { createBudget, deleteBudget, fetchBudgets } from '../api/budgetsApi'

export const loadBudgets = createAsyncThunk('budgets/load', async () => {
  return fetchBudgets()
})

export const addBudget = createAsyncThunk('budgets/add', async (payload) => {
  return createBudget(payload)
})

export const removeBudget = createAsyncThunk('budgets/remove', async (id) => {
  return deleteBudget(id)
})

const budgetsSlice = createSlice({
  name: 'budgets',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadBudgets.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(loadBudgets.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(loadBudgets.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(addBudget.fulfilled, (state, action) => {
        state.items.push(action.payload)
      })
      .addCase(removeBudget.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload)
      })
  },
})

export default budgetsSlice.reducer
