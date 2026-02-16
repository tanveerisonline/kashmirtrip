// Booking Page Component
// 3-step booking wizard: Details → Payment → Confirmation

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import ROUTES from "../../config/routes";
import searchService from "../../services/searchService";
import bookingService from "../../services/bookingService";
import {
  setCurrentBooking,
  updateCurrentBooking,
  clearCurrentBooking,
} from "../../redux/slices/bookingSlice";
import { useNotification } from "../../context/NotificationContext";
import LoadingSpinner from "../Common/LoadingSpinner";
import BookingStep1 from "./BookingStep1";
import BookingStep2 from "./BookingStep2";
import BookingStep3 from "./BookingStep3";
import "./styles/Booking.css";

const BookingPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { showError, showSuccess } = useNotification();

  const currentBooking = useSelector((state) => state.booking.currentBooking);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const [step, setStep] = useState(1);
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN, { state: { from: location.pathname } });
    }
  }, [isAuthenticated, navigate]);

  // Fetch service details
  useEffect(() => {
    const fetchService = async () => {
      try {
        setLoading(true);
        const data = await searchService.getServiceDetail(serviceId);
        setService(data);

        // Initialize booking if not already done
        if (!currentBooking) {
          dispatch(
            setCurrentBooking({
              serviceId: data.id,
              serviceTitle: data.title,
              price: data.price,
              guests: 1,
              dates: {},
              specialRequests: "",
              insurance: false,
              insuranceType: "basic",
            })
          );
        }
      } catch (error) {
        showError("Failed to load service details");
        navigate(ROUTES.SEARCH);
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [serviceId, dispatch, navigate, showError]);

  const handleStep1Complete = (data) => {
    dispatch(updateCurrentBooking(data));
    setStep(2);
    window.scrollTo(0, 0);
  };

  const handleStep2Complete = (paymentData) => {
    dispatch(updateCurrentBooking(paymentData));
    setStep(3);
    window.scrollTo(0, 0);
  };

  const handleStep3Complete = async () => {
    setIsSubmitting(true);
    try {
      const response = await bookingService.createBooking(currentBooking);
      showSuccess("Booking confirmed!");
      dispatch(clearCurrentBooking());
      navigate(
        ROUTES.BOOKING_CONFIRMATION.replace(":bookingId", response.bookingId)
      );
    } catch (error) {
      showError(error.message || "Booking failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!service || !currentBooking) {
    return <div>Error loading booking page</div>;
  }

  return (
    <div className="booking-page">
      <div className="container">
        {/* Steps Indicator */}
        <div className="booking-steps">
          <div
            className={`step ${step >= 1 ? "active" : ""} ${step > 1 ? "completed" : ""}`}
          >
            <div className="step-number">1</div>
            <div className="step-label">Details</div>
          </div>

          <div className="step-divider" />

          <div
            className={`step ${step >= 2 ? "active" : ""} ${step > 2 ? "completed" : ""}`}
          >
            <div className="step-number">2</div>
            <div className="step-label">Payment</div>
          </div>

          <div className="step-divider" />

          <div className={`step ${step >= 3 ? "active" : ""}`}>
            <div className="step-number">3</div>
            <div className="step-label">Review</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="booking-content">
          {/* Left - Form */}
          <main className="booking-form-section">
            {step === 1 && (
              <BookingStep1
                service={service}
                booking={currentBooking}
                onComplete={handleStep1Complete}
              />
            )}

            {step === 2 && (
              <BookingStep2
                booking={currentBooking}
                onComplete={handleStep2Complete}
                onBack={() => setStep(1)}
              />
            )}

            {step === 3 && (
              <BookingStep3
                service={service}
                booking={currentBooking}
                onComplete={handleStep3Complete}
                onBack={() => setStep(2)}
                isSubmitting={isSubmitting}
              />
            )}
          </main>

          {/* Right - Summary */}
          <aside className="booking-summary-section">
            <BookingSummary
              service={service}
              booking={currentBooking}
              step={step}
            />
          </aside>
        </div>
      </div>
    </div>
  );
};

// Booking Summary Component (Sidebar)
const BookingSummary = ({ service, booking, step }) => {
  const totalPrice = service.price * (booking.guests || 1);
  const insurancePrice = booking.insurance
    ? booking.insuranceType === "basic"
      ? 99
      : booking.insuranceType === "standard"
        ? 199
        : 399
    : 0;
  const finalPrice = totalPrice + insurancePrice;

  return (
    <div className="booking-summary">
      <div className="summary-header">
        <img src={service.image} alt={service.title} />
        <h3>{service.title}</h3>
      </div>

      <div className="summary-details">
        <div className="detail-item">
          <span>Base Price</span>
          <span>₹{service.price.toLocaleString()}</span>
        </div>
        <div className="detail-item">
          <span>Guests</span>
          <span>
            {booking.guests} × ₹{service.price.toLocaleString()}
          </span>
        </div>
        {booking.insurance && (
          <div className="detail-item">
            <span>Insurance</span>
            <span>₹{insurancePrice.toLocaleString()}</span>
          </div>
        )}
        <div className="detail-item total">
          <span>Total</span>
          <span>₹{finalPrice.toLocaleString()}</span>
        </div>
      </div>

      <div className="summary-info">
        <p className="escrowed">✓ Payment protected by escrow</p>
        <p className="info-text">
          Your payment is held safely until you confirm the service is
          delivered.
        </p>
      </div>
    </div>
  );
};

export default BookingPage;
