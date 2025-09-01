import React, {useState} from 'react'
export default function Increment(){
    const [count, setCount] = useState(0)
    console.log(count)

    const increment = () => {
        if(count<10){
         setCount(count+1)
        }else{
            alert("Counter Reached 10")
        }
        
    };

    const decrement = () => {
        if(count>0){
         setCount(count-1)
        }else{
            alert("Counter Is Reset")
        }
       
    };


    return (
        <>

            <h2>{count}</h2>
            <button onClick={increment}> + </button>
            <button onClick={decrement}> - </button>
        </>
    )
}