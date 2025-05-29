import React, { useEffect, useState } from 'react';
import './ListProduct.css';
import remove_icon from '../../assets/cross_icon.png';

function ListProduct() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await fetch('http://localhost:4000/allproducts');
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const removeProduct = async (id) => {
    try {
      const res = await fetch('http://localhost:4000/removeproduct', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (data.success) {
        setProducts(products.filter((product) => product.id !== id));
      }
    } catch (error) {
      console.error('Error removing product:', error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="list-product">
      <h2 className="list-heading">All Products</h2>
      <div className="table-container">
        <table className="product-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Old Price</th>
              <th>New Price</th>
              <th>Category</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {products.map((prod) => (
              <tr key={prod.id}>
                <td>
                  <img src={prod.image} alt="Product Img" className="product-img" />
                </td>
                <td>{prod.name}</td>
                <td>₹{prod.old_price}</td>
                <td>₹{prod.new_price}</td>
                <td>{prod.category}</td>
                <td>
                  <button
                    className="remove-btn"
                    onClick={() => removeProduct(prod.id)}
                  >
                    <img src={remove_icon} alt="remove-icon" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && <p className="no-products">No products found.</p>}
      </div>
    </div>
  );
}

export default ListProduct;
