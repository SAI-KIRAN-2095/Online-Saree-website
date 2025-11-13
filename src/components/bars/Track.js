import React, { useState } from "react";

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [orderFound, setOrderFound] = useState(false);

  // Example tracking data (normally comes from backend API)
  const trackingData = {
    id: "12345",
    status: "Shipped",
    steps: ["Order Placed", "Processing", "Shipped", "Out for Delivery", "Delivered"],
  };

  const handleTrack = () => {
    if (orderId === trackingData.id) {
      setOrderFound(true);
    } else {
      setOrderFound(false);
      alert("Order not found. Please check your Order ID.");
    }
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-center">Track Your Order</h2>

      {/* Search Box */}
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="input-group mb-4">
            <input
              type="text"
              className="form-control"
              placeholder="Enter your Order ID"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
            />
            <button className="btn btn-primary" onClick={handleTrack}>
              Track
            </button>
          </div>
        </div>
      </div>

      {/* Order Tracking */}
      {orderFound && (
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-sm p-4">
              <h5 className="mb-3">Order ID: {trackingData.id}</h5>
              <h6 className="mb-4">Current Status: <span className="text-success">{trackingData.status}</span></h6>

              {/* Progress Bar */}
              <div className="progress mb-3" style={{ height: "25px" }}>
                <div
                  className="progress-bar progress-bar-striped progress-bar-animated bg-success"
                  role="progressbar"
                  style={{
                    width: `${
                      ((trackingData.steps.indexOf(trackingData.status) + 1) /
                        trackingData.steps.length) *
                      100
                    }%`,
                  }}
                >
                  {trackingData.status}
                </div>
              </div>

              {/* Steps */}
              <ul className="list-group list-group-flush">
                {trackingData.steps.map((step, index) => (
                  <li
                    key={index}
                    className={`list-group-item ${
                      step === trackingData.status ? "fw-bold text-success" : ""
                    }`}
                  >
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
