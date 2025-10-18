
import React, { useState, useEffect } from 'react';
import { UserIcon, DocumentIcon, LockClosedIcon, KeyIcon, CubeIcon } from './icons/Icons';

const STEPS = [
  "Start: Client A has a payload.",
  "1. Client A encrypts payload with a Data Key (DEK).",
  "2. DEK is wrapped with Client B's public key.",
  "3. Encrypted payload is sent to Off-Chain Storage.",
  "4. Metadata (hashes, wrapped key) is sent to BlockDAG.",
  "5. Client B retrieves metadata and wrapped DEK from BlockDAG.",
  "6. Client B unwraps DEK with their private key.",
  "7. Client B retrieves and decrypts the payload.",
  "End: Secure transfer complete."
];

const DataFlowVisualizer: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % STEPS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const getOpacity = (step: number) => currentStep >= step ? 'opacity-100' : 'opacity-20';
  const getScale = (step: number) => currentStep === step ? 'scale-110' : 'scale-100';
  const getPosition = (target: 'storage' | 'blockdag') => {
      if(target === 'storage' && currentStep >= 3) return 'translate-y-0';
      if(target === 'blockdag' && currentStep >= 4) return 'translate-y-0';
      return 'translate-y-20';
  }

  return (
    <div className="bg-slate-900/50 p-6 rounded-lg relative overflow-hidden">
      <div className="flex justify-between items-center h-48 relative">
        {/* Client A */}
        <div className={`text-center transition-transform duration-500 ${getScale(0)}`}>
          <UserIcon className="w-12 h-12 mx-auto text-cyan-400" />
          <p className="text-white mt-2">Client A</p>
        </div>

        {/* Payloads & Keys */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center space-y-2">
            <DocumentIcon className={`w-8 h-8 text-yellow-300 transition-opacity duration-500 ${currentStep > 0 && currentStep < 7 ? 'opacity-0' : 'opacity-100'}`} />
            <LockClosedIcon className={`w-8 h-8 text-green-400 absolute transition-opacity duration-500 ${currentStep >= 1 && currentStep <= 7 ? 'opacity-100' : 'opacity-0'}`}/>
            <KeyIcon className={`w-6 h-6 text-fuchsia-400 absolute transition-all duration-500 transform ${currentStep >= 2 && currentStep <= 5 ? 'opacity-100' : 'opacity-0'} ${currentStep === 2 ? 'translate-y-8' : ''}`}/>
        </div>

        {/* Client B */}
        <div className={`text-center transition-transform duration-500 ${getScale(8)}`}>
          <UserIcon className="w-12 h-12 mx-auto text-fuchsia-400" />
          <p className="text-white mt-2">Client B</p>
        </div>
      </div>
        
      {/* Off-chain and On-chain */}
      <div className="flex justify-around items-start mt-8 h-24 relative">
          <div className="text-center">
              <div className={`p-2 border border-dashed border-slate-600 rounded-lg transition-transform duration-700 ${getPosition('storage')}`}>
                  <LockClosedIcon className={`w-10 h-10 text-slate-500 transition-opacity duration-500 ${getOpacity(3)}`} />
              </div>
              <p className="text-sm mt-2">Off-Chain Storage</p>
          </div>
          <div className="text-center">
               <div className={`p-2 border border-dashed border-slate-600 rounded-lg transition-transform duration-700 ${getPosition('blockdag')}`}>
                  <CubeIcon className={`w-10 h-10 text-slate-500 transition-opacity duration-500 ${getOpacity(4)}`} />
               </div>
              <p className="text-sm mt-2">BlockDAG Ledger</p>
          </div>
      </div>
      
      {/* Progress Bar & Text */}
      <div className="mt-4">
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div className="bg-gradient-to-r from-cyan-500 to-fuchsia-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}></div>
        </div>
        <p className="text-center mt-3 font-mono text-sm text-cyan-300 h-5">{STEPS[currentStep]}</p>
      </div>
    </div>
  );
};

export default DataFlowVisualizer;
