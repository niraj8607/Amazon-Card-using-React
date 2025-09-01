import "./Product.css";
import Price from "./Price.jsx";
function Product({title, idx, des}){
    let oldPrice = ["12,495","11,900","1,599","599"];
    let newPrice = ["8,499","7,399", "4,700","99"];
    let description = ["Experience lightning-fast performance with the A15 Bionic chip.","Noise-cancelling headphones with immersive sound quality." ,"Capture stunning photos with its 200MP pro-grade camera." , "Lightweight laptop powered by the M2 chip for all-day battery life."];
    return(
      <div className="product-card">
        <h4>{title}</h4>
        <p>{description[des]}</p>
        <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]} />
      </div>
    );
}

export default Product;