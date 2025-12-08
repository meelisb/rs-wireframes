"use client";

import React, { useState } from 'react';
// Removed Info import as it's no longer needed

interface AddSubsystemDialogProps {
  memberName: string;
  memberClass: string;
  onClose: () => void;
  onAdd: (subsystemCode: string) => void;
}

const AddSubsystemDialog: React.FC<AddSubsystemDialogProps> = ({ memberName, memberClass, onClose, onAdd }) => {
  const [subsystemCode, setSubsystemCode] = useState('');

  const handleSubmit = () => {
    if (subsystemCode) {
      onAdd(subsystemCode);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white p-6 border flex flex-col gap-4 w-full max-w-md">
        {/* Screen name and purpose */}
        <h2 className="text-lg font-bold">Add Subsystem to {memberName} ({memberClass})</h2>
        <p className="text-sm">Enter the code for the new subsystem.</p>

        {/* Input field */}
        <div className="flex flex-col gap-2">
          <label className="font-medium">Subsystem Code</label>
          <input
            type="text"
            className="p-2 border"
            value={subsystemCode}
            onChange={(e) => setSubsystemCode(e.target.value)}
          />
          {/* Removed allowed charset info */}
        </div>

        {/* Action buttons */}
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="p-2 border">
            Cancel
          </button>
          <button onClick={handleSubmit} className="p-2 border">
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddSubsystemDialog;