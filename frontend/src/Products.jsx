import { useEffect, useState } from 'react';

async function fetchProducts() {
    const response = await fetch("/api/v1/products");
    const data = await response.json();
    return data.result.rows;
}

async function updateProduct(id, product) {
    console.log(JSON.stringify(product));
    const options = { body: product, method: 'PUT' };
    const response = await fetch(`/api/v1/products/${id}`, options);
    const results = await response.json();
    return results;
}

function Products() {
    const [products, setProducts] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentProduct, setCurrentProduct] = useState(null);
    const loadProducts = async () => {
        const results = await fetchProducts();
        setProducts(results);
    };
    useEffect(() => {loadProducts()}, []);

    const closeEditModal = () => {
        setIsEditing(false);
        setCurrentProduct(null);
    };

    const handleEditProduct = (product) => {
        setCurrentProduct(product);
        setIsEditing(true);
    };

    const handleSubmit = async (id, product) => {
        const newProduct = await updateProduct(product);
        setCurrentProduct(newProduct);
        setIsEditing(false);
    };

    const handleInputChange = (product) => {
        setCurrentProduct(product);
    };

    const noop = e => e.stopPropagation();

    return (
      <section>
        <h2>Products ({products.length} total)</h2>
        <div className="products-list">
        {products.map((product) => (
            <p key={product.id}>
                <b>{product.name}</b>:
                ${`${product.price} `} 
                (Supplier #{product.supplierId})
                <button className="edit-btn" onClick={() => handleEditProduct(product)}>Edit</button>
            </p>
        ))}
        </div>
        {isEditing ? (
        <div className="modal-container" onClick={closeEditModal}>
            <aside id="edit-modal" onClick={noop}>
                <header>
                    <h1>Edit Product</h1>
                </header>
                <main>
                    <div className="field">
                        <label htmlFor="name">Name</label>
                        <input
                            name="name"
                            type="text"
                            value={currentProduct.name} 
                            onChange={e => handleInputChange({...currentProduct, name: e.target.value})}
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="price">Price</label>
                        <input
                            name="price"
                            type="number"
                            value={currentProduct.price} 
                            onChange={e => handleInputChange({...currentProduct, price: e.target.value})}
                        />
                    </div>
                    <button type="submit" onClick={() => handleSubmit(currentProduct.id, currentProduct)}>Submit</button>
                </main>
                <footer>
                    <button onClick={closeEditModal}>Close</button>
                </footer>
            </aside>
        </div>
        ) : ""}
      </section>
    );
}

export default Products;
