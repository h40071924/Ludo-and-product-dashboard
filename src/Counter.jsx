import { useState } from "react";
function Counter(){
    let [count,setCount] =useState(0)

    function inccount(){
       setCount(count+1)
    }
    return(
        <div>
            <h3>Count={count}</h3>
            <button onClick={inccount} style={{color:"black",backgroundColor:"pink"}}>inccount</button>
        </div>
    )
}
export default Counter;