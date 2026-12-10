import { configureStore } from '@reduxjs/toolkit'

import Task_Reducer from '../feature/Website/Task_Reducer'

export const store = configureStore({

  // created all useReducer registere here 
  reducer: {
    'task': Task_Reducer
  }
})