import React from 'react'
import { useSelector } from 'react-redux'

function Image() {

    const { number, name, IsImage } = useSelector((state) => state.task);

    return (
        <div>
            <h1>My numeber Is : {number}</h1>
            <h1>My Name is : {name}</h1>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr5S0qQMkMhLc-XJFw7ldPlt4Wi4bJz3a92XV1UuR6EA&s=10" alt="" />
        </div>
    )
}

export default Image