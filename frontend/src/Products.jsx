import { useEffect, useState } from 'react';

async function fetchProducts() {
    const response = await fetch("/api/v1/products");
    const data = await response.json();
    return data.result.rows;
}

function Products() {
    const [products, setProducts] = useState([]);

    const loadProducts = async () => {
        const results = await fetchProducts();
        console.log(results);
        setProducts(results);
    };
    const handleEffect = () => {
        loadProducts();
    };
    useEffect(handleEffect, []);

    return (
      <section>
        <h2>Products ({products.length} total)</h2>
        {products.map((product) => (
            <p>
                <b>{product.name}</b>:
                ${`${product.price} `} 
                (Supplier #{product.supplierId})
            </p>
        ))}
      </section>
    );
}

export default Products;
