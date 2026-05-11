import React from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {
    return (
        <ProductCard
            name="iPhone 15"
            price={12500000}
            image="https://i.guim.co.uk/img/media/18badfc0b64b09f917fd14bbe47d73fd92feeb27/189_335_5080_3048/master/5080.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=1562112c7a64da36ae0a5e75075a0d12"
            inStock={true}
        />
    );
}

export default App;
