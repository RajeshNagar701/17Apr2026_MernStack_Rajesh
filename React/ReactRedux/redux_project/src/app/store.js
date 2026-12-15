import { configureStore } from '@reduxjs/toolkit'
import product_Slice from '../feature/product_Slice'
import category_Slice from '../feature/category_Slice'


export const store = configureStore({
  reducer: {
    product:product_Slice,
    category:category_Slice
  }
})