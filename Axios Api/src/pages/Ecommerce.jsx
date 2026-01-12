import { useState } from "react";
import Products from "./Products";
import Cart from "./Cart";
import Checkout from "./Checkout";

export default function Ecommerce() {
    const [cart, setCart] = useState([]);

    return (
        <div className="container">
            <h1> ZapZone </h1>

            {/* Render Products only once */}
            <Products cart={cart} setCart={setCart} />

            <Cart cart={cart} setCart={setCart} />

            {cart.length > 0 && <Checkout cart={cart} />}
        </div>
    );
}
