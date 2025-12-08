"use client";

import React from 'react';

interface DeclineRegistrationDialogProps {
  requestIds: string;
  onClose: () => void;
  onDecline: () => void;
}

const DeclineRegistrationDialog: React.FC<DeclineRegistrationDialogProps> = ({ requestIds, onClose, onDecline }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white p-6 border flex flex-col gap-4 w-full max-w-md">
        {/* Screen name and purpose */}
        <h2 className="text-lg font-bold">Decline Registration Request</h2>
        <p className="text-sm">Confirm decline of a registration request.</p>

        {/* Alert message */}
        <div className="p-4 border">
          <p>Are you sure you want to decline requests {requestIds}?</p>
        </div>

        {/* Action buttons */}
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="p-2 border">
            Cancel
          </button>
          <button onClick={onDecline} className="p-2 border">
            Decline
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeclineRegistrationDialog;