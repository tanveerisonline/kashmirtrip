// Login Page Component
// Customer/Provider login with email and password

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaEnvelope, FaLock, FaGoogle, FaPhone } from "react-icons/fa";
import ROUTES from "../../config/routes";
import authService from "../../services/authService";
import { loginSuccess, loginFailure } from "../../redux/slices/authSlice";
import { useNotification } from "../../context/NotificationContext";
import LoadingSpinner from "../Common/LoadingSpinner";
import "./styles/Auth.css";

// Validation schema
const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { showError, showSuccess } = useNotification();
  const [isLoading, setIsLoading] = useState(false);
  const [loginMethod, setLoginMethod] = useState("email"); // email or phone

  const handleSubmit = async (values) => {
    setIsLoading(true);
    try {
      const response = await authService.login(values.email, values.password);
      dispatch(
        loginSuccess({
          user: response.user,
          token: response.token,
        })
      );
      showSuccess("Login successful!");
      navigate(ROUTES.HOME);
    } catch (error) {
      dispatch(loginFailure(error.message));
      showError(error.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Side - Branding */}
        <div className="auth-branding">
          <div className="branding-content">
            <h1>Welcome Back!</h1>
            <p>Discover Kashmir's best travel experiences</p>
            <img src="/assets/images/login-illustration.svg" alt="Login" />
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="auth-form-container">
          <div className="auth-form-wrapper">
            <h2>Login to TripKashmir</h2>

            {/* Login Method Tabs */}
            <div className="login-method-tabs">
              <button
                className={`tab ${loginMethod === "email" ? "active" : ""}`}
                onClick={() => setLoginMethod("email")}
              >
                <FaEnvelope /> Email
              </button>
              <button
                className={`tab ${loginMethod === "phone" ? "active" : ""}`}
                onClick={() => setLoginMethod("phone")}
              >
                <FaPhone /> Phone
              </button>
            </div>

            {/* Email/Phone Login Form */}
            {loginMethod === "email" ? (
              <Formik
                initialValues={{ email: "", password: "" }}
                validationSchema={LoginSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting }) => (
                  <Form className="auth-form">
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
                      <label htmlFor="password">Password</label>
                      <div className="input-wrapper">
                        <FaLock className="input-icon" />
                        <Field
                          type="password"
                          name="password"
                          placeholder="Enter your password"
                          className="form-input"
                        />
                      </div>
                      <ErrorMessage
                        name="password"
                        component="p"
                        className="error-message"
                      />
                    </div>

                    <Link
                      to={ROUTES.FORGOT_PASSWORD}
                      className="forgot-password-link"
                    >
                      Forgot password?
                    </Link>

                    <button
                      type="submit"
                      className="btn btn-primary btn-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Logging in..." : "Login"}
                    </button>
                  </Form>
                )}
              </Formik>
            ) : (
              // Phone login form (similar structure)
              <Form className="auth-form">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" placeholder="Enter your phone number" />
                </div>
                <button type="submit" className="btn btn-primary btn-full">
                  Send OTP
                </button>
              </Form>
            )}

            {/* Divider */}
            <div className="divider">
              <span>Or continue with</span>
            </div>

            {/* Social Login */}
            <div className="social-login">
              <button className="social-btn google">
                <FaGoogle /> Google
              </button>
              <button className="social-btn facebook">
                <span>f</span> Facebook
              </button>
            </div>

            {/* Sign Up Link */}
            <p className="auth-footer">
              Don't have an account?{" "}
              <Link to={ROUTES.SIGNUP}>Sign up here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
