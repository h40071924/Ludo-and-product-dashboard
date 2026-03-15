function Price({oldprice,newprice}){
    
    let style = {
       
        borderStyle:"Solid",
       width:"200px",
       height:"48px",
       
       backgroundColor:"yellow"
    }
    return(
        <div style={style}>
            <span style={{textDecorationLine:"line-through",
                color:888 }}>{oldprice } </span> 
            &nbsp;
            <span style={{fontSize:"bold",color:"dark" }}>{newprice}</span>
            
        </div>
    )
}
export default Price;