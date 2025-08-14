import { useState } from "react";
export function Counter (){
    const [count,setCount] = useState(0)
    function Increment(){
        setCount(count+1);
    }
    function Decrement(){
        setCount(count-1);
    }
    function Reset(){
        setCount(0)
    }
    return(
        <>
        <h1>Event Handling</h1>
        <h3>Count:{count}</h3>
        <button onClick={Increment}>Increment</button>
        <button onClick={Decrement}>Decrement</button>
        <button onClick={Reset}>Reset</button>
        </>
    )
}