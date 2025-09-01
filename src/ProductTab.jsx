import Product from "./Product.jsx";

function ProductTab(){
    return(
      <div className="product-grid">
       <h1>Amazon Card & Shop Now</h1>
      <Product title = "iphone 14" idx = {0} des ={0} />
      <Product title= "Sony Headphones" idx ={1} des = {1}/>
      <Product title = "Samsung Galaxy S23" idx= {2} des={2} />
      <Product title="Apple Mackbook Air" idx = {3} des = {3} />
      </div>
    );
}

export default ProductTab;