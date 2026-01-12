import { useEffect, useState } from "react";

export default function Products({ cart, setCart }) {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        setProducts([
            { id: 1, name: "Laptop", price: 1000 },
            { id: 2, name: "Phone", price: 600 },
            { id: 3, name: "Watch", price: 600 }
        ]);
    }, []);

    const addToCart = (product) => {
        const exists = cart.find((item) => item.id === product.id);
        if (exists) {
            setCart(
                cart.map((item) =>
                    item.id === product.id ? { ...item, qty: item.qty + 1 } : item
                )
            );
        } else {
            setCart([...cart, { ...product, qty: 1 }]);
        }
    };

    return (
        <>
            <h2>Products</h2>
            {products.map((product) => (
                <div className="product" key={product.id}>
                    <span>{product.name} - {product.price}</span>
                    <button onClick={() => addToCart(product)}>Add</button>
                </div>
            ))}
            <hr />
        </>
    );
}
