// Edit Profile Component
// Update user profile information

import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaFileAlt,
} from "react-icons/fa";
import userService from "../../services/userService";
import { useNotification } from "../../context/NotificationContext";
import "./styles/Profile.css";

const EditProfileSchema = Yup.object().shape({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string().matches(/^[0-9]{10}$/, "Phone must be 10 digits"),
  address: Yup.string(),
  city: Yup.string(),
  state: Yup.string(),
  postalCode: Yup.string(),
  bio: Yup.string().max(500, "Bio must be less than 500 characters"),
});

const EditProfile = ({ user, onSave }) => {
  const { showSuccess, showError } = useNotification();
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = async (values) => {
    try {
      await userService.updateProfile(values);
      showSuccess("Profile updated successfully!");
      setIsEditing(false);
      onSave();
    } catch (error) {
      showError(error.message || "Failed to update profile");
    }
  };

  return (
    <div className="edit-profile">
      <div className="edit-header">
        <h2>Profile Information</h2>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`btn ${isEditing ? "btn-secondary" : "btn-primary"}`}
        >
          {isEditing ? "Cancel" : "Edit"}
        </button>
      </div>

      {isEditing ? (
        <Formik
          initialValues={{
            firstName: user?.firstName || "",
            lastName: user?.lastName || "",
            email: user?.email || "",
            phone: user?.phone || "",
            address: user?.address || "",
            city: user?.city || "",
            state: user?.state || "",
            postalCode: user?.postalCode || "",
            bio: user?.bio || "",
          }}
          validationSchema={EditProfileSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="edit-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>
                  <div className="input-wrapper">
                    <FaUser className="input-icon" />
                    <Field
                      type="text"
                      name="firstName"
                      id="firstName"
                      className="form-input"
                    />
                  </div>
                  <ErrorMessage
                    name="firstName"
                    component="p"
                    className="error-message"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>
                  <div className="input-wrapper">
                    <FaUser className="input-icon" />
                    <Field
                      type="text"
                      name="lastName"
                      id="lastName"
                      className="form-input"
                    />
                  </div>
                  <ErrorMessage
                    name="lastName"
                    component="p"
                    className="error-message"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <div className="input-wrapper">
                    <FaEnvelope className="input-icon" />
                    <Field
                      type="email"
                      name="email"
                      id="email"
                      className="form-input"
                      disabled
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <div className="input-wrapper">
                    <FaPhone className="input-icon" />
                    <Field
                      type="tel"
                      name="phone"
                      id="phone"
                      className="form-input"
                    />
                  </div>
                  <ErrorMessage
                    name="phone"
                    component="p"
                    className="error-message"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="address">Address</label>
                <div className="input-wrapper">
                  <FaMapMarkerAlt className="input-icon" />
                  <Field
                    type="text"
                    name="address"
                    id="address"
                    className="form-input"
                    placeholder="Street address"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">City</label>
                  <Field
                    type="text"
                    name="city"
                    id="city"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="state">State</label>
                  <Field
                    type="text"
                    name="state"
                    id="state"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="postalCode">Postal Code</label>
                  <Field
                    type="text"
                    name="postalCode"
                    id="postalCode"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="bio">Bio</label>
                <div className="input-wrapper">
                  <FaFileAlt className="input-icon" />
                  <Field
                    as="textarea"
                    name="bio"
                    id="bio"
                    className="form-input"
                    placeholder="Tell travelers about yourself"
                    rows="4"
                  />
                </div>
                <ErrorMessage
                  name="bio"
                  component="p"
                  className="error-message"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Saving..." : "Save Changes"}
              </button>
            </Form>
          )}
        </Formik>
      ) : (
        <div className="profile-info-display">
          <div className="info-item">
            <span className="label">First Name</span>
            <span className="value">{user?.firstName}</span>
          </div>
          <div className="info-item">
            <span className="label">Last Name</span>
            <span className="value">{user?.lastName}</span>
          </div>
          <div className="info-item">
            <span className="label">Email</span>
            <span className="value">{user?.email}</span>
          </div>
          <div className="info-item">
            <span className="label">Phone</span>
            <span className="value">{user?.phone || "Not provided"}</span>
          </div>
          <div className="info-item">
            <span className="label">Bio</span>
            <span className="value">{user?.bio || "No bio added"}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditProfile;
