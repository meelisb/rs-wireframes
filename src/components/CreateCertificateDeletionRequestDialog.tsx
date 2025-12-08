"use client";

import React from 'react';

interface CertificateDetails {
  ca: string;
  serialNumber: string;
  subject: string;
  expires: string;
}

interface CreateCertificateDeletionRequestDialogProps {
  certificateSubject: string;
  certificateDetails: CertificateDetails;
  serverOwnerName: string;
  serverOwnerClass: string;
  serverOwnerCode: string;
  serverCode: string;
  onClose: () => void;
  onDelete: () => void;
}

const CreateCertificateDeletionRequestDialog: React.FC<CreateCertificateDeletionRequestDialogProps> = ({
  certificateSubject,
  certificateDetails,
  serverOwnerName,
  serverOwnerClass,
  serverOwnerCode,
  serverCode,
  onClose,
  onDelete
}) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white p-6 border flex flex-col gap-4 w-full max-w-md">
        {/* Screen name and purpose */}
        <h2 className="text-lg font-bold">Create Certificate Deletion Request</h2>
        <p className="text-sm">Confirm deletion of a certificate.</p>

        {/* Authentication Certificate Information Section */}
        <div className="border p-4 flex flex-col gap-2">
          <h3 className="text-md font-medium">Authentication Certificate Information</h3>
          <p><strong>CA:</strong> {certificateDetails.ca}</p>
          <p><strong>Serial Number:</strong> {certificateDetails.serialNumber}</p>
          <p><strong>Subject:</strong> {certificateDetails.subject}</p>
          <p><strong>Expires:</strong> {certificateDetails.expires}</p>
        </div>

        {/* Security Server Information Section */}
        <div className="border p-4 flex flex-col gap-2">
          <h3 className="text-md font-medium">Security Server Information</h3>
          <p><strong>Owner Name:</strong> {serverOwnerName}</p>
          <p><strong>Owner Class:</strong> {serverOwnerClass}</p>
          <p><strong>Owner Code:</strong> {serverOwnerCode}</p>
          <p><strong>Server Code:</strong> {serverCode}</p>
        </div>

        {/* Alert message */}
        <div className="p-4 border">
          <p>Are you sure you want to delete certificate {certificateSubject}?</p>
        </div>

        {/* Action buttons */}
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="p-2 border">
            Cancel
          </button>
          <button onClick={onDelete} className="p-2 border">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateCertificateDeletionRequestDialog;