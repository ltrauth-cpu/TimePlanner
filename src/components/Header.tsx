/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Sparkles, Calendar, BookOpen, Clock, Settings, HelpCircle, FileText } from 'lucide-react';

interface HeaderProps {
  onShowHelp: () => void;
  onOpenSecretsGuide: () => void;
}

export default function Header({ onShowHelp, onOpenSecretsGuide }: HeaderProps) {
  const [apiStatus, setApiStatus] = useState<{ hasApiKey: boolean; message: string }>({
    hasApiKey: false,
    message: 'Loading API connection status...'
  });

  useEffect(() => {
    fetch('/api/status')
      .then(res => res.json())
      .then(data => setApiStatus(data))
      .catch((err) => {
        console.warn('API status check error:', err);
        setApiStatus({
          hasApiKey: false,
          message: 'Express Backend offline. Operating in client-fallback mode safely.'
        });
      });
  }, []);

  return (
    <header className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-md border-b border-indigo-900/40">
      <div className="max-w-7xl mx-auto px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-600/20 rounded-xl border border-indigo-500/20 shadow-inner">
              <BookOpen className="w-8 h-8 text-indigo-400" id="header-logo-icon" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono tracking-widest text-indigo-400 uppercase font-semibold">Microlearning Pacing Studio</span>
                <span className="px-2 py-0.5 text-[10px] bg-indigo-500/10 text-indigo-300 rounded-full font-mono border border-indigo-500/20">v1.2</span>
              </div>
              <h1 className="text-2xl font-bold font-display tracking-tight text-white mt-0.5">
                Clio Chrono: History Schedule & Study Strategist
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 md:self-end">
            <button
              onClick={onShowHelp}
              id="help-btn"
              className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700/80 rounded-lg transition-all flex items-center space-x-1.5 border border-slate-700"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Microlearning Manual</span>
            </button>

            <div className="px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-800 rounded-lg border border-slate-700 flex items-center space-x-2">
              <span className={`w-2 h-2 rounded-full ${apiStatus.hasApiKey ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
              <span className="truncate max-w-[200px] text-[11px] font-mono">
                {apiStatus.hasApiKey ? 'Gemini AI Live' : 'Local Analysis Engine'}
              </span>
              {!apiStatus.hasApiKey && (
                <button 
                  onClick={onOpenSecretsGuide}
                  className="text-xs text-indigo-400 hover:text-indigo-300 underline pl-1 hover:underline cursor-pointer"
                  title="How to configure your API Key"
                >
                  Configure Key
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Quick Instructions Banner */}
        <div className="bg-indigo-950/40 border border-indigo-500/20 rounded-xl p-4 mt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-4xl">
              <strong>Instructions:</strong> Use the schedule grid below to map out your weekly patterns. 
              Click or drag over hours to define when you are <strong>🌙 Sleeping</strong>, <strong>🔒 Busy</strong> (job/class), 
              <strong>⚡ Open</strong> (uninterrupted study block), or traveling/waiting (<strong>💡 Mix</strong> - ideal for microlearning!). 
              We will analyze your sleep consistency, study alignment, and design customized learning strategies.
            </p>
          </div>
          <div className="flex space-x-2 text-[11px] font-mono text-indigo-300 self-stretch sm:self-auto justify-end">
            <div className="flex items-center space-x-1">
              <span className="w-2 h-2 rounded bg-indigo-500" />
              <span>Open (Active Study)</span>
            </div>
            <div className="flex items-center space-x-1 pl-2">
              <span className="w-2 h-2 rounded bg-amber-500" />
              <span>Mix (Microlearning)</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
