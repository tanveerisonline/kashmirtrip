// Razorpay Integration Component
// Handles payment processing via Razorpay gateway

import React, { useState } from 'react';
import { FaCreditCard, FaCheckCircle } from 'react-icons/fa';
import { ENV } from '../../config/env';
import './styles/Payment.css';

const RazorpayIntegration = ({ amount, orderId, onSuccess, onFailure }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      // Load Razorpay script
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;

      script.onload = () => {
        const options = {
          key: ENV.RAZORPAY_KEY_ID || '',
          amount: amount * 100, // Convert to paise
          currency: 'INR',
          name: 'TripKashmir',
          description: `Payment for Order #${orderId}`,
          handler: (response) => {
            onSuccess(response);
            setIsProcessing(false);
          },
          prefill: {
            email: 'user@tripkashmir.in',
            contact: '9999999999',
          },
          theme: {
            color: '#3399cc',
          },
        };

        const razorpay = new window.Razorpay(options);
        razorpay.open();
      };

      document.body.appendChild(script);
    } catch (error) {
      console.error('Payment error:', error);
      onFailure(error);
      setIsProcessing(false);
    }
  };

  return (
    <div className="razorpay-integration">
      <div className="payment-section">
        <h3>
          <FaCreditCard size={18} /> Payment Details
        </h3>

        <div className="amount-display">
          <p className="amount-label">Total Amount</p>
          <p className="amount-value">�{amount?.toLocaleString()}</p>
        </div>

        <button
          onClick={handlePayment}
          disabled={isProcessing || !amount}
          className="pay-button"
        >
          {isProcessing ? 'Processing...' : 'Pay Now'}
        </button>

        <div className="payment-info">
          <FaCheckCircle size={14} />
          <p>Secure payment powered by Razorpay</p>
        </div>
      </div>
    </div>
  );
};

export default RazorpayIntegration;
