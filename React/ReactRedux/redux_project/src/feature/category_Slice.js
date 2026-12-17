import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'


export const insertCategory = createAsyncThunk('insertCategory', async (formvalue) => {
  const res = await axios.post(`http://localhost:3000/category`, formvalue);
  return res;
});

export const updateCategory = createAsyncThunk('updateCategory', async (formvalue) => {
  const res = await axios.put(`http://localhost:3000/category/${formvalue.id}`, formvalue);
  return res;
});

export const deleteCategory = createAsyncThunk('deleteCategory', async (id) => {
  const res = await axios.delete(`http://localhost:3000/category/${id}`);
  return res;
});

export const getCategory = createAsyncThunk('getCategory', async () => {
  const res = await axios.get(`http://localhost:3000/category`);
  return res.data;
});

export const getSingleCategory = createAsyncThunk('getSingleCategory', async (id) => {
  const res = await axios.get(`http://localhost:3000/category/${id}`);
  return res.data;
});


export const category_Slice = createSlice({
  name: 'category',
  initialState: {
    logo: "Tops Technologies",
    status: "",
    single_category: {},
    categories: []
  },
  reducers: {
    change: (state) => {
      return ({ ...state, logo: "Tops+" })
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCategory.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(getSingleCategory.fulfilled, (state, action) => {
        state.single_category = action.payload;
      })
  }

})

// Action creators are generated for each case reducer function
export const { change } = category_Slice.actions
export default category_Slice.reducer