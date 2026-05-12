import React from 'react';
import Card from '../components/Card';

const Fees = () => {
  return (
    <div className="container" style={{ padding: '40px 0', maxWidth: '800px' }}>
      <h1 className="text-center mb-4 text-primary">Fee Structure & Information</h1>
      
      <Card className="mb-4">
        <h3 className="mb-3">Standard Fee Breakdown</h3>
        <ul style={{ listStyleType: 'disc', paddingLeft: '20px', lineHeight: '2' }}>
          <li><strong>Admission Fee:</strong> $500 (One-time, non-refundable)</li>
          <li><strong>Tuition Fee:</strong> $150 / month</li>
          <li><strong>Lab Fee:</strong> $50 / term (Applicable for Class 9 & 10)</li>
          <li><strong>Transport Fee:</strong> $80 / month (Optional)</li>
        </ul>
      </Card>

      <Card className="mb-4">
        <h3 className="mb-3">Payment Instructions</h3>
        <p className="mb-2">Please note that we do not accept online payments through the website at this time. All fee payments must be made via bank transfer or direct deposit using the following details:</p>
        <div style={{ backgroundColor: '#f9fafb', padding: '16px', borderRadius: '8px' }}>
          <p><strong>Bank:</strong> National Standard Bank</p>
          <p><strong>Account Title:</strong> Royal Grammar School</p>
          <p><strong>Account Number:</strong> 0012-3456-7890</p>
        </div>
        <p className="mt-3 text-red-500"><strong>Due Dates:</strong> Fees are due by the 5th of every month. A late fee of $10 will be charged for payments received after the 10th.</p>
      </Card>

      <Card>
        <h3 className="mb-3">Refund Policy</h3>
        <p>Tuition fees are non-refundable once the month has commenced. Admission fees are strictly non-refundable. For transport cancellation, a 15-day notice is required.</p>
      </Card>
    </div>
  );
};

export default Fees;
