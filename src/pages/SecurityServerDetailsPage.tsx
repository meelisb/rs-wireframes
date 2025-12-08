"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Trash2, ArrowLeft } from 'lucide-react'; // Import ArrowLeft
import DeleteSecurityServerDialog from '@/components/DeleteSecurityServerDialog';
import CreateClientDeletionRequestDialog from '@/components/CreateClientDeletionRequestDialog';
import CreateCertificateDeletionRequestDialog from '@/components/CreateCertificateDeletionRequestDialog';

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
  'ANDEVIS-TURVA-LIVE': {
    ownerName: 'aktsiaselts Andevis', ownerClass: 'COM', ownerCode: '10102368', serverCode: 'ANDEVIS-TURVA-LIVE',
    registrationDate: '2023-01-01', address: '192.168.0.1', listeningPort: 4400, clients: [], authenticationCertificates: []
  },
  'azure-xroad': {
    ownerName: 'Registrite ja Infosüsteemide Keskus', ownerClass: 'GOV', ownerCode: '70000310', serverCode: 'azure-xroad',
    registrationDate: '2023-02-01', address: '192.168.0.2', listeningPort: 4400, clients: [], authenticationCertificates: []
  },
  'eeht-01': {
    ownerName: 'Riigi Infosüsteemi Amet',
    ownerClass: 'GOV',
    ownerCode: '70006317',
    serverCode: 'eeht-01',
    registrationDate: '2023-05-20',
    address: '10.0.0.5',
    listeningPort: 4400,
    clients: [
      { name: 'Eesti Energia Aktsiaselts', class: 'COM', code: '10421629', subsystemCode: 'energia' },
    ],
    authenticationCertificates: [
      {
        ca: 'Riigi Infosüsteemi Amet',
        serialNumber: '9876543210',
        subject: 'CN=RIA, O=RIA',
        expires: '2025-11-01T10:00:00.000+0200',
      },
    ],
  },
  'eeht-02': {
    ownerName: 'Riigi Infosüsteemi Amet', ownerClass: 'GOV', ownerCode: '70006317', serverCode: 'eeht-02',
    registrationDate: '2023-06-01', address: '10.0.0.6', listeningPort: 4400, clients: [], authenticationCertificates: []
  },
  'eeht-03': {
    ownerName: 'Riigi Infosüsteemi Amet', ownerClass: 'GOV', ownerCode: '70006317', serverCode: 'eeht-03',
    registrationDate: '2023-07-01', address: '10.0.0.7', listeningPort: 4400, clients: [], authenticationCertificates: []
  },
  'eeoutss': {
    ownerName: 'Riigi Infosüsteemi Amet', ownerClass: 'GOV', ownerCode: '70006317', serverCode: 'eeoutss',
    registrationDate: '2023-08-01', address: '10.0.0.8', listeningPort: 4400, clients: [], authenticationCertificates: []
  },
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
  'Innovaatik-elive': {
    ownerName: 'Innovaatik OÜ', ownerClass: 'COM', ownerCode: '11439963', serverCode: 'Innovaatik-elive',
    registrationDate: '2023-09-01', address: '192.168.0.9', listeningPort: 4400, clients: [], authenticationCertificates: []
  },
  'julianus-xtree-toodang': {
    ownerName: 'Julianus Inkasso OÜ', ownerClass: 'COM', ownerCode: '10686553', serverCode: 'julianus-xtree-toodang',
    registrationDate: '2023-10-01', address: '192.168.0.10', listeningPort: 4400, clients: [], authenticationCertificates: []
  },
  'livesecserver': {
    ownerName: 'AS SEB Pank', ownerClass: 'COM', ownerCode: '10004252', serverCode: 'livesecserver',
    registrationDate: '2023-11-01', address: '192.168.0.11', listeningPort: 4400, clients: [], authenticationCertificates: []
  },
  'mkm-live': {
    ownerName: 'Majandus- ja Kommunikatsiooniministeerium', ownerClass: 'GOV', ownerCode: '70003158', serverCode: 'mkm-live',
    registrationDate: '2023-12-01', address: '192.168.0.12', listeningPort: 4400, clients: [], authenticationCertificates: []
  },
  'MNT_live1': {
    ownerName: 'Transpordiamet', ownerClass: 'GOV', ownerCode: '70001490', serverCode: 'MNT_live1',
    registrationDate: '2024-01-01', address: '192.168.0.13', listeningPort: 4400, clients: [], authenticationCertificates: []
  },
  'MNTLIVEXTEE': {
    ownerName: 'Transpordiamet', ownerClass: 'GOV', ownerCode: '70001490', serverCode: 'MNTLIVEXTEE',
    registrationDate: '2024-02-01', address: '192.168.0.14', listeningPort: 4400, clients: [], authenticationCertificates: []
  },
  'monitoring': {
    ownerName: 'Riigi Infosüsteemi Amet', ownerClass: 'GOV', ownerCode: '70006317', serverCode: 'monitoring',
    registrationDate: '2024-03-01', address: '192.168.0.15', listeningPort: 4400, clients: [], authenticationCertificates: []
  },
  'pak002.tlp.raad.tartu.ee': {
    ownerName: 'OÜ Tartu Kesklinna Perearstikeskus', ownerClass: 'COM', ownerCode: '10534369', serverCode: 'pak002.tlp.raad.tartu.ee',
    registrationDate: '2024-04-01', address: '192.168.0.16', listeningPort: 4400, clients: [], authenticationCertificates: []
  },
  'som_prod': {
    ownerName: 'Sotsiaalministeerium', ownerClass: 'GOV', ownerCode: '70001952', serverCode: 'som_prod',
    registrationDate: '2024-05-01', address: '192.168.0.17', listeningPort: 4400, clients: [], authenticationCertificates: []
  },
};

const SecurityServerDetailsPage = () => {
  const { serverCode } = useParams<{ serverCode: string }>();
  const navigate = useNavigate();
  const [serverDetails, setServerDetails] = useState<SecurityServerDetail | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isClientDeletionDialogOpen, setIsClientDeletionDialogOpen] = useState(false);
  const [clientToDelete, setClientToDelete] = useState<SecurityServerDetail['clients'][0] | null>(null);
  const [isCertificateDeletionDialogOpen, setIsCertificateDeletionDialogOpen] = useState(false);
  const [certificateToDelete, setCertificateToDelete] = useState<SecurityServerDetail['authenticationCertificates'][0] | null>(null);


  useEffect(() => {
    if (serverCode) {
      // Ensure serverDetails is always an object, even if empty, to avoid 'not found' message
      const foundServer = mockSecurityServerDetails[serverCode] || {
        ownerName: '---', ownerClass: '---', ownerCode: '---', serverCode: serverCode,
        registrationDate: '---', address: '---', listeningPort: 0, clients: [], authenticationCertificates: []
      };
      setServerDetails(foundServer);
    } else {
      setServerDetails({
        ownerName: '---', ownerClass: '---', ownerCode: '---', serverCode: '---',
        registrationDate: '---', address: '---', listeningPort: 0, clients: [], authenticationCertificates: []
      });
    }
  }, [serverCode]);

  const handleDeleteServer = () => {
    console.log(`Deleting server: ${serverDetails?.serverCode}`);
    setIsDeleteDialogOpen(false);
    navigate('/security-servers');
  };

  const handleCreateClientDeletionRequest = () => {
    console.log(`Creating client deletion request for ${clientToDelete?.name} from ${serverDetails?.serverCode}`);
    setIsClientDeletionDialogOpen(false);
    setClientToDelete(null);
    // In a real app, this would trigger an API call and potentially navigate to management requests
  };

  const handleCreateCertificateDeletionRequest = () => {
    console.log(`Creating certificate deletion request for ${certificateToDelete?.subject} from ${serverDetails?.serverCode}`);
    setIsCertificateDeletionDialogOpen(false);
    setCertificateToDelete(null);
    // In a real app, this would trigger an API call and potentially navigate to management requests
  };

  const currentServerCode = serverDetails?.serverCode || '---';
  const ownerName = serverDetails?.ownerName || '---';
  const ownerClass = serverDetails?.ownerClass || '---';
  const ownerCode = serverDetails?.ownerCode || '---';

  return (
    <div className="flex flex-col p-4 gap-4">
      {/* Screen name and purpose */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate('/security-servers')} className="p-1">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-bold">Security Server Details - {currentServerCode}</h1>
        </div>
        {serverDetails && serverDetails.serverCode !== '---' && (
          <button onClick={() => setIsDeleteDialogOpen(true)} className="p-2 border flex items-center gap-1">
            <Trash2 size={16} /> Delete Server
          </button>
        )}
      </div>

      {/* Security Server Details Section */}
      <div className="border p-4 flex flex-col gap-2">
        <h2 className="text-lg font-medium">Security Server Details</h2>
        <p><strong>Owner Name:</strong> {ownerName}</p>
        <p><strong>Owner Class:</strong> {ownerClass}</p>
        <p><strong>Owner Code:</strong> {ownerCode}</p>
        <p><strong>Server Code:</strong> {currentServerCode}</p>
        <p><strong>Registration Date:</strong> {serverDetails?.registrationDate || '---'}</p>
        <p><strong>Address:</strong> {serverDetails?.address || '---'}</p>
        <p><strong>Listening Port:</strong> {serverDetails?.listeningPort || '---'}</p>
      </div>

      {/* Clients Section */}
      <div className="border p-4 flex flex-col gap-2">
        <h2 className="text-lg font-medium">Security Server Clients</h2> {/* Updated title */}
        {serverDetails?.clients && serverDetails.clients.length > 0 ? (
          <div className="border">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-2">Name</th>
                  <th className="p-2">Class</th>
                  <th className="p-2">Code</th>
                  <th className="p-2">Subsystem Code</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {serverDetails.clients.map((client, index) => (
                  <tr key={index} className="border-b last:border-b-0">
                    <td className="p-2">{client.name}</td>
                    <td className="p-2">{client.class}</td>
                    <td className="p-2">{client.code}</td>
                    <td className="p-2">{client.subsystemCode}</td>
                    <td className="p-2">
                      <button
                        onClick={() => {
                          setClientToDelete(client);
                          setIsClientDeletionDialogOpen(true);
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
          <p className="text-sm text-gray-500">No clients available.</p>
        )}
      </div>

      {/* Authentication Certificates Section */}
      <div className="border p-4 flex flex-col gap-2">
        <h2 className="text-lg font-medium">Authentication Certificates</h2>
        {serverDetails?.authenticationCertificates && serverDetails.authenticationCertificates.length > 0 ? (
          <div className="border">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-2">CA</th>
                  <th className="p-2">Serial Number</th>
                  <th className="p-2">Subject</th>
                  <th className="p-2">Expires</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {serverDetails.authenticationCertificates.map((cert, index) => (
                  <tr key={index} className="border-b last:border-b-0">
                    <td className="p-2">{cert.ca}</td>
                    <td className="p-2">{cert.serialNumber}</td>
                    <td className="p-2">{cert.subject}</td>
                    <td className="p-2">{cert.expires}</td>
                    <td className="p-2">
                      <button
                        onClick={() => {
                          setCertificateToDelete(cert);
                          setIsCertificateDeletionDialogOpen(true);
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
          <p className="text-sm text-gray-500">No authentication certificates available.</p>
        )}
      </div>

      {/* Dialogs */}
      {isDeleteDialogOpen && serverDetails && serverDetails.serverCode !== '---' && (
        <DeleteSecurityServerDialog
          serverCode={serverDetails.serverCode}
          onClose={() => setIsDeleteDialogOpen(false)}
          onDelete={handleDeleteServer}
        />
      )}
      {isClientDeletionDialogOpen && clientToDelete && serverDetails && serverDetails.serverCode !== '---' && (
        <CreateClientDeletionRequestDialog
          clientName={clientToDelete.name}
          securityServerCode={serverDetails.serverCode}
          clientDetails={clientToDelete}
          serverOwnerName={ownerName}
          serverOwnerClass={ownerClass}
          serverOwnerCode={ownerCode}
          onClose={() => setIsClientDeletionDialogOpen(false)}
          onDelete={handleCreateClientDeletionRequest}
        />
      )}
      {isCertificateDeletionDialogOpen && certificateToDelete && serverDetails && serverDetails.serverCode !== '---' && (
        <CreateCertificateDeletionRequestDialog
          certificateSubject={certificateToDelete.subject}
          certificateDetails={certificateToDelete}
          serverOwnerName={ownerName}
          serverOwnerClass={ownerClass}
          serverOwnerCode={ownerCode}
          serverCode={serverDetails.serverCode}
          onClose={() => setIsCertificateDeletionDialogOpen(false)}
          onDelete={handleCreateCertificateDeletionRequest}
        />
      )}
    </div>
  );
};

export default SecurityServerDetailsPage;