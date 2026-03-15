import { useState } from "react";
function LudoBoard(){
    let [moves,setMoves] = useState({blue:0,red:0,green:0,yellow:0})

    function incblue(){
        setMoves({...moves,blue:moves.blue+1})
    }
    return(
        <div>
            <p>Blue moves:{moves.blue}</p>
            <button style={{backgroundColor:"blue"}} onClick={incblue}>+1</button>
            <p>Yellow moves:{moves.yellow}</p>
            <button style={{backgroundColor:"yellow"}} >+1</button>
            <p>Green moves:</p>
            <button style={{backgroundColor:"green"}}>+1</button>
            <p>Red moves:</p>
            <button style={{backgroundColor:"red"}}>+1</button>
        </div>
    )
}
export default LudoBoard;