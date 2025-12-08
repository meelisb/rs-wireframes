"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
  // Add more mock details for other requests if needed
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
      setRequestDetails(mockManagementRequestDetails[requestId] || null);
    } else {
      setRequestDetails(null);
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

  const currentRequestId = requestDetails?.id || 'N/A';
  const complementaryRequestId = requestDetails?.complementaryRequestId || 'N/A';
  const requestIdsForDialog = requestDetails?.complementaryRequestId ? `${currentRequestId} and ${complementaryRequestId}` : currentRequestId;

  return (
    <div className="flex flex-col p-4 gap-4">
      {/* Screen name and purpose */}
      <h1 className="text-xl font-bold">Management Request Details - {currentRequestId}</h1>
      <p className="text-sm">View detailed information about the management request.</p>

      {/* Information about the Request Section */}
      <div className="border p-4 flex flex-col gap-2">
        <h2 className="text-lg font-medium">Information about the Request</h2>
        <p><strong>Request ID:</strong> {currentRequestId}</p>
        <p><strong>Received:</strong> {requestDetails?.received || 'N/A'}</p>
        <p><strong>Source:</strong> {requestDetails?.source || 'N/A'}</p>
        <p><strong>Status:</strong> {requestDetails?.status || 'N/A'}</p>
        {requestDetails?.complementaryRequestId && (
          <p><strong>Complementary/Revoking request ID:</strong> {requestDetails.complementaryRequestId}</p>
        )}
        {requestDetails?.comments && (
          <p><strong>Comments:</strong> "{requestDetails.comments}"</p>
        )}
        {!requestDetails && <p className="text-sm text-gray-500">No request information available.</p>}
      </div>

      {/* Information about the Security Server Section */}
      <div className="border p-4 flex flex-col gap-2">
        <h2 className="text-lg font-medium">Information about the Security Server</h2>
        <p><strong>Owner Name:</strong> {requestDetails?.ownerName || 'N/A'}</p>
        <p><strong>Owner Class:</strong> {requestDetails?.ownerClass || 'N/A'}</p>
        <p><strong>Owner Code:</strong> {requestDetails?.ownerCode || 'N/A'}</p>
        <p><strong>Server Code:</strong> {requestDetails?.serverCode || 'N/A'}</p>
        <p><strong>Address:</strong> {requestDetails?.address || 'N/A'}</p>
        <p><strong>Listening Port:</strong> {requestDetails?.listeningPort || 'N/A'}</p>
        {!requestDetails && <p className="text-sm text-gray-500">No security server information available.</p>}
      </div>

      {/* Information about the Request Object Section */}
      <div className="border p-4 flex flex-col gap-2">
        <h2 className="text-lg font-medium">Information about the Request Object</h2>
        {requestDetails?.requestObjectType === 'Certificate' && requestDetails.certificateDetails ? (
          <div>
            <p><strong>For a Certificate:</strong></p>
            <p className="ml-4"><strong>CA:</strong> {requestDetails.certificateDetails.ca}</p>
            <p className="ml-4"><strong>Serial Number:</strong> {requestDetails.certificateDetails.serialNumber}</p>
            <p className="ml-4"><strong>Subject:</strong> {requestDetails.certificateDetails.subject}</p>
            <p className="ml-4"><strong>Expires:</strong> {requestDetails.certificateDetails.expires}</p>
          </div>
        ) : requestDetails?.requestObjectType === 'Client' && requestDetails.clientDetails ? (
          <div>
            <p><strong>For a Client:</strong></p>
            <p className="ml-4"><strong>Name:</strong> {requestDetails.clientDetails.name}</p>
            <p className="ml-4"><strong>Class:</strong> {requestDetails.clientDetails.class}</p>
            <p className="ml-4"><strong>Code:</strong> {requestDetails.clientDetails.code}</p>
            <p className="ml-4"><strong>Subsystem Code:</strong> {requestDetails.clientDetails.subsystemCode}</p>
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