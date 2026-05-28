/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Key, Shield, HelpCircle, AlertCircle, Terminal, Settings } from 'lucide-react';

interface SecretsGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SecretsGuide({ isOpen, onClose }: SecretsGuideProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="secrets-guide-modal">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl flex flex-col h-full border-l border-slate-200">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center space-x-2">
            <Key className="w-5 h-5 text-indigo-400" />
            <h3 className="text-sm font-bold font-display text-white">
              Securing & Configuring Your API Keys
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 scrollbar-thin text-xs leading-relaxed">
          
          <div className="p-3 bg-indigo-50 text-indigo-900 rounded-xl border border-indigo-100 flex items-start space-x-2">
            <Shield className="w-4.5 h-4.5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Zero-Exposure Security Standard</p>
              <p className="mt-0.5">
                We strictly isolate all keys server-side inside your Cloud Run container. They are never transmitted, cached, or bundled into client code.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono flex items-center">
              <Settings className="w-4 h-4 text-slate-500 mr-1 shrink-0" />
              <span>How To Activate Gemini AI Strategist</span>
            </h4>
            
            <p className="text-slate-500">
              Your Google AI Studio preview workspace automatically routes your keys securely into development containers. Just follow these steps:
            </p>

            <ol className="space-y-2 text-slate-650 list-decimal pl-4">
              <li>
                <p className="font-semibold text-slate-800">Obtain a Free Token</p>
                <p className="text-slate-500 text-[11px] mt-0.5">
                  Go to <a href="https://aistudio.google.com" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">aistudio.google.com</a> and check/generate a Gemini API Key.
                </p>
              </li>
              <li>
                <p className="font-semibold text-slate-800">Add to Secrets Workspace</p>
                <p className="text-slate-500 text-[11px] mt-0.5">
                  Click the <strong>Secrets Panel</strong> (key icon) in the bottom-left of the AI Studio workspace view.
                </p>
              </li>
              <li>
                <p className="font-semibold text-slate-800">Match Environment Name</p>
                <p className="text-slate-500 text-[11px] mt-0.5">
                  Create a new secret named <code className="bg-slate-100 text-slate-700 px-1 py-0.5 rounded text-[10px] font-mono">GEMINI_API_KEY</code> and paste your token value there.
                </p>
              </li>
              <li>
                <p className="font-semibold text-slate-800">Restart Server</p>
                <p className="text-slate-500 text-[11px] mt-0.5">
                  Our system will restart automatically, link the configuration securely, and the header indicator will switch green to "Gemini AI Live".
                </p>
              </li>
            </ol>
          </div>

          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
            <span className="font-bold flex items-center text-slate-700 uppercase tracking-widest text-[10px] font-mono">
              <Terminal className="w-3.5 h-3.5 mr-1 text-slate-500" />
              Developer Sandboxed Scope
            </span>
            <p className="text-[11px] text-slate-500 leading-normal">
              If operating in client-fallback or offline mode, all scheduling and sleep algorithms operate natively using our robust, precompiled heuristic ruleset perfectly derived from the <em>Maximizing Study Time with Microlearning</em> manual.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-bold cursor-pointer transition-all"
          >
            Understood
          </button>
        </div>

      </div>
    </div>
  );
}
