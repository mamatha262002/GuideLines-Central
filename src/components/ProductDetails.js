import React from "react";


export default function ProductDetails({product, onBack, onAddToCart}){
    if (!product) return null;

    return(
        <div className="details">
            <img src={product.image} alt = {product.name} />
            <h2>{product.name}</h2>
            <p>Type: {product.type}</p>
            <p>Gender: {product.gender}</p>
            <p>Material: {product.material}</p>
            <p>Price: ${product.price}</p>

            <button onClick={()=>onAddToCart(product)}>Add To Cart</button>
            <button onClick={onBack}>Back To Products</button>

        </div>
    );
}