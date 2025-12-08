"use client";

import React, { useState } from 'react';
import { Search, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button'; // Using shadcn button for consistency, but keeping styling minimal

// Mock data for Security Servers
interface SecurityServer {
  code: string;
  ownerName: string;
  ownerClass: 'COM' | 'GOV' | 'NGO' | 'NEE';
  ownerCode: string;
}

const initialSecurityServers: SecurityServer[] = [
  { code: 'ANDEVIS-TURVA-LIVE', ownerName: 'aktsiaselts Andevis', ownerClass: 'COM', ownerCode: '10102368' },
  { code: 'azure-xroad', ownerName: 'Registrite ja Infosüsteemide Keskus', ownerClass: 'GOV', ownerCode: '70000310' },
  { code: 'eeht-01', ownerName: 'Riigi Infosüsteemi Amet', ownerClass: 'GOV', ownerCode: '70006317' },
  { code: 'eeht-02', ownerName: 'Riigi Infosüsteemi Amet', ownerClass: 'GOV', ownerCode: '70006317' },
  { code: 'eeht-03', ownerName: 'Riigi Infosüsteemi Amet', ownerClass: 'GOV', ownerCode: '70006317' },
  { code: 'eeoutss', ownerName: 'Riigi Infosüsteemi Amet', ownerClass: 'GOV', ownerCode: '70006317' },
  { code: 'EEXTTEE', ownerName: 'Eesti Energia Aktsiaselts', ownerClass: 'COM', ownerCode: '10421629' },
  { code: 'Innovaatik-elive', ownerName: 'Innovaatik OÜ', ownerClass: 'COM', ownerCode: '11439963' },
  { code: 'julianus-xtree-toodang', ownerName: 'Julianus Inkasso OÜ', ownerClass: 'COM', ownerCode: '10686553' },
  { code: 'livesecserver', ownerName: 'AS SEB Pank', ownerClass: 'COM', ownerCode: '10004252' },
  { code: 'mkm-live', ownerName: 'Majandus- ja Kommunikatsiooniministeerium', ownerClass: 'GOV', ownerCode: '70003158' },
  { code: 'MNT_live1', ownerName: 'Transpordiamet', ownerClass: 'GOV', ownerCode: '70001490' },
  { code: 'MNTLIVEXTEE', ownerName: 'Transpordiamet', ownerClass: 'GOV', ownerCode: '70001490' },
  { code: 'monitoring', ownerName: 'Riigi Infosüsteemi Amet', ownerClass: 'GOV', ownerCode: '70006317' },
  { code: 'pak002.tlp.raad.tartu.ee', ownerName: 'OÜ Tartu Kesklinna Perearstikeskus', ownerClass: 'COM', ownerCode: '10534369' },
  { code: 'som_prod', ownerName: 'Sotsiaalministeerium', ownerClass: 'GOV', ownerCode: '70001952' },
];

const SecurityServersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredServers = initialSecurityServers.filter(server =>
    server.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    server.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    server.ownerClass.toLowerCase().includes(searchTerm.toLowerCase()) || // Include ownerClass in search
    server.ownerCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col p-4 gap-4">
      {/* Screen name and purpose */}
      <h1 className="text-xl font-bold">Security Servers</h1>
      <p className="text-sm">View a list of all security servers.</p>

      {/* Search Box */}
      <div className="flex items-center gap-2 border p-2">
        <Search size={16} />
        <input
          type="text"
          placeholder="Search server"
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
              <th className="p-2">Server Code</th> {/* Updated header */}
              <th className="p-2">Owner Name</th>
              <th className="p-2">Owner Class</th>
              <th className="p-2">Owner Code</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredServers.map((server) => (
              <tr key={server.code} className="border-b last:border-b-0">
                <td className="p-2">{server.code}</td>
                <td className="p-2">{server.ownerName}</td>
                <td className="p-2">{server.ownerClass}</td>
                <td className="p-2">{server.ownerCode}</td>
                <td className="p-2">
                  <Link to={`/security-servers/${server.code}`} className="p-1 border">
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

export default SecurityServersPage;