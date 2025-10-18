
import React from 'react';

interface CodeBlockProps {
  code: string;
  language: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code, language }) => {
  return (
    <div className="bg-slate-900 rounded-lg overflow-hidden border border-slate-700">
      <div className="bg-slate-800 px-4 py-2 text-xs text-slate-400 font-mono flex justify-between items-center">
        <span>{language}</span>
        <button onClick={() => navigator.clipboard.writeText(code)} className="text-xs hover:text-white">Copy</button>
      </div>
      <pre className="p-4 text-xs overflow-x-auto">
        <code className={`language-${language} text-sky-300`}>
          {code}
        </code>
      </pre>
    </div>
  );
};

export default CodeBlock;
