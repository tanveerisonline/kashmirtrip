// Settings Component
// Account preferences and security

import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaLock, FaBell, FaEye, FaTrash } from "react-icons/fa";
import { useNotification } from "../../context/NotificationContext";
import userService from "../../services/userService";
import "./styles/Profile.css";

const ChangePasswordSchema = Yup.object().shape({
  currentPassword: Yup.string().required("Current password required"),
  newPassword: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("New password required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("newPassword")], "Passwords must match")
    .required(),
});

const Settings = ({ user, onLogout }) => {
  const { showSuccess, showError } = useNotification();
  const [activeSection, setActiveSection] = useState("notifications");
  const [notifications, setNotifications] = useState({
    emailBookings: true,
    emailMessages: true,
    emailOffers: false,
    smsUpdates: true,
  });

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;
    setNotifications((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleSaveNotifications = async () => {
    try {
      await userService.updateNotifications(notifications);
      showSuccess("Notification settings updated");
    } catch (error) {
      showError("Failed to update settings");
    }
  };

  const handleChangePassword = async (values, { setSubmitting }) => {
    try {
      await userService.changePassword(
        values.currentPassword,
        values.newPassword
      );
      showSuccess("Password changed successfully");
    } catch (error) {
      showError(error.message || "Failed to change password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="settings-page">
      <h2>Account Settings</h2>

      {/* Tabs */}
      <div className="settings-tabs">
        <button
          className={`settings-tab ${activeSection === "notifications" ? "active" : ""}`}
          onClick={() => setActiveSection("notifications")}
        >
          <FaBell /> Notifications
        </button>
        <button
          className={`settings-tab ${activeSection === "password" ? "active" : ""}`}
          onClick={() => setActiveSection("password")}
        >
          <FaLock /> Password
        </button>
        <button
          className={`settings-tab ${activeSection === "privacy" ? "active" : ""}`}
          onClick={() => setActiveSection("privacy")}
        >
          <FaEye /> Privacy
        </button>
      </div>

      {/* Notification Settings */}
      {activeSection === "notifications" && (
        <div className="settings-section">
          <h3>Notification Preferences</h3>

          <div className="settings-options">
            <label className="setting-option">
              <input
                type="checkbox"
                name="emailBookings"
                checked={notifications.emailBookings}
                onChange={handleNotificationChange}
              />
              <div className="option-info">
                <p className="option-title">Email Booking Updates</p>
                <p className="option-desc">
                  Get emails for new bookings and updates
                </p>
              </div>
            </label>

            <label className="setting-option">
              <input
                type="checkbox"
                name="emailMessages"
                checked={notifications.emailMessages}
                onChange={handleNotificationChange}
              />
              <div className="option-info">
                <p className="option-title">Email Messages</p>
                <p className="option-desc">
                  Get notified when you receive messages
                </p>
              </div>
            </label>

            <label className="setting-option">
              <input
                type="checkbox"
                name="emailOffers"
                checked={notifications.emailOffers}
                onChange={handleNotificationChange}
              />
              <div className="option-info">
                <p className="option-title">Marketing Emails</p>
                <p className="option-desc">
                  Receive special offers and promotions
                </p>
              </div>
            </label>

            <label className="setting-option">
              <input
                type="checkbox"
                name="smsUpdates"
                checked={notifications.smsUpdates}
                onChange={handleNotificationChange}
              />
              <div className="option-info">
                <p className="option-title">SMS Updates</p>
                <p className="option-desc">Get SMS for important updates</p>
              </div>
            </label>
          </div>

          <button onClick={handleSaveNotifications} className="btn btn-primary">
            Save Preferences
          </button>
        </div>
      )}

      {/* Change Password */}
      {activeSection === "password" && (
        <div className="settings-section">
          <h3>Change Password</h3>

          <Formik
            initialValues={{
              currentPassword: "",
              newPassword: "",
              confirmPassword: "",
            }}
            validationSchema={ChangePasswordSchema}
            onSubmit={handleChangePassword}
          >
            {({ isSubmitting }) => (
              <Form className="settings-form">
                <div className="form-group">
                  <label htmlFor="currentPassword">Current Password</label>
                  <Field
                    type="password"
                    name="currentPassword"
                    id="currentPassword"
                    className="form-input"
                  />
                  <ErrorMessage
                    name="currentPassword"
                    component="p"
                    className="error-message"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="newPassword">New Password</label>
                  <Field
                    type="password"
                    name="newPassword"
                    id="newPassword"
                    className="form-input"
                  />
                  <ErrorMessage
                    name="newPassword"
                    component="p"
                    className="error-message"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <Field
                    type="password"
                    name="confirmPassword"
                    id="confirmPassword"
                    className="form-input"
                  />
                  <ErrorMessage
                    name="confirmPassword"
                    component="p"
                    className="error-message"
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Updating..." : "Change Password"}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      )}

      {/* Privacy Settings */}
      {activeSection === "privacy" && (
        <div className="settings-section">
          <h3>Privacy Settings</h3>

          <div className="privacy-options">
            <div className="privacy-option">
              <div className="option-info">
                <p className="option-title">Profile Visibility</p>
                <p className="option-desc">
                  Make your profile visible to other users
                </p>
              </div>
              <select defaultValue="public" className="form-input">
                <option value="public">Public</option>
                <option value="private">Private</option>
                <option value="friends">Friends Only</option>
              </select>
            </div>

            <div className="privacy-option">
              <div className="option-info">
                <p className="option-title">Show Reviews</p>
                <p className="option-desc">Allow others to see your reviews</p>
              </div>
              <label className="toggle">
                <input type="checkbox" defaultChecked />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>

          <div className="danger-zone">
            <h4>Danger Zone</h4>
            <button
              className="btn btn-danger"
              onClick={() => alert("Delete account feature coming soon")}
            >
              <FaTrash /> Delete Account
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
