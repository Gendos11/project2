import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { createCategory, deleteCategory, fetchCategories } from '../api/categoriesApi'

export const loadCategories = createAsyncThunk('categories/load', async () => {
  return fetchCategories()
})

export const addCategory = createAsyncThunk('categories/add', async (payload) => {
  return createCategory(payload)
})

export const removeCategory = createAsyncThunk('categories/remove', async (id) => {
  return deleteCategory(id)
})

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadCategories.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(loadCategories.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(loadCategories.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(addCategory.fulfilled, (state, action) => {
        state.items.push(action.payload)
      })
      .addCase(removeCategory.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload)
      })
  },
})

export default categoriesSlice.reducer
