// Booking Step 1 Component
// Confirm service details, dates, guests, special requests

import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaCalendar, FaUsers, FaFileAlt } from "react-icons/fa";
import "./styles/Booking.css";

const BookingStep1Schema = Yup.object().shape({
  guests: Yup.number()
    .min(1, "At least 1 guest required")
    .required("Number of guests required"),
  checkInDate: Yup.string().required("Check-in date required"),
  checkOutDate: Yup.string().required("Check-out date required"),
  specialRequests: Yup.string().max(
    500,
    "Special requests must be less than 500 characters"
  ),
});

const BookingStep1 = ({ service, booking, onComplete }) => {
  const handleSubmit = (values) => {
    onComplete({
      guests: values.guests,
      checkInDate: values.checkInDate,
      checkOutDate: values.checkOutDate,
      specialRequests: values.specialRequests,
    });
  };

  return (
    <div className="booking-step-1">
      <h2>Step 1: Confirm Details</h2>

      <Formik
        initialValues={{
          guests: booking.guests || 1,
          checkInDate: booking.checkInDate || "",
          checkOutDate: booking.checkOutDate || "",
          specialRequests: booking.specialRequests || "",
        }}
        validationSchema={BookingStep1Schema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, values }) => (
          <Form className="step-form">
            {/* Guests */}
            <div className="form-section">
              <h3>
                <FaUsers size={18} /> Number of Guests
              </h3>
              <div className="form-group">
                <label htmlFor="guests">How many guests?</label>
                <Field
                  as="select"
                  name="guests"
                  id="guests"
                  className="form-input"
                >
                  {[...Array(service.maxGuests || 6)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} {i === 0 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  name="guests"
                  component="p"
                  className="error-message"
                />
              </div>
            </div>

            {/* Dates */}
            <div className="form-section">
              <h3>
                <FaCalendar size={18} /> Select Dates
              </h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="checkInDate">Check-In Date</label>
                  <Field
                    type="date"
                    name="checkInDate"
                    id="checkInDate"
                    className="form-input"
                  />
                  <ErrorMessage
                    name="checkInDate"
                    component="p"
                    className="error-message"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="checkOutDate">Check-Out Date</label>
                  <Field
                    type="date"
                    name="checkOutDate"
                    id="checkOutDate"
                    className="form-input"
                  />
                  <ErrorMessage
                    name="checkOutDate"
                    component="p"
                    className="error-message"
                  />
                </div>
              </div>
            </div>

            {/* Special Requests */}
            <div className="form-section">
              <h3>
                <FaFileAlt size={18} /> Special Requests
              </h3>
              <div className="form-group">
                <label htmlFor="specialRequests">
                  Any special needs? (Optional)
                </label>
                <Field
                  as="textarea"
                  name="specialRequests"
                  id="specialRequests"
                  placeholder="E.g., vegetarian meals, wheelchair access, etc."
                  rows="4"
                  className="form-input"
                />
                <ErrorMessage
                  name="specialRequests"
                  component="p"
                  className="error-message"
                />
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="btn btn-primary btn-full"
              disabled={isSubmitting}
            >
              Continue to Payment
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default BookingStep1;
