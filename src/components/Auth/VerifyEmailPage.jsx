// Email Verification Page
// OTP verification after signup

import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import ROUTES from "../../config/routes";
import authService from "../../services/authService";
import { useNotification } from "../../context/NotificationContext";
import "./styles/Auth.css";

const VerifyEmailSchema = Yup.object().shape({
  otp: Yup.string()
    .length(6, "OTP must be 6 digits")
    .matches(/^[0-9]+$/, "OTP must contain only numbers")
    .required("OTP is required"),
});

const VerifyEmailPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { showError, showSuccess, showInfo } = useNotification();
  const email = location.state?.email || "";
  const [isResending, setIsResending] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  // Resend timer countdown
  useEffect(() => {
    let interval;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleVerify = async (values) => {
    try {
      const response = await authService.verifyEmail(email, values.otp);
      showSuccess("Email verified successfully!");
      navigate(ROUTES.LOGIN);
    } catch (error) {
      showError(error.message || "Verification failed");
    }
  };

  const handleResendOTP = async () => {
    setIsResending(true);
    try {
      await authService.resendOTP(email);
      showSuccess("OTP sent to your email");
      setResendTimer(60);
    } catch (error) {
      showError(error.message || "Failed to resend OTP");
    } finally {
      setIsResending(false);
    }
  };

  if (!email) {
    return (
      <div className="verify-page">
        <p>Invalid verification page</p>
      </div>
    );
  }

  return (
    <div className="verify-page">
      <div className="verify-container">
        <h2>Verify Your Email</h2>
        <p>We've sent a 6-digit OTP to {email}</p>

        <Formik
          initialValues={{ otp: "" }}
          validationSchema={VerifyEmailSchema}
          onSubmit={handleVerify}
        >
          {({ isSubmitting }) => (
            <Form className="verify-form">
              <div className="form-group">
                <label htmlFor="otp">Enter OTP</label>
                <Field
                  type="text"
                  name="otp"
                  placeholder="000000"
                  className="otp-input"
                  maxLength="6"
                />
                <ErrorMessage
                  name="otp"
                  component="p"
                  className="error-message"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Verifying..." : "Verify Email"}
              </button>
            </Form>
          )}
        </Formik>

        <div className="resend-section">
          <p>Didn't receive OTP?</p>
          <button
            onClick={handleResendOTP}
            disabled={isResending || resendTimer > 0}
            className="resend-btn"
          >
            {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : "Resend OTP"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmailPage;
