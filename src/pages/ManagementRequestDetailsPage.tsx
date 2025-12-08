"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react'; // Import ArrowLeft
import ApproveCertificateRegistrationDialog from '@/components/ApproveCertificateRegistrationDialog';
import ApproveClientRegistrationDialog from '@/components/ApproveClientRegistrationDialog';
import DeclineRegistrationDialog from '@/components/DeclineRegistrationDialog';

// Mock data for Management Request Details
interface ManagementRequestDetail {
  id: string;
  received: string;
  source: string;
  status: string;
  complementaryRequestId?: string;
  comments?: string;
  ownerName: string;
  ownerClass: 'COM' | 'GOV' | 'NGO' | 'NEE';
  ownerCode: string;
  serverCode: string;
  address: string;
  listeningPort: number;
  requestObjectType: 'Certificate' | 'Client';
  certificateDetails?: {
    ca: string;
    serialNumber: string;
    subject: string;
    expires: string;
  };
  clientDetails?: {
    name: string;
    class: 'COM' | 'GOV' | 'NGO' | 'NEE';
    code: string;
    subsystemCode: string;
  };
}

const mockManagementRequestDetails: Record<string, ManagementRequestDetail> = {
  '21': { id: '21', type: 'Client registration', received: '2025-12-03 11:15:03', source: 'REGISTRY', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'DECLINED', address: '192.168.1.101', listeningPort: 4401, requestObjectType: 'Client', clientDetails: { name: 'SS1 Owner', class: 'GOV', code: 'SS1OWNER', subsystemCode: 'subsystem1' } },
  '20': { id: '20', type: 'Client registration', received: '2025-12-03 11:14:30', source: 'REGISTRY', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'DECLINED', address: '192.168.1.101', listeningPort: 4401, requestObjectType: 'Client', clientDetails: { name: 'SS1 Owner', class: 'GOV', code: 'SS1OWNER', subsystemCode: 'subsystem1' } },
  '19': { id: '19', type: 'Client registration', received: '2025-12-03 11:08:21', source: 'SECURITY_SERVER', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'DECLINED', address: '192.168.1.101', listeningPort: 4401, requestObjectType: 'Client', clientDetails: { name: 'SS1 Owner', class: 'GOV', code: 'SS1OWNER', subsystemCode: 'subsystem1' } },
  '18': { id: '18', type: 'Client registration', received: '2025-12-03 11:08:21', source: 'SECURITY_SERVER', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'DECLINED', address: '192.168.1.101', listeningPort: 4401, requestObjectType: 'Client', clientDetails: { name: 'SS1 Owner', class: 'GOV', code: 'SS1OWNER', subsystemCode: 'subsystem1' } },
  '17': { id: '17', type: 'Client deletion', received: '2025-10-24 08:10:40', source: 'REGISTRY', ownerName: 'Sotsiaalministeerium', ownerClass: 'GOV', ownerCode: '70001952', serverCode: 'som_prod', status: 'REVOKED', address: '192.168.1.102', listeningPort: 4402, requestObjectType: 'Client', clientDetails: { name: 'Sotsiaalministeerium', class: 'GOV', code: '70001952', subsystemCode: 'som_sub' } },
  '16': { id: '16', type: 'Client registration', received: '2025-10-24 08:09:13', source: 'REGISTRY', ownerName: 'Sotsiaalministeerium', ownerClass: 'GOV', ownerCode: '70001952', serverCode: 'som_prod', status: 'REVOKED', address: '192.168.1.102', listeningPort: 4402, requestObjectType: 'Client', clientDetails: { name: 'Sotsiaalministeerium', class: 'GOV', code: '70001952', subsystemCode: 'som_sub' } },
  '15': { id: '15', type: 'Client registration', received: '2025-10-13 07:39:47', source: 'SECURITY_SERVER', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'REVOKED', address: '192.168.1.101', listeningPort: 4401, requestObjectType: 'Client', clientDetails: { name: 'SS1 Owner', class: 'GOV', code: 'SS1OWNER', subsystemCode: 'subsystem1' } },
  '14': {
    id: '14',
    received: '2025-10-10T08:47:15.136+0300',
    source: 'REGISTRY',
    status: 'SUBMITTED FOR APPROVAL',
    complementaryRequestId: '13',
    comments: 'Security server deletion request',
    ownerName: 'Acme Inc',
    ownerClass: 'COM',
    ownerCode: '16260529',
    serverCode: 'REBEKA-SS',
    address: '192.168.1.100',
    listeningPort: 4400,
    requestObjectType: 'Certificate',
    certificateDetails: {
      ca: 'Acme Inc',
      serialNumber: '1234567890',
      subject: 'CN=Acme Inc, O=Acme Inc',
      expires: '2024-09-04T14:53:12.136+0300',
    },
  },
  '13': { id: '13', type: 'Authentication certificate registration', received: '2025-10-10 08:32:40', source: 'SECURITY_SERVER', ownerName: 'Acme Inc', ownerClass: 'COM', ownerCode: '16260529', serverCode: 'REBEKA-SS', status: 'SUBMITTED FOR APPROVAL', address: '192.168.1.100', listeningPort: 4400, requestObjectType: 'Certificate', certificateDetails: { ca: 'Acme Inc', serialNumber: '1234567890', subject: 'CN=Acme Inc, O=Acme Inc', expires: '2024-09-04T14:53:12.136+0300' } },
  '12': { id: '12', type: 'Client registration', received: '2025-10-06 12:43:59', source: 'REGISTRY', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'REVOKED', address: '192.168.1.101', listeningPort: 4401, requestObjectType: 'Client', clientDetails: { name: 'SS1 Owner', class: 'GOV', code: 'SS1OWNER', subsystemCode: 'subsystem1' } },
  '11': {
    id: '11',
    received: '2025-10-06 12:38:17',
    source: 'REGISTRY',
    status: 'SUBMITTED FOR APPROVAL',
    complementaryRequestId: '10',
    comments: 'Client registration request',
    ownerName: 'SS1 Owner',
    ownerClass: 'GOV',
    ownerCode: 'SS1OWNER',
    serverCode: 'SS1',
    address: '192.168.1.101',
    listeningPort: 4401,
    requestObjectType: 'Client',
    clientDetails: {
      name: 'SS1 Owner',
      class: 'GOV',
      code: 'SS1OWNER',
      subsystemCode: 'subsystem1',
    },
  },
  '10': { id: '10', type: 'Client registration', received: '2025-10-06 12:38:17', source: 'SECURITY_SERVER', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'SUBMITTED FOR APPROVAL', address: '192.168.1.101', listeningPort: 4401, requestObjectType: 'Client', clientDetails: { name: 'SS1 Owner', class: 'GOV', code: 'SS1OWNER', subsystemCode: 'subsystem1' } },
  '9': { id: '9', type: 'Client registration', received: '2025-09-29 14:39:32', source: 'REGISTRY', ownerName: 'Eesti Energia Aktsiaselts', ownerClass: 'GOV', ownerCode: '10421629', serverCode: 'EEXTTEE', status: 'WAITING', address: '192.168.1.100', listeningPort: 4400, requestObjectType: 'Client', clientDetails: { name: 'Eesti Energia Aktsiaselts', class: 'GOV', code: '10421629', subsystemCode: 'energia' } },
  '8': { id: '8', type: 'Client registration', received: '2025-09-29 14:23:28', source: 'REGISTRY', ownerName: 'Eesti Energia Aktsiaselts', ownerClass: 'GOV', ownerCode: '10421629', serverCode: 'EEXTTEE', status: 'WAITING', address: '192.168.1.100', listeningPort: 4400, requestObjectType: 'Client', clientDetails: { name: 'Eesti Energia Aktsiaselts', class: 'GOV', code: '10421629', subsystemCode: 'energia' } },
  '7': { id: '7', type: 'Client registration', received: '2025-09-15 09:23:29', source: 'REGISTRY', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'APPROVED', address: '192.168.1.101', listeningPort: 4401, requestObjectType: 'Client', clientDetails: { name: 'SS1 Owner', class: 'GOV', code: 'SS1OWNER', subsystemCode: 'subsystem1' } },
  '6': { id: '6', type: 'Client registration', received: '2025-09-15 09:23:22', source: 'SECURITY_SERVER', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'APPROVED', address: '192.168.1.101', listeningPort: 4401, requestObjectType: 'Client', clientDetails: { name: 'SS1 Owner', class: 'GOV', code: 'SS1OWNER', subsystemCode: 'subsystem1' } },
  '5': { id: '5', type: 'Client registration', received: '2025-09-15 09:20:00', source: 'REGISTRY', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'APPROVED', address: '192.168.1.101', listeningPort: 4401, requestObjectType: 'Client', clientDetails: { name: 'SS1 Owner', class: 'GOV', code: 'SS1OWNER', subsystemCode: 'subsystem1' } },
  '4': { id: '4', type: 'Client registration', received: '2025-09-15 09:19:48', source: 'SECURITY_SERVER', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'APPROVED', address: '192.168.1.101', listeningPort: 4401, requestObjectType: 'Client', clientDetails: { name: 'SS1 Owner', class: 'GOV', code: 'SS1OWNER', subsystemCode: 'subsystem1' } },
  '3': { id: '3', type: 'Client registration', received: '2025-09-15 09:12:17', source: 'REGISTRY', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'APPROVED', address: '192.168.1.101', listeningPort: 4401, requestObjectType: 'Client', clientDetails: { name: 'SS1 Owner', class: 'GOV', code: 'SS1OWNER', subsystemCode: 'subsystem1' } },
  '2': { id: '2', type: 'Authentication certificate registration', received: '2025-09-15 09:10:16', source: 'REGISTRY', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'APPROVED', address: '192.168.1.101', listeningPort: 4401, requestObjectType: 'Certificate', certificateDetails: { ca: 'SS1 Owner', serialNumber: '12345', subject: 'CN=SS1 Owner, O=SS1 Owner', expires: '2025-09-15T09:10:16.000+0300' } },
  '1': { id: '1', type: 'Authentication certificate registration', received: '2025-09-15 09:10:09', source: 'SECURITY_SERVER', ownerName: 'SS1 Owner', ownerClass: 'GOV', ownerCode: 'SS1OWNER', serverCode: 'SS1', status: 'APPROVED', address: '192.168.1.101', listeningPort: 4401, requestObjectType: 'Certificate', certificateDetails: { ca: 'SS1 Owner', serialNumber: '12345', subject: 'CN=SS1 Owner, O=SS1 Owner', expires: '2025-09-15T09:10:09.000+0300' } },
};

const ManagementRequestDetailsPage = () => {
  const { requestId } = useParams<{ requestId: string }>();
  const navigate = useNavigate();
  const [requestDetails, setRequestDetails] = useState<ManagementRequestDetail | null>(null);
  const [isApproveCertDialogOpen, setIsApproveCertDialogOpen] = useState(false);
  const [isApproveClientDialogOpen, setIsApproveClientDialogOpen] = useState(false);
  const [isDeclineDialogOpen, setIsDeclineDialogOpen] = useState(false);

  useEffect(() => {
    if (requestId) {
      const foundRequest = mockManagementRequestDetails[requestId] || {
        id: requestId, received: '---', source: '---', status: '---',
        ownerName: '---', ownerClass: '---', ownerCode: '---', serverCode: '---',
        address: '---', listeningPort: 0, requestObjectType: 'Client',
        clientDetails: { name: '---', class: '---', code: '---', subsystemCode: '---' }
      };
      setRequestDetails(foundRequest);
    } else {
      setRequestDetails({
        id: '---', received: '---', source: '---', status: '---',
        ownerName: '---', ownerClass: '---', ownerCode: '---', serverCode: '---',
        address: '---', listeningPort: 0, requestObjectType: 'Client',
        clientDetails: { name: '---', class: '---', code: '---', subsystemCode: '---' }
      });
    }
  }, [requestId]);

  const handleApprove = () => {
    if (requestDetails?.requestObjectType === 'Certificate') {
      setIsApproveCertDialogOpen(true);
    } else if (requestDetails?.requestObjectType === 'Client') {
      setIsApproveClientDialogOpen(true);
    }
  };

  const handleDecline = () => {
    setIsDeclineDialogOpen(true);
  };

  const confirmApproveCert = () => {
    console.log(`Approving certificate registration requests ${requestDetails?.id} and ${requestDetails?.complementaryRequestId}`);
    setIsApproveCertDialogOpen(false);
    navigate('/management-requests');
  };

  const confirmApproveClient = () => {
    console.log(`Approving client registration requests ${requestDetails?.id} and ${requestDetails?.complementaryRequestId}`);
    setIsApproveClientDialogOpen(false);
    navigate('/management-requests');
  };

  const confirmDecline = () => {
    console.log(`Declining registration requests ${requestDetails?.id} and ${requestDetails?.complementaryRequestId}`);
    setIsDeclineDialogOpen(false);
    navigate('/management-requests');
  };

  const currentRequestId = requestDetails?.id || '---';
  const complementaryRequestId = requestDetails?.complementaryRequestId || '---';
  const requestIdsForDialog = requestDetails?.complementaryRequestId && requestDetails.complementaryRequestId !== '---' ? `${currentRequestId} and ${complementaryRequestId}` : currentRequestId;

  const requestObjectSectionTitle = requestDetails?.requestObjectType === 'Client'
    ? 'Requested Client'
    : requestDetails?.requestObjectType === 'Certificate'
      ? 'Requested Authentication Certificate'
      : 'Requested Object Information'; // Fallback title

  return (
    <div className="flex flex-col p-4 gap-4">
      {/* Screen name and purpose */}
      <div className="flex items-center gap-2">
        <button onClick={() => navigate('/management-requests')} className="p-1">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold">Management Request Details - {currentRequestId}</h1>
      </div>
      <p className="text-sm">View detailed information about the management request.</p>

      {/* Request Information Section */}
      <div className="border p-4 flex flex-col gap-2">
        <h2 className="text-lg font-medium">Request Information</h2> {/* Updated title */}
        <p><strong>Request ID:</strong> {currentRequestId}</p>
        <p><strong>Received:</strong> {requestDetails?.received || '---'}</p>
        <p><strong>Source:</strong> {requestDetails?.source || '---'}</p>
        <p><strong>Status:</strong> {requestDetails?.status || '---'}</p>
        {requestDetails?.complementaryRequestId && requestDetails.complementaryRequestId !== '---' && (
          <p><strong>Complementary/Revoking request ID:</strong> {requestDetails.complementaryRequestId}</p>
        )}
        {requestDetails?.comments && (
          <p><strong>Comments:</strong> "{requestDetails.comments}"</p>
        )}
      </div>

      {/* Security Server Information Section */}
      <div className="border p-4 flex flex-col gap-2">
        <h2 className="text-lg font-medium">Security Server Information</h2> {/* Updated title */}
        <p><strong>Owner Name:</strong> {requestDetails?.ownerName || '---'}</p>
        <p><strong>Owner Class:</strong> {requestDetails?.ownerClass || '---'}</p>
        <p><strong>Owner Code:</strong> {requestDetails?.ownerCode || '---'}</p>
        <p><strong>Server Code:</strong> {requestDetails?.serverCode || '---'}</p>
        <p><strong>Address:</strong> {requestDetails?.address || '---'}</p>
        <p><strong>Listening Port:</strong> {requestDetails?.listeningPort || '---'}</p>
      </div>

      {/* Information about the Request Object Section */}
      <div className="border p-4 flex flex-col gap-2">
        <h2 className="text-lg font-medium">{requestObjectSectionTitle}</h2> {/* Dynamic title */}
        {requestDetails?.requestObjectType === 'Certificate' && requestDetails.certificateDetails ? (
          <div>
            {/* Removed "For a Certificate:" */}
            <p className="ml-4"><strong>CA:</strong> {requestDetails.certificateDetails.ca || '---'}</p>
            <p className="ml-4"><strong>Serial Number:</strong> {requestDetails.certificateDetails.serialNumber || '---'}</p>
            <p className="ml-4"><strong>Subject:</strong> {requestDetails.certificateDetails.subject || '---'}</p>
            <p className="ml-4"><strong>Expires:</strong> {requestDetails.certificateDetails.expires || '---'}</p>
          </div>
        ) : requestDetails?.requestObjectType === 'Client' && requestDetails.clientDetails ? (
          <div>
            {/* Removed "For a Client:" */}
            <p className="ml-4"><strong>Name:</strong> {requestDetails.clientDetails.name || '---'}</p>
            <p className="ml-4"><strong>Class:</strong> {requestDetails.clientDetails.class || '---'}</p>
            <p className="ml-4"><strong>Code:</strong> {requestDetails.clientDetails.code || '---'}</p>
            <p className="ml-4"><strong>Subsystem Code:</strong> {requestDetails.clientDetails.subsystemCode || '---'}</p>
          </div>
        ) : (
          <p className="text-sm text-gray-500">No request object information available.</p>
        )}
      </div>

      {/* Main actions */}
      {requestDetails && requestDetails.status === 'SUBMITTED FOR APPROVAL' && (
        <div className="flex justify-end gap-2">
          <button onClick={handleDecline} className="p-2 border">
            Decline
          </button>
          <button onClick={handleApprove} className="p-2 border">
            Approve
          </button>
        </div>
      )}

      {/* Dialogs */}
      {isApproveCertDialogOpen && requestDetails && (
        <ApproveCertificateRegistrationDialog
          requestIds={requestIdsForDialog}
          onClose={() => setIsApproveCertDialogOpen(false)}
          onApprove={confirmApproveCert}
        />
      )}
      {isApproveClientDialogOpen && requestDetails && (
        <ApproveClientRegistrationDialog
          requestIds={requestIdsForDialog}
          onClose={() => setIsApproveClientDialogOpen(false)}
          onApprove={confirmApproveClient}
        />
      )}
      {isDeclineDialogOpen && requestDetails && (
        <DeclineRegistrationDialog
          requestIds={requestIdsForDialog}
          onClose={() => setIsDeclineDialogOpen(false)}
          onDecline={confirmDecline}
        />
      )}
    </div>
  );
};

export default ManagementRequestDetailsPage;