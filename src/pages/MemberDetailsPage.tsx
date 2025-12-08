"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import AddSubsystemDialog from '@/components/AddSubsystemDialog';
import DeleteSubsystemDialog from '@/components/DeleteSubsystemDialog';

// Mock data for subsystems
interface Subsystem {
  id: string;
  code: string;
  securityServerCode: string;
}

// Mock data for members (simplified for this page's context)
interface Member {
  id: string;
  name: string;
  memberClass: 'COM' | 'GOV' | 'NGO' | 'NEE';
  code: string;
}

const mockMembers: Member[] = [
  { id: '1', name: 'Eesti Energia Aktsiaselts', memberClass: 'COM', code: '10421629' },
  // ... other members
];

const mockSubsystems: Record<string, Subsystem[]> = {
  '1': [
    { id: 's1', code: 'adit (HTTPS)', securityServerCode: 'eeht-01' },
    { id: 's2', code: 'rigiportaal-citizen (HTTPS)', securityServerCode: 'eeht-01' },
    { id: 's3', code: 'notifications (HTTPS)', securityServerCode: 'eeht-01' },
    { id: 's4', code: 'rukis (HTTPS)', securityServerCode: 'eeht-01' },
    { id: 's5', code: 'artiklivaramu (HTTPS)', securityServerCode: 'eeht-01' },
    { id: 's6', code: 'sun-article-api (HTTPS)', securityServerCode: 'eeht-01' },
    { id: 's7', code: 'sun-life-events (HTTPS)', securityServerCode: 'eeht-01' },
    { id: 's8', code: 'atv (HTTPS)', securityServerCode: 'eeht-01' },
    { id: 's9', code: 'sun-bus-financing (HTTPS)', securityServerCode: 'eeht-01' },
    { id: '10', code: 'sun-bus-obligations (HTTPS)', securityServerCode: 'eeht-01' },
    { id: '11', code: 'postkast (HTTPS)', securityServerCode: 'eeht-01' },
    { id: '12', code: 'sun-activity-licences (HTTPS)', securityServerCode: 'eeht-01' },
    { id: '13', code: 'sun-employee-operations (HTTPS)', securityServerCode: 'eeht-01' },
    { id: '14', code: 'pro-manage (HTTPS)', securityServerCode: 'eeht-01' },
  ],
  // Add subsystems for other mock members if needed
};

const MemberDetailsPage = () => {
  const { memberId } = useParams<{ memberId: string }>();
  const navigate = useNavigate();
  const [member, setMember] = useState<Member | null>(null);
  const [subsystems, setSubsystems] = useState<Subsystem[]>([]);
  const [isAddSubsystemDialogOpen, setIsAddSubsystemDialogOpen] = useState(false);
  const [isDeleteSubsystemDialogOpen, setIsDeleteSubsystemDialogOpen] = useState(false);
  const [subsystemToDelete, setSubsystemToDelete] = useState<Subsystem | null>(null);

  useEffect(() => {
    if (memberId) {
      const foundMember = mockMembers.find(m => m.id === memberId);
      setMember(foundMember || null);
      setSubsystems(mockSubsystems[memberId] || []);
    }
  }, [memberId]);

  const handleAddSubsystem = (newSubsystemCode: string) => {
    if (memberId) {
      const id = `s${subsystems.length + 1}`; // Simple ID generation
      const newSubsystem: Subsystem = {
        id,
        code: `${newSubsystemCode} (HTTPS)`, // Assuming HTTPS for simplicity
        securityServerCode: 'eeht-01', // Default for mock
      };
      setSubsystems([...subsystems, newSubsystem]);
      setIsAddSubsystemDialogOpen(false);
    }
  };

  const handleDeleteSubsystem = () => {
    if (subsystemToDelete) {
      setSubsystems(subsystems.filter(s => s.id !== subsystemToDelete.id));
      setSubsystemToDelete(null);
      setIsDeleteSubsystemDialogOpen(false);
    }
  };

  if (!member) {
    return <div className="p-4">Member not found.</div>;
  }

  return (
    <div className="flex flex-col p-4 gap-4">
      {/* Screen name and purpose */}
      <h1 className="text-xl font-bold">Member Details - {member.name}</h1>
      <p className="text-sm">View and manage subsystems for {member.name}.</p>

      {/* Table */}
      <div className="border">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">Code</th>
              <th className="p-2">Security Server Code</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {subsystems.map((subsystem) => (
              <tr key={subsystem.id} className="border-b last:border-b-0">
                <td className="p-2">{subsystem.code}</td>
                <td className="p-2">{subsystem.securityServerCode}</td>
                <td className="p-2">
                  <button
                    onClick={() => {
                      setSubsystemToDelete(subsystem);
                      setIsDeleteSubsystemDialogOpen(true);
                    }}
                    className="p-1 border"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Main actions */}
      <div className="flex justify-end gap-2">
        <button onClick={() => navigate('/members')} className="p-2 border">
          Cancel
        </button>
        <button
          onClick={() => setIsAddSubsystemDialogOpen(true)}
          className="p-2 border"
        >
          <Plus size={16} className="inline-block mr-1" /> Add Subsystem
        </button>
      </div>

      {/* Dialogs */}
      {isAddSubsystemDialogOpen && (
        <AddSubsystemDialog
          memberName={member.name}
          memberClass={member.memberClass}
          onClose={() => setIsAddSubsystemDialogOpen(false)}
          onAdd={handleAddSubsystem}
        />
      )}
      {isDeleteSubsystemDialogOpen && subsystemToDelete && (
        <DeleteSubsystemDialog
          memberName={member.name}
          memberClass={member.memberClass}
          subsystemCode={subsystemToDelete.code}
          onClose={() => {
            setIsDeleteSubsystemDialogOpen(false);
            setSubsystemToDelete(null);
          }}
          onDelete={handleDeleteSubsystem}
        />
      )}
    </div>
  );
};

export default MemberDetailsPage;