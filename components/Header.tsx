
import React from 'react';
import { CubeTransparentIcon } from './icons/Icons';

const Header: React.FC = () => {
  return (
    <header className="text-center max-w-4xl mx-auto">
      <div className="inline-flex items-center justify-center bg-cyan-500/10 text-cyan-400 p-3 rounded-full mb-4 border border-cyan-500/30">
        <CubeTransparentIcon className="w-10 h-10" />
      </div>
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
        BlockDAG Secure Data Transfer System
      </h1>
      <p className="mt-4 text-lg text-slate-400">
        A practical, standards-aligned blueprint for building a secure and compliant data transfer system on a BlockDAG ledger.
      </p>
    </header>
  );
};

export default Header;
