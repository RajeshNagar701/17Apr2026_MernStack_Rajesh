import { createSlice } from "@reduxjs/toolkit";

export const Task_Reducer =createSlice({
    name:'task',
    initialState:{
        number:1,
        name:"Raj Nagar",
        IsImage:true
    },
    reducers:{

        Change:(state)=>{
            return({...state,name:"Akash Nagar"})
        },
        Plus:(state)=>{
            return({...state,number:state.number+1})
        },
        Minus:(state)=>{
            return({...state,number:state.number-1})
        },
        Hide:(state)=>{
            return({...state,IsImage:false})
        },
        Show:(state)=>{
            return({...state,IsImage:true})
        },
        Toogle:(state)=>{
            return({...state,IsImage:!state.IsImage})
        }
    }
})

export const { Change, Plus, Minus,Hide,Show,Toogle } = Task_Reducer.actions
export default Task_Reducer.reducer