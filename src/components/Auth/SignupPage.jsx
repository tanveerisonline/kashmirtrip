// Signup Page Component
// New user registration

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaUser, FaEnvelope, FaLock, FaPhone } from "react-icons/fa";
import ROUTES from "../../config/routes";
import authService from "../../services/authService";
import { useNotification } from "../../context/NotificationContext";
import "./styles/Auth.css";

// Validation schema
const SignupSchema = Yup.object().shape({
  fullName: Yup.string()
    .min(2, "Name must be at least 2 characters")
    .required("Full name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
    .required("Phone number is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      "Password must contain uppercase, lowercase, number, and special character"
    )
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
  acceptTerms: Yup.boolean()
    .oneOf([true], "You must accept terms and conditions")
    .required(),
});

const SignupPage = () => {
  const navigate = useNavigate();
  const { showError, showSuccess } = useNotification();
  const [userType, setUserType] = useState("customer"); // customer or provider

  const handleSubmit = async (values) => {
    try {
      const signupData = {
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        password: values.password,
        userType: userType,
      };

      const response = await authService.signup(signupData);
      showSuccess("Account created! Check your email for verification.");
      navigate(ROUTES.VERIFY_EMAIL, { state: { email: values.email } });
    } catch (error) {
      showError(error.message || "Signup failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Side - Branding */}
        <div className="auth-branding">
          <div className="branding-content">
            <h1>Join TripKashmir</h1>
            <p>Start your Kashmir travel adventure today</p>
            <img src="/assets/images/signup-illustration.svg" alt="Signup" />
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="auth-form-container">
          <div className="auth-form-wrapper">
            <h2>Create Account</h2>

            {/* User Type Selection */}
            <div className="user-type-selector">
              <button
                className={`type-btn ${userType === "customer" ? "active" : ""}`}
                onClick={() => setUserType("customer")}
              >
                <FaUser /> Customer
              </button>
              <button
                className={`type-btn ${userType === "provider" ? "active" : ""}`}
                onClick={() => setUserType("provider")}
              >
                <FaUser /> Provider
              </button>
            </div>

            {/* Signup Form */}
            <Formik
              initialValues={{
                fullName: "",
                email: "",
                phone: "",
                password: "",
                confirmPassword: "",
                acceptTerms: false,
              }}
              validationSchema={SignupSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, values }) => (
                <Form className="auth-form">
                  <div className="form-group">
                    <label htmlFor="fullName">Full Name</label>
                    <div className="input-wrapper">
                      <FaUser className="input-icon" />
                      <Field
                        type="text"
                        name="fullName"
                        placeholder="Enter your full name"
                        className="form-input"
                      />
                    </div>
                    <ErrorMessage
                      name="fullName"
                      component="p"
                      className="error-message"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <div className="input-wrapper">
                      <FaEnvelope className="input-icon" />
                      <Field
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        className="form-input"
                      />
                    </div>
                    <ErrorMessage
                      name="email"
                      component="p"
                      className="error-message"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <div className="input-wrapper">
                      <FaPhone className="input-icon" />
                      <Field
                        type="tel"
                        name="phone"
                        placeholder="10-digit phone number"
                        className="form-input"
                      />
                    </div>
                    <ErrorMessage
                      name="phone"
                      component="p"
                      className="error-message"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <div className="input-wrapper">
                      <FaLock className="input-icon" />
                      <Field
                        type="password"
                        name="password"
                        placeholder="Create a strong password"
                        className="form-input"
                      />
                    </div>
                    <ErrorMessage
                      name="password"
                      component="p"
                      className="error-message"
                    />
                    <small className="password-hint">
                      At least 8 characters with uppercase, lowercase, number,
                      and special character
                    </small>
                  </div>

                  <div className="form-group">
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <div className="input-wrapper">
                      <FaLock className="input-icon" />
                      <Field
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm your password"
                        className="form-input"
                      />
                    </div>
                    <ErrorMessage
                      name="confirmPassword"
                      component="p"
                      className="error-message"
                    />
                  </div>

                  <div className="checkbox-group">
                    <Field
                      type="checkbox"
                      name="acceptTerms"
                      id="acceptTerms"
                    />
                    <label htmlFor="acceptTerms">
                      I agree to the{" "}
                      <Link to={ROUTES.TERMS}>Terms and Conditions</Link> and{" "}
                      <Link to={ROUTES.PRIVACY}>Privacy Policy</Link>
                    </label>
                  </div>
                  <ErrorMessage
                    name="acceptTerms"
                    component="p"
                    className="error-message"
                  />

                  <button
                    type="submit"
                    className="btn btn-primary btn-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Creating Account..." : "Create Account"}
                  </button>
                </Form>
              )}
            </Formik>

            {/* Login Link */}
            <p className="auth-footer">
              Already have an account? <Link to={ROUTES.LOGIN}>Login here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage; 
