import React, { useState } from "react";
import products from "./Data/Products";
import ProductCard from "./components/ProductCard"; 
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import FilterPanel from "./components/FilterPanel";
import "./App.css"


export default function App(){
const [filters, setFilters] = useState({
  type : new Set(),
  gender: new Set(),
  material : new Set()
});

const [cart, setCart] = useState([]);
const [ selectedProduct, setSelectedProduct] = useState(null);

  const handleAddToCart = (product)=>{
    const next = [ ...cart, product];
    setCart(next);
    console.log("Cart Update:", next);
  };

  const filteredProducts = products.filter((p) => {
    const typeMatch = filters.type.size === 0|| filters.type.has(p.type);
     const genderMatch = filters.gender.size === 0|| filters.gender.has(p.gender);
      const materialMatch = filters.material.size === 0|| filters.material.has(p.material);
      return typeMatch && genderMatch && materialMatch;
  });

  return(
    <div className="app">
      <h1>Fashion Store</h1>
      <p>Cart Items: {cart.length}</p>
      {selectedProduct ? (
        <ProductDetails
        product={selectedProduct}
        onBack = {()=>setSelectedProduct(null)}
        onAddToCart = {handleAddToCart}
        />
      ):(
      <>
        <FilterPanel filters={filters} setFilters={setFilters}/>
        <ProductList
          products={filteredProducts}
          onViewDetails = {setSelectedProduct}
          onAddToCart = {handleAddToCart}
          />
        </>
      )}
    </div>
  );
}