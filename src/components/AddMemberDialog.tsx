"use client";

import React, { useState } from 'react';

interface AddMemberDialogProps {
  onClose: () => void;
  onAdd: (member: { name: string; memberClass: 'COM' | 'GOV' | 'NGO' | 'NEE'; code: string }) => void;
}

const AddMemberDialog: React.FC<AddMemberDialogProps> = ({ onClose, onAdd }) => {
  const [memberName, setMemberName] = useState('');
  const [memberClass, setMemberClass] = useState<'COM' | 'GOV' | 'NGO' | 'NEE'>('COM');
  const [memberCode, setMemberCode] = useState('');

  const handleSubmit = () => {
    if (memberName && memberCode) {
      onAdd({ name: memberName, memberClass, code: memberCode });
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white p-6 border flex flex-col gap-4 w-full max-w-md">
        {/* Screen name and purpose */}
        <h2 className="text-lg font-bold">Add X-Road Member</h2>
        <p className="text-sm">Enter details for the new X-Road member.</p>

        {/* Input fields */}
        <div className="flex flex-col gap-2">
          <label className="font-medium">Member Name</label>
          <input
            type="text"
            className="p-2 border"
            value={memberName}
            onChange={(e) => setMemberName(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">Member Class</label>
          <select
            className="p-2 border"
            value={memberClass}
            onChange={(e) => setMemberClass(e.target.value as 'COM' | 'GOV' | 'NGO' | 'NEE')}
          >
            <option value="COM">COM</option>
            <option value="GOV">GOV</option>
            <option value="NGO">NGO</option>
            <option value="NEE">NEE</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">Member Code</label>
          <input
            type="text"
            className="p-2 border"
            value={memberCode}
            onChange={(e) => setMemberCode(e.target.value)}
          />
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

export default AddMemberDialog;