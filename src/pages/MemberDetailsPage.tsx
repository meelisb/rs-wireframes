"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Plus, Trash2, ArrowLeft } from 'lucide-react'; // Import ArrowLeft
import AddSubsystemDialog from '@/components/AddSubsystemDialog';
import DeleteSubsystemDialog from '@/components/DeleteSubsystemDialog';
import DeleteMemberDialog from '@/components/DeleteMemberDialog';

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
  { id: '2', name: 'Eesti Kohtueksperitiisi Instituut', memberClass: 'GOV', code: '70003572' },
  { id: '3', name: 'Eesti Laulu- ja Tantsupeo Sihtasutus', memberClass: 'NGO', code: '90005188' },
  { id: '4', name: 'Eesti Muusika- ja Teatriakadeemia', memberClass: 'GOV', code: '74000547' },
  { id: '5', name: 'eKool OÜ', memberClass: 'COM', code: '11160451' },
  { id: '6', name: 'Electronic Finance OÜ', memberClass: 'COM', code: '11275622' },
  { id: '7', name: 'Elektrilevi OÜ', memberClass: 'COM', code: '11050857' },
  { id: '8', name: 'ELETAL SERVICE OSAÜHING', memberClass: 'COM', code: '10557614' },
  { id: '9', name: 'EMG Ensto Services Estonia OÜ', memberClass: 'COM', code: '11051696' },
  { id: '10', name: 'Enefit AS', memberClass: 'COM', code: '16130213' },
  { id: '11', name: 'Enefit Green AS', memberClass: 'COM', code: '11184032' },
  { id: '12', name: 'Enefit Industry AS', memberClass: 'COM', code: '10579981' },
  { id: '13', name: 'Enefit Solutions AS', memberClass: 'COM', code: '10633284' },
  { id: '14', name: 'Ensto Ensek AS', memberClass: 'COM', code: '10259242' },
  { id: '15', name: 'Entytech OÜ', memberClass: 'COM', code: '16080939' },
  { id: '16', name: 'ESTOLIO LIMITED', memberClass: 'NEE', code: 'NTRCY-HE410375' },
  { id: '17', name: 'EURORA SOLUTIONS OÜ', memberClass: 'COM', code: '14614148' },
  { id: '18', name: 'Fitek AS', memberClass: 'COM', code: '10179336' },
  { id: '19', name: 'GoSwift OÜ', memberClass: 'COM', code: '10673059' },
  { id: '20', name: 'GPV Estonia AS', memberClass: 'COM', code: '11045112' },
  { id: '21', name: 'Haabersti Linnaosa Valitsus', memberClass: 'GOV', code: '75014244' },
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
  const [isDeleteMemberDialogOpen, setIsDeleteMemberDialogOpen] = useState(false);

  useEffect(() => {
    if (memberId) {
      const foundMember = mockMembers.find(m => m.id === memberId);
      setMember(foundMember || null);
      setSubsystems(mockSubsystems[memberId] || []);
    } else {
      setMember(null);
      setSubsystems([]);
    }
  }, [memberId]);

  const handleAddSubsystem = (newSubsystemCode: string) => {
    if (memberId) {
      const id = `s${subsystems.length + 1}`;
      const newSubsystem: Subsystem = {
        id,
        code: `${newSubsystemCode} (HTTPS)`,
        securityServerCode: 'eeht-01',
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

  const handleDeleteMember = () => {
    if (member) {
      console.log(`Deleting member: ${member.name}`);
      setIsDeleteMemberDialogOpen(false);
      navigate('/members');
    }
  };

  const memberName = member?.name || '---';
  const memberClass = member?.memberClass || '---';
  const memberCode = member?.code || '---';

  return (
    <div className="flex flex-col p-4 gap-4">
      {/* Screen name and purpose */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate('/members')} className="p-1">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-bold">Member Details - {memberName}</h1>
        </div>
        {member && (
          <button
            onClick={() => setIsDeleteMemberDialogOpen(true)}
            className="p-2 border flex items-center gap-1"
          >
            <Trash2 size={16} /> Delete Member
          </button>
        )}
      </div>

      {/* Member Details Section (always present, potentially empty) */}
      <div className="border p-4 flex flex-col gap-2">
        <h2 className="text-lg font-medium">Member Information</h2>
        <p><strong>Name:</strong> {memberName}</p>
        <p><strong>Class:</strong> {memberClass}</p>
        <p><strong>Code:</strong> {memberCode}</p>
      </div>

      {/* Subsystems Section */}
      <div className="border p-4 flex flex-col gap-2">
        <h2 className="text-lg font-medium">Subsystems</h2>
        {subsystems.length > 0 ? (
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
        ) : (
          <p className="text-sm text-gray-500">No subsystems available.</p>
        )}
      </div>

      {/* Main actions */}
      <div className="flex justify-end gap-2">
        <button
          onClick={() => setIsAddSubsystemDialogOpen(true)}
          className="p-2 border flex items-center gap-1"
        >
          <Plus size={16} /> Add Subsystem
        </button>
      </div>

      {/* Dialogs */}
      {isAddSubsystemDialogOpen && (
        <AddSubsystemDialog
          memberName={memberName}
          memberClass={memberClass}
          onClose={() => setIsAddSubsystemDialogOpen(false)}
          onAdd={handleAddSubsystem}
        />
      )}
      {isDeleteSubsystemDialogOpen && subsystemToDelete && (
        <DeleteSubsystemDialog
          memberName={memberName}
          memberClass={memberClass}
          subsystemCode={subsystemToDelete.code}
          onClose={() => {
            setIsDeleteSubsystemDialogOpen(false);
            setSubsystemToDelete(null);
          }}
          onDelete={handleDeleteSubsystem}
        />
      )}
      {isDeleteMemberDialogOpen && member && (
        <DeleteMemberDialog
          memberName={member.name}
          onClose={() => setIsDeleteMemberDialogOpen(false)}
          onDelete={handleDeleteMember}
        />
      )}
    </div>
  );
};

export default MemberDetailsPage;