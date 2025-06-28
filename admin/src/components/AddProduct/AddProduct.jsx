import React, { useState } from 'react';
import './AddProduct.css';
import upload_area from '../../assets/upload_area.svg';

function AddProduct() {
  const [imageFile, setImageFile] = useState(null);       // Stores the actual file
  const [imagePreview, setImagePreview] = useState(null); // Stores the preview URL

  const [productDetails, setProductDetails] = useState({
    name: "",
    image: "",
    category: "women",
    new_price: "",
    old_price: ""
  });

  const changeHandler = (e) => {
    setProductDetails({ ...productDetails, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const Add_Product = async () => {
    console.log("Product Details Before Upload:", productDetails);

    let responseData;
    let formData = new FormData();
    formData.append('product', imageFile);

    try {
      const response = await fetch('http://localhost:4000/upload', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      responseData = await response.json();
      console.log("Upload Response:", responseData);

      if (responseData.success) {
        const product = {
          ...productDetails,
          image: responseData.image_url,
        };

        const res = await fetch('http://localhost:4000/addproduct', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(product),
        });

        const resData = await res.json();
        console.log("Product added:", resData);
        alert("Product successfully added!");

        // ✅ Reset form after successful addition
        setProductDetails({
          name: "",
          image: "",
          category: "women",
          new_price: "",
          old_price: ""
        });
        setImageFile(null);
        setImagePreview(null);
      } else {
        alert("Image upload failed!");
      }
    } catch (err) {
      console.error("Error uploading product:", err);
    }
  };

  return (
    <div className="add-product">
      <h2>Add New Product</h2>
      <form className="add-product-form">
        <div className="form-group">
          <label>Product Title</label>
          <input
            value={productDetails.name}
            onChange={changeHandler}
            type="text"
            name="name"
            placeholder="Enter product name"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Price</label>
            <input
              value={productDetails.old_price}
              onChange={changeHandler}
              type="number"
              name="old_price"
              placeholder="Enter original price"
              required
            />
          </div>

          <div className="form-group">
            <label>Offer Price</label>
            <input
              value={productDetails.new_price}
              onChange={changeHandler}
              type="number"
              name="new_price"
              placeholder="Enter offer price"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Product Category</label>
          <select
            value={productDetails.category}
            onChange={changeHandler}
            name="category"
            required
          >
            <option value="women">Women</option>
            <option value="men">Men</option>
            <option value="kid">Kid</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="file-input" className="image-upload-label">
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="preview-image" />
            ) : (
              <img
                src={upload_area}
                alt="Upload placeholder"
                className="addproduct-thumbnail-img"
              />
            )}
          </label>
          <input
            type="file"
            name="image"
            id="file-input"
            hidden
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            Add_Product();
          }}
          className="add-btn"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
