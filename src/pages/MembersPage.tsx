"use client";

import React, { useState } from 'react';
import { Search, Plus, Trash2, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import AddMemberDialog from '@/components/AddMemberDialog';
import DeleteMemberDialog from '@/components/DeleteMemberDialog';

// Mock data for UXP members
interface Member {
  id: string;
  name: string;
  memberClass: 'COM' | 'GOV' | 'NGO' | 'NEE';
  code: string;
}

const initialMembers: Member[] = [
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

const MembersPage = () => {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddMemberDialogOpen, setIsAddMemberDialogOpen] = useState(false);
  const [isDeleteMemberDialogOpen, setIsDeleteMemberDialogOpen] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState<Member | null>(null);

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddMember = (newMember: Omit<Member, 'id'>) => {
    const id = (members.length + 1).toString(); // Simple ID generation for mock
    setMembers([...members, { id, ...newMember }]);
    setIsAddMemberDialogOpen(false);
  };

  const handleDeleteMember = () => {
    if (memberToDelete) {
      setMembers(members.filter(m => m.id !== memberToDelete.id));
      setMemberToDelete(null);
      setIsDeleteMemberDialogOpen(false);
    }
  };

  return (
    <div className="flex flex-col p-4 gap-4">
      {/* Screen name and purpose */}
      <h1 className="text-xl font-bold">UXP Members</h1>
      <p className="text-sm">View and manage UXP members.</p>

      {/* Search Box */}
      <div className="flex items-center gap-2 border p-2">
        <Search size={16} />
        <input
          type="text"
          placeholder="Search member"
          className="flex-grow p-1"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="border">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">Name</th>
              <th className="p-2">Class</th>
              <th className="p-2">Code</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMembers.map((member) => (
              <tr key={member.id} className="border-b last:border-b-0">
                <td className="p-2">{member.name} ({member.memberClass})</td>
                <td className="p-2">{member.memberClass}</td>
                <td className="p-2">{member.code}</td>
                <td className="p-2 flex gap-2">
                  <Link to={`/members/${member.id}`} className="p-1 border">
                    <Eye size={16} />
                  </Link>
                  <button
                    onClick={() => {
                      setMemberToDelete(member);
                      setIsDeleteMemberDialogOpen(true);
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
      <div className="flex justify-end">
        <button
          onClick={() => setIsAddMemberDialogOpen(true)}
          className="p-2 border"
        >
          <Plus size={16} className="inline-block mr-1" /> Add UXP Member
        </button>
      </div>

      {/* Dialogs */}
      {isAddMemberDialogOpen && (
        <AddMemberDialog
          onClose={() => setIsAddMemberDialogOpen(false)}
          onAdd={handleAddMember}
        />
      )}
      {isDeleteMemberDialogOpen && memberToDelete && (
        <DeleteMemberDialog
          memberName={memberToDelete.name}
          onClose={() => {
            setIsDeleteMemberDialogOpen(false);
            setMemberToDelete(null);
          }}
          onDelete={handleDeleteMember}
        />
      )}
    </div>
  );
};

export default MembersPage;