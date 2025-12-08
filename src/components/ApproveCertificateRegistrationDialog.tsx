"use client";

import React from 'react';

interface ApproveCertificateRegistrationDialogProps {
  requestIds: string;
  onClose: () => void;
  onApprove: () => void;
}

const ApproveCertificateRegistrationDialog: React.FC<ApproveCertificateRegistrationDialogProps> = ({ requestIds, onClose, onApprove }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white p-6 border flex flex-col gap-4 w-full max-w-md">
        {/* Screen name and purpose */}
        <h2 className="text-lg font-bold">Approve Certificate Registration Request</h2>
        <p className="text-sm">Confirm approval of a certificate registration request.</p>

        {/* Alert message */}
        <div className="p-4 border">
          <p>Are you sure you want to approve requests {requestIds}?</p>
        </div>

        {/* Action buttons */}
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="p-2 border">
            Cancel
          </button>
          <button onClick={onApprove} className="p-2 border">
            Approve
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApproveCertificateRegistrationDialog;