/*


The useReducer Hook is similar to the useState Hook.

It allows for custom state logic.

If you find yourself keeping track of multiple pieces of state that 
rely on complex logic, 

useReducer may be useful.

The useReducer Hook accepts two arguments.

           function  ,   obj
useReducer(<reducer>, <initialState>)



*/
import React, { useReducer } from 'react'
import ReducerImg from './ReducerImg';



export const data = {
    name: "Nagar Raj",
    number: 1,
    IsImage: true,

}
export const myAction = (state, action) => {
    if (action.type == "Change") {
        return ({ ...state, name: "Akash Nagar" })
    }
    if (action.type == "Plus") {
        return ({ ...state, number: state.number + 1 })
    }
    if (action.type == "Minus") {
        return ({ ...state, number: state.number - 1 })
    }
    if (action.type == "Hide") {
        return ({ ...state, IsImage: false })
    }
    if (action.type == "Show") {
        return ({ ...state, IsImage: true })
    }
    if (action.type == "Toogle") {
        return ({ ...state, IsImage:!state.IsImage })
    }
}


function UseReducer() {

    const [state, dispatch] = useReducer(myAction, data)

    return (
        <div className='container mt-5'>

            <button onClick={() => dispatch({ type: 'Change' })}>Change</button>
            <h1>{state.name}</h1>
            <hr />

            <button onClick={() => dispatch({ type: 'Plus' })}>+</button>
            <h1>{state.number}</h1>
            <button onClick={() => dispatch({ type: 'Minus' })}>-</button>
            <hr />

            <button onClick={() => dispatch({ type: 'Hide' })}>Hide</button>
            <button onClick={() => dispatch({ type: 'Show' })}>Show</button>
            <button onClick={() => dispatch({ type: 'Toogle' })}>Hide/Show</button>
            {state.IsImage ? <ReducerImg /> : null}


        </div>
    )
}

export default UseReducer