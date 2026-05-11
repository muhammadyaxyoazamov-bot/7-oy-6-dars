import React from "react";
import "./card.css";

function ProductCard({ name, price, image, inStock }) {
    return (
        <div className="product-card">
            <img src={image} alt={name} className="product-image" />
            <h3 className="product-name">Nomi: {name}</h3>
            <p className="product-price">Narxi: {price.toLocaleString()} so'm</p>
            <p className="stock-status">
                {inStock ? "Mavjud" : "Tugagan"} {inStock ? "✅" : "❌"}
            </p>
        </div>
    );
}

export default ProductCard;
