
import React from 'react';
import { CubeIcon, ServerIcon, KeyIcon, ShieldCheckIcon, CodeBracketIcon, DocumentMagnifyingGlassIcon, ComputerDesktopIcon } from './icons/Icons';

const ArchitectureComponent: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="flex flex-col items-center text-center p-3 bg-slate-700/50 rounded-lg border border-slate-600 hover:bg-slate-700 transition-colors duration-200">
    <div className="text-cyan-400 mb-2">{icon}</div>
    <h3 className="font-semibold text-white text-sm">{title}</h3>
    <p className="text-xs text-slate-400">{description}</p>
  </div>
);

const ArchitectureDiagram: React.FC = () => {
  return (
    <div className="p-4 bg-slate-900/50 rounded-lg">
      <div className="grid grid-cols-3 grid-rows-3 gap-4">
        {/* Row 1 */}
        <ArchitectureComponent icon={<ComputerDesktopIcon className="w-8 h-8"/>} title="Clients" description="User & Admin interfaces with wallets" />
        <div className="flex items-center justify-center">
            <div className="w-full h-0.5 bg-slate-600"></div>
        </div>
        <ArchitectureComponent icon={<CodeBracketIcon className="w-8 h-8"/>} title="Gateway / API" description="Authn/Z, logging, encryption wrappers" />

        {/* Vertical Connectors */}
        <div className="flex items-center justify-center"><div className="w-0.5 h-full bg-slate-600"></div></div>
        <div className="flex items-center justify-center font-mono text-cyan-400">INTERACTS</div>
        <div className="flex items-center justify-center"><div className="w-0.5 h-full bg-slate-600"></div></div>

        {/* Row 2 - Core Services */}
        <div className="col-span-3 grid grid-cols-4 gap-4">
          <ArchitectureComponent icon={<CubeIcon className="w-8 h-8"/>} title="BlockDAG Ledger" description="Immutable metadata-only records" />
          <ArchitectureComponent icon={<ServerIcon className="w-8 h-8"/>} title="Off-Chain Storage" description="Encrypted data payloads (S3, IPFS)" />
          <ArchitectureComponent icon={<KeyIcon className="w-8 h-8"/>} title="Key Management" description="HSM-backed KMS, NIST SP 800-57" />
          <ArchitectureComponent icon={<ShieldCheckIcon className="w-8 h-8"/>} title="Access Control" description="ABE, PRE, or ACL policies" />
        </div>
        
        {/* Connector */}
         <div className="col-span-3 flex items-center justify-center"><div className="w-0.5 h-full bg-slate-600"></div></div>
        
        {/* Row 3 */}
        <div className="col-start-2">
            <ArchitectureComponent icon={<DocumentMagnifyingGlassIcon className="w-8 h-8"/>} title="Auditing & SIEM" description="Immutable logs anchored on-chain" />
        </div>

      </div>
    </div>
  );
};

export default ArchitectureDiagram;
