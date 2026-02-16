// Raise Dispute Component
// Form to create a new dispute

import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaExclamationTriangle, FaFileAlt, FaPaperclip } from "react-icons/fa";
import ROUTES from "../../config/routes";
import disputeService from "../../services/disputeService";
import { useNotification } from "../../context/NotificationContext";
import "./styles/Disputes.css";

const RaiseDisputeSchema = Yup.object().shape({
  title: Yup.string()
    .min(10, "Title must be at least 10 characters")
    .required("Title is required"),
  reason: Yup.string()
    .min(20, "Please provide detailed reason")
    .required("Reason is required"),
  description: Yup.string()
    .min(50, "Please describe the issue in detail")
    .required("Description is required"),
  supportingDocs: Yup.array().min(
    1,
    "Please upload at least one supporting document"
  ),
});

const RaiseDispute = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();

  const handleSubmit = async (values) => {
    try {
      const response = await disputeService.createDispute({
        ...values,
        bookingId,
      });
      showSuccess("Dispute raised successfully!");
      navigate(ROUTES.DISPUTES);
    } catch (error) {
      showError(error.message || "Failed to raise dispute");
    }
  };

  return (
    <div className="raise-dispute">
      <div className="container">
        <div className="dispute-form-wrapper">
          <div className="form-header">
            <FaExclamationTriangle size={32} color="#ff6b35" />
            <h1>Raise a Dispute</h1>
            <p>We're here to help resolve any issues</p>
          </div>

          <Formik
            initialValues={{
              title: "",
              reason: "",
              description: "",
              supportingDocs: [],
            }}
            validationSchema={RaiseDisputeSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, setFieldValue, values }) => (
              <Form className="dispute-form">
                <div className="form-section">
                  <h3>Dispute Title</h3>
                  <div className="form-group">
                    <Field
                      type="text"
                      name="title"
                      placeholder="e.g., Service not as described"
                      className="form-input"
                    />
                    <ErrorMessage
                      name="title"
                      component="p"
                      className="error-message"
                    />
                  </div>
                </div>

                <div className="form-section">
                  <h3>Reason for Dispute</h3>
                  <div className="form-group">
                    <Field as="select" name="reason" className="form-input">
                      <option value="">Select reason</option>
                      <option value="service_not_provided">
                        Service not provided
                      </option>
                      <option value="poor_quality">
                        Poor quality of service
                      </option>
                      <option value="misleading_description">
                        Misleading description
                      </option>
                      <option value="unprofessional">
                        Unprofessional behavior
                      </option>
                      <option value="payment_issue">Payment issue</option>
                      <option value="other">Other</option>
                    </Field>
                    <ErrorMessage
                      name="reason"
                      component="p"
                      className="error-message"
                    />
                  </div>
                </div>

                <div className="form-section">
                  <h3>Detailed Description</h3>
                  <div className="form-group">
                    <Field
                      as="textarea"
                      name="description"
                      placeholder="Please describe what happened in detail..."
                      rows="6"
                      className="form-input"
                    />
                    <ErrorMessage
                      name="description"
                      component="p"
                      className="error-message"
                    />
                  </div>
                </div>

                <div className="form-section">
                  <h3>
                    <FaPaperclip /> Supporting Documents
                  </h3>
                  <p className="section-hint">
                    Upload photos, screenshots, or documents as evidence
                  </p>
                  <label className="file-upload">
                    <input
                      type="file"
                      multiple
                      onChange={(e) =>
                        setFieldValue(
                          "supportingDocs",
                          Array.from(e.target.files)
                        )
                      }
                    />
                    <span>Click to upload or drag and drop</span>
                  </label>
                  {values.supportingDocs.length > 0 && (
                    <div className="file-list">
                      {values.supportingDocs.map((file, idx) => (
                        <p key={idx}>{file.name}</p>
                      ))}
                    </div>
                  )}
                  <ErrorMessage
                    name="supportingDocs"
                    component="p"
                    className="error-message"
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    onClick={() => navigate(ROUTES.DISPUTES)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Dispute"}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default RaiseDispute;
