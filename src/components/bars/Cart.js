import React, { useState } from "react";

export default function CartPage() {
  // Example cart items
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Wireless Headphones",
      price: 120,
      qty: 1,
      image: "https://m.media-amazon.com/images/I/61FrvQMXxJL._AC_UY327_FMwebp_QL65_.jpg"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 90,
      qty: 2,
      image: "https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/c16a0dc3-cda0-4c0b-ad7b-fd6122b20f26._CR0,0,1200,628_SX810_CB1169409_QL70_.png"
    },
  ]);

  // Update quantity
  const updateQty = (id, newQty) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, qty: newQty } : item
      )
    );
  };

  // Remove item
  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  // Calculate totals
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-center">Your Shopping Cart</h2>

      <div className="row">
        {/* Cart Items */}
        <div className="col-md-8">
          {cartItems.length > 0 ? (
            <div className="list-group">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="list-group-item d-flex align-items-center justify-content-between"
                >
                  <div className="d-flex align-items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="me-3 rounded"
                      style={{ width: "80px", height: "80px" }}
                    />
                    <div>
                      <h6 className="mb-1">{item.name}</h6>
                      <p className="text-muted mb-0">${item.price}</p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="d-flex align-items-center">
                    <input
                      type="number"
                      className="form-control me-3"
                      style={{ width: "70px" }}
                      value={item.qty}
                      min="1"
                      onChange={(e) =>
                        updateQty(item.id, parseInt(e.target.value))
                      }
                    />
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted">Your cart is empty.</p>
          )}
        </div>

        {/* Cart Summary */}
        <div className="col-md-4">
          <div className="card p-4 shadow-sm">
            <h5 className="fw-bold">Order Summary</h5>
            <hr />
            <div className="d-flex justify-content-between mb-2">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>Shipping</span>
              <span>$10.00</span>
            </div>
            <div className="d-flex justify-content-between fw-bold mb-3">
              <span>Total</span>
              <span>${(subtotal + 10).toFixed(2)}</span>
            </div>
            <button className="btn btn-success w-100">Proceed to Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
}
