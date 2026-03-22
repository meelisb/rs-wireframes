"use client";

import React from 'react';

interface DeleteMemberDialogProps {
  memberName: string;
  onClose: () => void;
  onDelete: () => void;
}

const DeleteMemberDialog: React.FC<DeleteMemberDialogProps> = ({ memberName, onClose, onDelete }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white p-6 border flex flex-col gap-4 w-full max-w-md">
        {/* Screen name and purpose */}
        <h2 className="text-lg font-bold">Delete X-Road Member</h2>
        <p className="text-sm">Confirm deletion of a X-Road member.</p>

        {/* Alert message */}
        <div className="p-4 border">
          <p>Are you sure you want to delete {memberName}?</p>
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

export default DeleteMemberDialog;