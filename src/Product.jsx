import "./Product.css"
import Price from "./Price.jsx";
function Product({idx}){
    let title = ["laptop","Phone","Pen"]
    let oldprice =["50000","15000","20"]
    let newprice=["45000","10000","10"]
    let description =["good quality","super fast","smooth"]

    let style ={
        backgroundColor:"lightblue"
    }
 
    
    return(
        <div className="Product" style={style}>
            <h4 >{title[idx]}</h4>
          
        <h4 > {description[idx]}</h4>
        <Price oldprice={oldprice[idx]} newprice={newprice[idx]}/>
            

        </div>
    )
}
export default Product;