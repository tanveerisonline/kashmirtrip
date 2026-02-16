// Pricing Info Component
// Display pricing details and breakdowns

import React from "react";
import { formatCurrency } from "../../utils/formatters";
import "./styles/ServiceDetail.css";

const PricingInfo = ({ service }) => {
  if (!service) return null;

  return (
    <div className="pricing-info">
      <table className="pricing-table">
        <tbody>
          <tr>
            <td>Base Price</td>
            <td>{formatCurrency(service.price)}</td>
          </tr>
          {service.taxes && (
            <tr>
              <td>Taxes & Fees</td>
              <td>{formatCurrency(service.taxes)}</td>
            </tr>
          )}
          {service.serviceFee && (
            <tr>
              <td>Service Fee</td>
              <td>{formatCurrency(service.serviceFee)}</td>
            </tr>
          )}
          {service.discount && (
            <tr className="discount">
              <td>Discount</td>
              <td>-{formatCurrency(service.discount)}</td>
            </tr>
          )}
          <tr className="total">
            <td>Total Price</td>
            <td>
              {formatCurrency(
                (service.price || 0) +
                  (service.taxes || 0) +
                  (service.serviceFee || 0) -
                  (service.discount || 0)
              )}
            </td>
          </tr>
        </tbody>
      </table>

      {service.cancellationPolicy && (
        <div className="cancellation-policy">
          <h4>Cancellation Policy</h4>
          <p>{service.cancellationPolicy}</p>
        </div>
      )}
    </div>
  );
};

export default PricingInfo;
