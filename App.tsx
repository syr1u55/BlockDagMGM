
import React from 'react';
import Header from './components/Header';
import SectionCard from './components/SectionCard';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import DataFlowVisualizer from './components/DataFlowVisualizer';
import CodeBlock from './components/CodeBlock';
import Checklist from './components/Checklist';
import Tabs from './components/Tabs';
import { ShieldCheckIcon, CubeTransparentIcon, GlobeAltIcon, BeakerIcon } from './components/icons/Icons';
import ConnectWallet from './components/ConnectWallet';

const App: React.FC = () => {

  const transactionStructure = `{
  "tx_type": "data-anchor",
  "object_hash": "sha256:...",
  "storage_pointer": "ipfs://CID",
  "wrapped_keys": [
    {"recipient_id":"did:example:abc","wrapped_dek":"base64(...)"},
    ...
  ],
  "policy_id":"policy-123",
  "consent_hash":"sha256:consent-document",
  "timestamp":"2025-10-15T12:34:56Z",
  "sender_sig":"ed25519(base64_sig)"
}`;

  const checklistItems = [
    "No plaintext PII on-chain.",
    "All PII encrypted with DEK; DEKs wrapped by recipient keys.",
    "HSM or MPC for root key custody.",
    "Key lifecycle policy (NIST SP 800-57).",
    "ISMS documentation & risk register (ISO 27001).",
    "Audit trails anchored on BlockDAG + SIEM integration.",
    "Pen test & threat-model review; remediate findings.",
    "Data subject rights & erasure plan (if subject to GDPR/local laws).",
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-300 font-sans p-4 sm:p-6 lg:p-8">
      <Header />
      <ConnectWallet />
      <main className="max-w-7xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        <SectionCard title="1. High-Level System Goals" fullSpan>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <ShieldCheckIcon className="w-8 h-8 mx-auto text-cyan-400 mb-2" />
              <h3 className="font-semibold text-white">Confidentiality</h3>
              <p className="text-sm text-slate-400">Sensitive data is never readable on-chain.</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <CubeTransparentIcon className="w-8 h-8 mx-auto text-cyan-400 mb-2" />
              <h3 className="font-semibold text-white">Integrity</h3>
              <p className="text-sm text-slate-400">Transfers logged immutably with tamper-evidence.</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <GlobeAltIcon className="w-8 h-8 mx-auto text-cyan-400 mb-2" />
              <h3 className="font-semibold text-white">Availability</h3>
              <p className="text-sm text-slate-400">BlockDAG ensures high concurrency and throughput.</p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <BeakerIcon className="w-8 h-8 mx-auto text-cyan-400 mb-2" />
              <h3 className="font-semibold text-white">Compliance</h3>
              <p className="text-sm text-slate-400">Maps to ISO 27001 and NIST SP guidance.</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="2. Core Architecture" fullSpan>
          <ArchitectureDiagram />
        </SectionCard>

        <SectionCard title="3. Data Flow: Secure Transfer A → B" fullSpan>
          <DataFlowVisualizer />
        </SectionCard>
        
        <SectionCard title="4. Crypto & Key Management" className="lg:col-span-2">
            <Tabs tabs={[
                { title: 'Algorithms', content: <p className="text-slate-400 text-sm">Use vetted primitives: <span className="text-teal-400">AES-GCM</span> or <span className="text-teal-400">XChaCha20-Poly1305</span> for symmetric encryption; <span className="text-teal-400">RSA-3072 / EC P-384</span> or ideally <span className="text-teal-400">Ed25519/Curve25519</span> for asymmetric operations. Rotate as per policy.</p> },
                { title: 'Lifecycle', content: <p className="text-slate-400 text-sm">Follow <span className="text-amber-400">NIST SP 800-57</span>: generation, storage (HSM/MPC), distribution, use, rotation, compromise handling, and decommission. Use key IDs, metadata, and automatic rotation.</p> },
                { title: 'Custody Models', content: <ul className="list-disc list-inside text-slate-400 text-sm space-y-1"><li>End-user custody (private wallets) for maximum user control.</li><li>Enterprise keys in HSM/KMS for automated services.</li><li>Hybrid model using MPC so no single custodian holds the full key.</li></ul> },
            ]} />
        </SectionCard>
        
        <SectionCard title="5. Authorization Models">
            <ul className="space-y-3">
                <li><strong className="text-fuchsia-400">Attribute-Based Encryption (ABE):</strong> Good for fine-grained, policy-based decryption. Complex to implement at scale.</li>
                <li><strong className="text-fuchsia-400">Proxy Re-Encryption (PRE):</strong> Great for delegating access without exposing private keys.</li>
                <li><strong className="text-fuchsia-400">Traditional PKI + ACL:</strong> Easier to implement; use signed tokens (short-lived) and OIDC for identity.</li>
            </ul>
        </SectionCard>

        <SectionCard title="6. Compliance Mapping">
            <p className="text-sm text-slate-400"><strong className="text-sky-400">ISO/IEC 27001:</strong> Implement controls for A.8 (asset management), A.10 (cryptography), A.12 (operations), A.18 (compliance).</p>
            <p className="mt-2 text-sm text-slate-400"><strong className="text-sky-400">NIST:</strong> Apply SP 800-57 for key management and SP 800-53 controls for access, audit, and crypto protections.</p>
        </SectionCard>

        <SectionCard title="7. Threat Model & Mitigations" className="lg:col-span-2">
             <ul className="list-disc list-inside text-slate-400 space-y-2">
                <li><span className="font-semibold text-rose-400">Compromise of private keys:</span> Mitigate via HSM/MPC, biometric wallet locking, multi-sig, and quick revocation flows.</li>
                <li><span className="font-semibold text-rose-400">Malicious nodes or consensus attacks:</span> Use permissioned BlockDAG or robust node-identity management for high-sensitivity deployments.</li>
                <li><span className="font-semibold text-rose-400">Data leakage via metadata:</span> Minimize on-chain data; store only non-identifying hashes and policy IDs.</li>
                <li><span className="font-semibold text-rose-400">Insider threats:</span> Strict RBAC, logging, HSM separation of duties, and periodic audits.</li>
             </ul>
        </SectionCard>

        <SectionCard title="8. Implementation Roadmap (16 Weeks)" className="lg:col-span-3">
          <div className="relative">
            <div className="absolute left-1/2 -ml-0.5 w-1 h-full bg-slate-700"></div>
            <div className="space-y-8">
              <div className="flex items-center w-full">
                <div className="w-1/2 pr-8 text-right"><strong className="text-white">Weeks 1-2:</strong> Requirements & Threat Modeling</div>
                <div className="z-10 bg-cyan-400 text-slate-900 rounded-full w-8 h-8 flex items-center justify-center font-bold">1</div>
                <div className="w-1/2 pl-8">Choose BlockDAG implementation.</div>
              </div>
              <div className="flex items-center w-full">
                <div className="w-1/2 pr-8 text-right">Prototype storage & encryption.</div>
                <div className="z-10 bg-cyan-400 text-slate-900 rounded-full w-8 h-8 flex items-center justify-center font-bold">2</div>
                <div className="w-1/2 pl-8"><strong className="text-white">Weeks 3-4:</strong> Simple BlockDAG anchor transactions.</div>
              </div>
              <div className="flex items-center w-full">
                <div className="w-1/2 pr-8 text-right"><strong className="text-white">Weeks 5-7:</strong> Integrate KMS/HSM.</div>
                <div className="z-10 bg-cyan-400 text-slate-900 rounded-full w-8 h-8 flex items-center justify-center font-bold">3</div>
                <div className="w-1/2 pl-8">Implement key lifecycle flows.</div>
              </div>
              <div className="flex items-center w-full">
                 <div className="w-1/2 pr-8 text-right">Implement access policies.</div>
                <div className="z-10 bg-cyan-400 text-slate-900 rounded-full w-8 h-8 flex items-center justify-center font-bold">4</div>
                <div className="w-1/2 pl-8"><strong className="text-white">Weeks 8-12:</strong> Client SDKs & Audit mapping.</div>
              </div>
               <div className="flex items-center w-full">
                <div className="w-1/2 pr-8 text-right"><strong className="text-white">Weeks 13-16:</strong> Hardening & Pen Test</div>
                 <div className="z-10 bg-cyan-400 text-slate-900 rounded-full w-8 h-8 flex items-center justify-center font-bold">5</div>
                <div className="w-1/2 pl-8">Governance runbook.</div>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="9. Minimal Transaction Structure" className="md:col-span-2 lg:col-span-1">
          <CodeBlock code={transactionStructure} language="json" />
        </SectionCard>

        <SectionCard title="10. Auditor-Friendly Deliverables" className="md:col-span-2 lg:col-span-2">
            <ul className="list-decimal list-inside text-slate-400 space-y-2 marker:text-cyan-400 marker:font-bold">
              <li>ISMS scope and risk assessment (ISO 27001).</li>
              <li>Key management policy mapped to NIST SP 800-57.</li>
              <li>Cryptographic algorithm choices and rotation schedule.</li>
              <li>Evidence of immutable audit anchors (BlockDAG tx logs + signed receipts).</li>
              <li>Pen-test & architecture diagrams showing data-at-rest/in-transit encryption.</li>
            </ul>
        </SectionCard>
        
        <SectionCard title="11. Tradeoffs & Pragmatic Notes">
          <p className="text-sm text-slate-400"><strong className="text-green-400">BlockDAG Pros:</strong> Higher throughput and parallelism — useful at scale.</p>
          <p className="mt-2 text-sm text-slate-400"><strong className="text-amber-400">BlockDAG Cons:</strong> More complex conflict resolution, possibly higher node requirements.</p>
          <p className="mt-2 text-sm text-slate-400"><strong className="text-amber-400">Complexity:</strong> PRE/ABE and MPC add cryptographic complexity — plan for expert involvement and thorough testing.</p>
        </SectionCard>

        <SectionCard title="12. Quick Compliance Checklist" className="md:col-span-2">
          <Checklist items={checklistItems} />
        </SectionCard>
      </main>
    </div>
  );
};

export default App;
