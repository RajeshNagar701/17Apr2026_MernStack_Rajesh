
/* 

  state access from Reducer => useSelector
  ACTION access from Reducer => useDispatch
*/

import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Change, Hide, Minus, Plus, Show, Toogle } from './Task_Reducer';
import Image from './Image';

function My_task() {

  const {number,name,IsImage}=useSelector((state)=> state.task);
  const dispatch=useDispatch();


  return (
    <div>
         <button onClick={()=>Change(Plus())}>+</button>
        <h1>Hi my name is : {name}</h1>

        <hr />

        <button onClick={()=>dispatch(Plus())}>+</button>
        <h1>{number}</h1>
        <button onClick={()=>dispatch(Minus())}>-</button>
        
        <hr/>
        <button onClick={()=>dispatch(Hide())}>Hide</button>
        <button onClick={()=>dispatch(Show())}>Show</button>
        <button onClick={()=>dispatch(Toogle())}>Hide/Show</button>
        {IsImage?<Image/> : null}
    </div>
  )
}

export default My_task