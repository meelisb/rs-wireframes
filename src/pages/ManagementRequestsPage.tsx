"use client";

import React, { useState } from 'react';
import { Search, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

// Mock data for Management Requests
interface ManagementRequest {
  id: string;
  type: string;
  date: string;
  source: string;
  ownerName: string;
  ownerClass: 'COM' | 'GOV' | 'NGO' | 'NEE';
  ownerCode: string;
  serverCode: string;
  status: string;
}

const initialManagementRequests: ManagementRequest[] = [
  { id: '21', type: 'Client registration', date: '2025-12-03 11:15:03', source: 'REGISTRY', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'DECLINED' },
  { id: '20', type: 'Client registration', date: '2025-12-03 11:14:30', source: 'REGISTRY', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'DECLINED' },
  { id: '19', type: 'Client registration', date: '2025-12-03 11:08:21', source: 'SECURITY_SERVER', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'DECLINED' },
  { id: '18', type: 'Client registration', date: '2025-12-03 11:08:21', source: 'SECURITY_SERVER', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'DECLINED' },
  { id: '17', type: 'Client deletion', date: '2025-10-24 08:10:40', source: 'REGISTRY', ownerName: 'Sotsiaalministeerium', ownerClass: 'GOV', ownerCode: '70001952', serverCode: 'som_prod', status: 'REVOKED' },
  { id: '16', type: 'Client registration', date: '2025-10-24 08:09:13', source: 'REGISTRY', ownerName: 'Sotsiaalministeerium', ownerClass: 'GOV', ownerCode: '70001952', serverCode: 'som_prod', status: 'REVOKED' },
  { id: '15', type: 'Client registration', date: '2025-10-13 07:39:47', source: 'SECURITY_SERVER', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'REVOKED' },
  { id: '14', type: 'Authentication certificate registration', date: '2025-10-10 08:47:15', source: 'REGISTRY', ownerName: 'Acme Inc', ownerClass: 'COM', ownerCode: '16260529', serverCode: 'REBEKA-SS', status: 'SUBMITTED FOR APPROVAL' },
  { id: '13', type: 'Authentication certificate registration', date: '2025-10-10 08:32:40', source: 'SECURITY_SERVER', ownerName: 'Acme Inc', ownerClass: 'COM', ownerCode: '16260529', serverCode: 'REBEKA-SS', status: 'SUBMITTED FOR APPROVAL' },
  { id: '12', type: 'Client registration', date: '2025-10-06 12:43:59', source: 'REGISTRY', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'REVOKED' },
  { id: '11', type: 'Client registration', date: '2025-10-06 12:38:17', source: 'REGISTRY', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'SUBMITTED FOR APPROVAL' },
  { id: '10', type: 'Client registration', date: '2025-10-06 12:38:17', source: 'SECURITY_SERVER', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'SUBMITTED FOR APPROVAL' },
  { id: '9', type: 'Client registration', date: '2025-09-29 14:39:32', source: 'REGISTRY', ownerName: 'Eesti Energia Aktsiaselts', ownerClass: 'GOV', ownerCode: '10421629', serverCode: 'EEXTTEE', status: 'WAITING' },
  { id: '8', type: 'Client registration', date: '2025-09-29 14:23:28', source: 'REGISTRY', ownerName: 'Eesti Energia Aktsiaselts', ownerClass: 'GOV', ownerCode: '10421629', serverCode: 'EEXTTEE', status: 'WAITING' },
  { id: '7', type: 'Client registration', date: '2025-09-15 09:23:29', source: 'REGISTRY', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'APPROVED' },
  { id: '6', type: 'Client registration', date: '2025-09-15 09:23:22', source: 'SECURITY_SERVER', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'APPROVED' },
  { id: '5', type: 'Client registration', date: '2025-09-15 09:20:00', source: 'REGISTRY', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'APPROVED' },
  { id: '4', type: 'Client registration', date: '2025-09-15 09:19:48', source: 'SECURITY_SERVER', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'APPROVED' },
  { id: '3', type: 'Client registration', date: '2025-09-15 09:12:17', source: 'REGISTRY', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'APPROVED' },
  { id: '2', type: 'Authentication certificate registration', date: '2025-09-15 09:10:16', source: 'REGISTRY', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'APPROVED' },
  { id: '1', type: 'Authentication certificate registration', date: '2025-09-15 09:10:09', source: 'SECURITY_SERVER', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'APPROVED' },
];

const ManagementRequestsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRequests = initialManagementRequests.filter(request =>
    request.id.includes(searchTerm) ||
    request.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.serverCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col p-4 gap-4">
      {/* Screen name and purpose */}
      <h1 className="text-xl font-bold">Management Requests</h1>
      <p className="text-sm">View a list of all management requests.</p>

      {/* Search Box */}
      <div className="flex items-center gap-2 border p-2">
        <Search size={16} />
        <input
          type="text"
          placeholder="Search request"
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
              <th className="p-2">ID</th>
              <th className="p-2">Type</th>
              <th className="p-2">Date</th>
              <th className="p-2">Source</th>
              <th className="p-2">Server Owner</th> {/* Updated header */}
              <th className="p-2">Server Code</th>
              <th className="p-2">Status</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRequests.map((request) => (
              <tr key={request.id} className="border-b last:border-b-0">
                <td className="p-2">{request.id}</td>
                <td className="p-2">{request.type}</td>
                <td className="p-2">{request.date}</td>
                <td className="p-2">{request.source}</td>
                <td className="p-2">{request.ownerName}</td> {/* Removed (request.ownerClass) */}
                <td className="p-2">{request.serverCode}</td>
                <td className="p-2">{request.status}</td>
                <td className="p-2">
                  <Link to={`/management-requests/${request.id}`} className="p-1 border">
                    <Eye size={16} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Main actions - "View Details" is handled by the link in the table */}
      <div className="flex justify-end">
        {/* No primary button here as per wireframe, details are via table row action */}
      </div>
    </div>
  );
};

export default ManagementRequestsPage;