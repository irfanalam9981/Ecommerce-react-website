import React, { useContext, useState } from "react";
import { ShopContext } from "./ShopContext";
import remove_icon from "./Assets/cart_cross_icon.png";

const CartItems = () => {
    const { all_product, cartItems, removeFromCart } = useContext(ShopContext);
    const [promoCode, setPromoCode] = useState("");
    const [discount, setDiscount] = useState(0);
    const shippingCost = 10; // Fixed shipping cost

    // Calculate subtotal
    const subtotal = all_product.reduce((acc, item) => {
        const quantity = cartItems[item.id] || 0;
        return acc + item.new_price * quantity;
    }, 0);

    // Calculate total
    const total = subtotal - discount + shippingCost;

    // Handle Promo Code
    const handleApplyPromo = () => {
        if (promoCode === "SAVE10") {
            setDiscount(subtotal * 0.1); // Apply 10% discount
        } else {
            setDiscount(0);
            alert("Invalid Promo Code");
        }
    };

    // ✅ Razorpay Payment Gateway Integration
    const handleCheckout = () => {
        const options = {
            key: "rzp_test_uNCgjU2eSK51Rw", // Replace with your Razorpay Test Key ID
            amount: total * 100, // Razorpay accepts amount in paise
            currency: "INR",
            name: "Demo Store",
            description: "MCA Project Payment",
            handler: function (response) {
                // This function runs after successful payment
                alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
            },
            prefill: {
                name: "Test User",
                email: "test@example.com",
                contact: "9999999999"
            },
            notes: {
                address: "MCA Test Address"
            },
            theme: {
                color: "#0d6efd"
            }
        };

        const rzp = new window.Razorpay(options);
        rzp.open(); // Open Razorpay popup
    };

    return (
        <div className="container pt-5 pb-5">
            <div className="row">
                <div className="col-md-12">
                    <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th>Products</th>
                                <th>Title</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Total</th>
                                <th>Remove</th>
                            </tr>
                        </thead>
                        <tbody>
                            {all_product.map((item) => {
                                const quantity = cartItems[item.id];
                                if (quantity > 0) {
                                    return (
                                        <tr key={item.id}>
                                            <td>
                                                <img src={item.image} alt={item.name} style={{ width: "50px" }} />
                                            </td>
                                            <td>{item.name}</td>
                                            <td>Rs {item.new_price}</td>
                                            <td>{quantity}</td>
                                            <td>Rs {item.new_price * quantity}</td>
                                            <td>
                                                <img
                                                    src={remove_icon}
                                                    onClick={() => removeFromCart(item.id)}
                                                    alt="Remove"
                                                    style={{ cursor: "pointer", width: "20px" }}
                                                />
                                            </td>
                                        </tr>
                                    );
                                }
                                return null;
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Order Summary */}
            <div className="row mt-4">
                <div className="col-md-12">
                    <h5 className="order_summary_heading">Order Summary</h5>
                    <div className="d-flex justify-content-between">
                        <p>Subtotal:</p>
                        <p>Rs {subtotal.toFixed(2)}</p>
                    </div>
                    <div className="d-flex justify-content-between">
                        <p>Shipping:</p>
                        <p>Rs {shippingCost.toFixed(2)}</p>
                    </div>
                    <div className="d-flex justify-content-between">
                        <p>Discount:</p>
                        <p>-Rs {discount.toFixed(2)}</p>
                    </div>
                    <hr />
                    <div className="d-flex justify-content-between font-weight-bold">
                        <p>Total:</p>
                        <p>Rs {total.toFixed(2)}</p>
                    </div>
                </div>

                {/* Promo Code Section */}
                <div className="col-md-4 promo_form_sp">
                    <p>If you have promo code, Enter it here</p>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter promo code"
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value)}
                        />
                        <button className="btn promoCode_btn" onClick={handleApplyPromo}>
                            Apply
                        </button>
                    </div>
                </div>

                {/* Checkout Button */}
                <div className="col-md-12 offer_content p-0 mt-3">
                    <button className="btn btn-primary" onClick={handleCheckout}>
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartItems;
