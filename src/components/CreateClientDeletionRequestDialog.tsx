"use client";

import React from 'react';

interface ClientDetails {
  name: string;
  class: 'COM' | 'GOV' | 'NGO' | 'NEE';
  code: string;
  subsystemCode: string;
}

interface CreateClientDeletionRequestDialogProps {
  clientName: string;
  securityServerCode: string;
  clientDetails: ClientDetails;
  serverOwnerName: string;
  serverOwnerClass: string;
  serverOwnerCode: string;
  onClose: () => void;
  onDelete: () => void;
}

const CreateClientDeletionRequestDialog: React.FC<CreateClientDeletionRequestDialogProps> = ({
  clientName,
  securityServerCode,
  clientDetails,
  serverOwnerName,
  serverOwnerClass,
  serverOwnerCode,
  onClose,
  onDelete
}) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white p-6 border flex flex-col gap-4 w-full max-w-md">
        {/* Screen name and purpose */}
        <h2 className="text-lg font-bold">Create Security Server Client Deletion Request</h2>
        <p className="text-sm">Confirm deletion of a security server client.</p>

        {/* Client Information Section */}
        <div className="border p-4 flex flex-col gap-2">
          <h3 className="text-md font-medium">Client Information</h3>
          <p><strong>Name:</strong> {clientDetails.name}</p>
          <p><strong>Class:</strong> {clientDetails.class}</p>
          <p><strong>Code:</strong> {clientDetails.code}</p>
          <p><strong>Subsystem Code:</strong> {clientDetails.subsystemCode}</p>
        </div>

        {/* Security Server Information Section */}
        <div className="border p-4 flex flex-col gap-2">
          <h3 className="text-md font-medium">Security Server Information</h3>
          <p><strong>Owner Name:</strong> {serverOwnerName}</p>
          <p><strong>Owner Class:</strong> {serverOwnerClass}</p>
          <p><strong>Owner Code:</strong> {serverOwnerCode}</p>
          <p><strong>Server Code:</strong> {securityServerCode}</p>
        </div>

        {/* Alert message */}
        <div className="p-4 border">
          <p>Are you sure you want to delete client {clientName} from security server {securityServerCode}?</p>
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

export default CreateClientDeletionRequestDialog;