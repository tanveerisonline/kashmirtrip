// Booking Step 2 Component
// Payment details and insurance selection

import React, { useState } from "react";
import { FaCreditCard, FaUmbrellaBeach, FaArrowLeft } from "react-icons/fa";
import InsuranceOption from "./InsuranceOption";
import RazorpayIntegration from "../Payment/RazorpayIntegration";
import "./styles/Booking.css";

const BookingStep2 = ({ booking, onComplete, onBack }) => {
  const [insurance, setInsurance] = useState({
    selected: booking.insurance || false,
    type: booking.insuranceType || "basic",
  });
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleInsuranceChange = (selected, type) => {
    setInsurance({ selected, type });
  };

  const handlePaymentSuccess = (paymentData) => {
    onComplete({
      ...booking,
      insurance: insurance.selected,
      insuranceType: insurance.type,
      paymentMethod,
      paymentData,
    });
  };

  return (
    <div className="booking-step-2">
      <h2>Step 2: Payment Details</h2>

      {/* Insurance Options */}
      <div className="form-section">
        <h3>
          <FaUmbrellaBeach size={18} /> Trip Insurance (Optional)
        </h3>
        <p className="section-description">
          Protect your trip with our comprehensive travel insurance
        </p>

        <div className="insurance-options">
          <InsuranceOption
            type="basic"
            price={99}
            coverage="Basic"
            features={[
              "Trip cancellation",
              "Medical emergency",
              "Lost luggage",
            ]}
            selected={insurance.selected && insurance.type === "basic"}
            onSelect={() => handleInsuranceChange(true, "basic")}
          />

          <InsuranceOption
            type="standard"
            price={199}
            coverage="Standard"
            features={[
              "Everything in Basic",
              "Adventure activities",
              "Equipment loss",
            ]}
            selected={insurance.selected && insurance.type === "standard"}
            onSelect={() => handleInsuranceChange(true, "standard")}
            recommended
          />

          <InsuranceOption
            type="premium"
            price={399}
            coverage="Premium"
            features={[
              "Everything in Standard",
              "24/7 concierge",
              "Delay coverage",
            ]}
            selected={insurance.selected && insurance.type === "premium"}
            onSelect={() => handleInsuranceChange(true, "premium")}
          />

          <button
            type="button"
            className="insurance-skip"
            onClick={() => handleInsuranceChange(false, null)}
          >
            Skip Insurance
          </button>
        </div>
      </div>

      {/* Payment Method */}
      <div className="form-section">
        <h3>
          <FaCreditCard size={18} /> Payment Method
        </h3>

        <div className="payment-methods">
          <label className="payment-method">
            <input
              type="radio"
              value="card"
              checked={paymentMethod === "card"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <span>Credit/Debit Card</span>
          </label>

          <label className="payment-method">
            <input
              type="radio"
              value="upi"
              checked={paymentMethod === "upi"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <span>UPI</span>
          </label>

          <label className="payment-method">
            <input
              type="radio"
              value="netbanking"
              checked={paymentMethod === "netbanking"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <span>Net Banking</span>
          </label>
        </div>
      </div>

      {/* Payment Integration */}
      <div className="form-section">
        <RazorpayIntegration
          amount={booking.totalPrice || 0}
          onSuccess={handlePaymentSuccess}
          onError={(error) => console.error("Payment error:", error)}
        />
      </div>

      {/* Back Button */}
      <button
        type="button"
        className="btn btn-secondary btn-full"
        onClick={onBack}
      >
        <FaArrowLeft /> Back to Details
      </button>
    </div>
  );
};

export default BookingStep2;
