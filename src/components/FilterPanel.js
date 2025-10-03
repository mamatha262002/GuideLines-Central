import React from "react";


export default function FilterPanel({filters, setFilters}){

    const options = {
        type: ["shirt", "hoodie", "sweatshirt", "v-neck"],
        gender :["male", "female", "unisex"],
        material :["cotton", "satin", "velvet", "polyester"]
    };

    const handleChange = (category, value) =>
    {
        const next = new Set(filters[category]);
        if(next.has(value)){
            next.delete(value);
        }else{
            next.add(value);
        }
        setFilters({ ...filters, [category]:next});

    };


    return(
        <div className="filter-panel">
            <h3>Filters</h3>
            {Object.keys(options).map((category) =>(
                <div key ={category}>
                    <h4>{category.toUpperCase()}</h4>
                    {options[category].map((val)=>(
                        <label key ={val}>
                            <input type ="checkbox" checked = {filters[category].has(val)}
                            onChange={()=>handleChange()}
                            />
                            {val}
                        </label>
                    ))}
            </div>
            ))}
        </div>
    );
}