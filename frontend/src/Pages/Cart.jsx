import React, { useEffect, useState } from "react";
import CartItems from "../Commponets/CartItems";

function Cart() {
    const [showPopup, setShowPopup] = useState(true); // show on page load

    useEffect(() => {
        // Auto-close after 5 seconds (optional)
        const timer = setTimeout(() => setShowPopup(false), 5000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div>
            {/* Promo Code Popup */}
            {showPopup && (
                <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">🎉 Special Offer!</h5>
                                <button type="button" className="btn-close" onClick={() => setShowPopup(false)}></button>
                            </div>
                            <div className="modal-body">
                                <p>Use promo code <strong>SAVE10</strong> to get 10% off your order.</p>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-primary" onClick={() => setShowPopup(false)}>
                                    Got It
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <CartItems />
        </div>
    );
}

export default Cart;
