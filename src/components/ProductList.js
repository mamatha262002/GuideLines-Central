import React from "react";
import ProductCard from "./ProductCard";

export default function ProductList({products, onViewDetails, onAddToCart}){
    return(
        <div className="grid">
{products.map((p)=>(
    <ProductCard
    key = {p.id}
    product={p}
    onViewDetails={onViewDetails}
    onAddToCart={onAddToCart}
    />
))}
        </div>
    );
}