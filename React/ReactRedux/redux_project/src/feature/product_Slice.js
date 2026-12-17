import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios';

export const insertProduct=createAsyncThunk('insertProduct',async(formvalue)=>{
  const res=await axios.post(`http://localhost:3000/product`,formvalue);
  return res;
});

export const updateProduct=createAsyncThunk('updateProduct',async(formvalue)=>{
  const res=await axios.put(`http://localhost:3000/product/${formvalue.id}`,formvalue);
  return res;
});

export const deleteProduct=createAsyncThunk('deleteProduct',async(id)=>{
  const res=await axios.delete(`http://localhost:3000/product/${id}`);
  return res;
});

export const getProduct=createAsyncThunk('getProduct',async()=>{
  const res=await axios.get(`http://localhost:3000/product`);
  return res.data;
});

export const getSingleProduct=createAsyncThunk('getSingleproduct',async(id)=>{
  const res=await axios.get(`http://localhost:3000/Product/${id}`);
  return res.data;
});

export const product_Slice = createSlice({
  name: 'product',
  initialState:{
    single_product:{},
    products:[]
  },
  reducers: {
    
  },
  extraReducers:(builder)=>{
    builder
      .addCase(getProduct.fulfilled,(state,action)=>{
        state.products=action.payload
      })
  }

})

export default product_Slice.reducer