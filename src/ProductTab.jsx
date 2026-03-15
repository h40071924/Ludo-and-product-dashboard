import Product from "./Product.jsx"
function ProductTab(){
    let style={
       
     
      display: "flex", 
      flexWrap:"wrap",
      justifyContent: "space-evenly",
      alignItems: "center"
    }
    return(
        <div style={style}>
            <Product  idx={0}/>
            <Product  idx={1}/>
            <Product idx={2}/>
        </div>
    )
}
export default ProductTab;