"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DeleteSecurityServerDialog from '@/components/DeleteSecurityServerDialog';

// Mock data for Security Server Details
interface SecurityServerDetail {
  ownerName: string;
  ownerClass: 'COM' | 'GOV' | 'NGO' | 'NEE';
  ownerCode: string;
  serverCode: string;
  registrationDate: string;
  address: string;
  listeningPort: number;
  clients: {
    name: string;
    class: 'COM' | 'GOV' | 'NGO' | 'NEE';
    code: string;
    subsystemCode: string;
  }[];
  authenticationCertificates: {
    ca: string;
    serialNumber: string;
    subject: string;
    expires: string;
  }[];
}

const mockSecurityServerDetails: Record<string, SecurityServerDetail> = {
  'EEXTTEE': {
    ownerName: 'Eesti Energia Aktsiaselts',
    ownerClass: 'COM',
    ownerCode: '10421629',
    serverCode: 'EEXTTEE',
    registrationDate: '2024-01-15',
    address: '192.168.1.100',
    listeningPort: 4400,
    clients: [
      { name: 'Riigi Infosüsteemi Amet', class: 'GOV', code: '70006317', subsystemCode: 'adit' },
      { name: 'Riigi Infosüsteemi Amet', class: 'GOV', code: '70006317', subsystemCode: 'rigiportaal-citizen' },
      { name: 'Riigi Infosüsteemi Amet', class: 'GOV', code: '70006317', subsystemCode: 'notifications' },
      { name: 'Riigi Infosüsteemi Amet', class: 'GOV', code: '70006317', subsystemCode: 'rukis' },
      { name: 'Riigi Infosüsteemi Amet', class: 'GOV', code: '70006317', subsystemCode: 'artiklivaramu' },
      { name: 'Riigi Infosüsteemi Amet', class: 'GOV', code: '70006317', subsystemCode: 'sun-article-api' },
      { name: 'Riigi Infosüsteemi Amet', class: 'GOV', code: '70006317', subsystemCode: 'sun-life-events' },
      { name: 'Riigi Infosüsteemi Amet', class: 'GOV', code: '70006317', subsystemCode: 'atv' },
      { name: 'Riigi Infosüsteemi Amet', class: 'GOV', code: '70006317', subsystemCode: 'sun-bus-financing' },
      { name: 'Riigi Infosüsteemi Amet', class: 'GOV', code: '70006317', subsystemCode: 'sun-bus-obligations' },
      { name: 'Riigi Infosüsteemi Amet', class: 'GOV', code: '70006317', subsystemCode: 'postkast' },
      { name: 'Riigi Infosüsteemi Amet', class: 'GOV', code: '70006317', subsystemCode: 'sun-activity-licences' },
      { name: 'Riigi Infosüsteemi Amet', class: 'GOV', code: '70006317', subsystemCode: 'sun-employee-operations' },
      { name: 'Riigi Infosüsteemi Amet', class: 'GOV', code: '70006317', subsystemCode: 'pro-manage' },
    ],
    authenticationCertificates: [
      {
        ca: 'Eesti Energia Aktsiaselts',
        serialNumber: '1234567890',
        subject: 'CN=Eesti Energia Aktsiaselts, O=Eesti Energia Aktsiaselts',
        expires: '2024-09-04T14:53:12.136+0300',
      },
    ],
  },
  // Add more mock details for other servers if needed
};

const SecurityServerDetailsPage = () => {
  const { serverCode } = useParams<{ serverCode: string }>();
  const navigate = useNavigate();
  const [serverDetails, setServerDetails] = useState<SecurityServerDetail | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  useEffect(() => {
    if (serverCode) {
      setServerDetails(mockSecurityServerDetails[serverCode] || null);
    }
  }, [serverCode]);

  const handleDeleteServer = () => {
    // In a real app, this would call an API to delete the server
    console.log(`Deleting server: ${serverCode}`);
    setIsDeleteDialogOpen(false);
    navigate('/security-servers'); // Navigate back to the list after deletion
  };

  if (!serverDetails) {
    return <div className="p-4">Security Server not found.</div>;
  }

  return (
    <div className="flex flex-col p-4 gap-4">
      {/* Screen name and purpose */}
      <h1 className="text-xl font-bold">Security Server Details - {serverDetails.serverCode}</h1>
      <p className="text-sm">View detailed information about the security server.</p>

      {/* Security Server Details Section */}
      <div className="border p-4 flex flex-col gap-2">
        <h2 className="text-lg font-medium">Security Server Details</h2>
        <p><strong>Owner Name:</strong> {serverDetails.ownerName}</p>
        <p><strong>Owner Class:</strong> {serverDetails.ownerClass}</p>
        <p><strong>Owner Code:</strong> {serverDetails.ownerCode}</p>
        <p><strong>Server Code:</strong> {serverDetails.serverCode}</p>
        <p><strong>Registration Date:</strong> {serverDetails.registrationDate}</p>
        <p><strong>Address:</strong> {serverDetails.address}</p>
        <p><strong>Listening Port:</strong> {serverDetails.listeningPort}</p>
      </div>

      {/* Clients Section */}
      <div className="border p-4 flex flex-col gap-2">
        <h2 className="text-lg font-medium">Clients</h2>
        <div className="border">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-2">Name</th>
                <th className="p-2">Class</th>
                <th className="p-2">Code</th>
                <th className="p-2">Subsystem Code</th>
              </tr>
            </thead>
            <tbody>
              {serverDetails.clients.map((client, index) => (
                <tr key={index} className="border-b last:border-b-0">
                  <td className="p-2">{client.name}</td>
                  <td className="p-2">{client.class}</td>
                  <td className="p-2">{client.code}</td>
                  <td className="p-2">{client.subsystemCode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Authentication Certificates Section */}
      <div className="border p-4 flex flex-col gap-2">
        <h2 className="text-lg font-medium">Authentication Certificates</h2>
        <div className="border">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-2">CA</th>
                <th className="p-2">Serial Number</th>
                <th className="p-2">Subject</th>
                <th className="p-2">Expires</th>
              </tr>
            </thead>
            <tbody>
              {serverDetails.authenticationCertificates.map((cert, index) => (
                <tr key={index} className="border-b last:border-b-0">
                  <td className="p-2">{cert.ca}</td>
                  <td className="p-2">{cert.serialNumber}</td>
                  <td className="p-2">{cert.subject}</td>
                  <td className="p-2">{cert.expires}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Main actions */}
      <div className="flex justify-end gap-2">
        <button onClick={() => setIsDeleteDialogOpen(true)} className="p-2 border">
          Delete Server
        </button>
      </div>

      {/* Dialogs */}
      {isDeleteDialogOpen && (
        <DeleteSecurityServerDialog
          serverCode={serverDetails.serverCode}
          onClose={() => setIsDeleteDialogOpen(false)}
          onDelete={handleDeleteServer}
        />
      )}
    </div>
  );
};

export default SecurityServerDetailsPage;