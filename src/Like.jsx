import { useState } from "react";

function Like(){
    let[isliked,setIsliked] =useState(false)
    function toggel(){
        setIsliked(!isliked)
        console.log(isliked)
    }
    return(
        <div>
            
           <h3> {isliked ?<i className="fa-solid fa-heart" style={{color:"red"}}></i>:<i className="fa-regular fa-heart"></i>}</h3>
            <button onClick={toggel}>click</button>
        </div>
    )
}
export default Like;