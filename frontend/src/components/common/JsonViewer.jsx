import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export const JsonViewer = ({ data, maxHeight = 'max-h-96' }) => {
  const [copied, setCopied] = useState(false);

  const formattedJson = typeof data === 'string' ? data : JSON.stringify(data, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(formattedJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative rounded-xl bg-slate-950 border border-slate-800/90 overflow-hidden font-mono text-xs">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900/60 border-b border-slate-800 text-slate-400">
        <span>application/json</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-[11px] text-slate-300 hover:text-white px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className={`p-4 overflow-auto text-emerald-300 font-mono text-xs leading-relaxed ${maxHeight}`}>
        {formattedJson || '{}'}
      </pre>
    </div>
  );
};
export default JsonViewer;
