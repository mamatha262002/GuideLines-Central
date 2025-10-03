import React from "react";

export default function ProductCard({product, onViewDetails, onAddToCart }){
    return(
        <div className="card">
            <img src={product.image} alt = {product.name} />
            <h3>{product.name}</h3>
            <p>${product.price}</p>

            <div className="card-buttons">
            <button onClick={()=>onViewDetails(product)}>View Details</button>
            <button onClick={()=>onAddToCart(product)}>Add To Cart</button>
        </div>
        </div>
    );
}