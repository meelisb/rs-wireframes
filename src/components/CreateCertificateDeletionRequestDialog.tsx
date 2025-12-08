"use client";

import React from 'react';

interface CreateCertificateDeletionRequestDialogProps {
  certificateSubject: string;
  onClose: () => void;
  onDelete: () => void;
}

const CreateCertificateDeletionRequestDialog: React.FC<CreateCertificateDeletionRequestDialogProps> = ({ certificateSubject, onClose, onDelete }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white p-6 border flex flex-col gap-4 w-full max-w-md">
        {/* Screen name and purpose */}
        <h2 className="text-lg font-bold">Create Certificate Deletion Request</h2>
        <p className="text-sm">Confirm deletion of a certificate.</p>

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