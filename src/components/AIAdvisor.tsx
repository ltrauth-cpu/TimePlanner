/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnalysisResults, STUDY_STRATEGIES_TEMPLATE } from '../utils';
import { Sparkles, Brain, Award, AlertTriangle, ListChecks, Radio, Loader2, RefreshCw, FileText, CheckCircle } from 'lucide-react';

interface AIAdvisorProps {
  analysis: AnalysisResults;
  scheduleSummary: Record<string, string>;
}

export default function AIAdvisor({ analysis, scheduleSummary }: AIAdvisorProps) {
  const [aiReport, setAiReport] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [errorVal, setErrorVal] = useState<string>('');

  const triggerAIAnalysis = async () => {
    setLoading(true);
    setErrorVal('');
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          scheduleSummary,
          stats: {
            averageSleepPerNight: analysis.sleepStats.averageSleepPerNight,
            adequacyRating: analysis.sleepStats.adequacyRating,
            consistencyScore: analysis.sleepStats.consistencyScore,
            totalSleep: analysis.sleepStats.totalSleep,
            totalOpenHours: analysis.totalOpenHours,
            totalMixHours: analysis.totalMixHours,
            totalBusyHours: analysis.totalBusyHours
          }
        })
      });

      if (!response.ok) {
        throw new Error('API request failed to produce report. Try resetting your configuration.');
      }

      const data = await response.json();
      setAiReport(data.markdown || '');
    } catch (err: any) {
      console.error(err);
      setErrorVal(err.message || 'Unable to establish server connection.');
    } finally {
      setLoading(false);
    }
  };

  // Convert pure markdown hashes or bullets to elegant Tailwind-styled fragments
  const renderStyledMarkdown = (text: string) => {
    if (!text) return null;
    return text.split('\n').map((line, idx) => {
      const trimmedLine = line.trim();
      
      // Headers
      if (trimmedLine.startsWith('####')) {
        return <h5 key={idx} className="text-xs font-bold uppercase tracking-wide text-indigo-700 mt-4 mb-2">{trimmedLine.replace('####', '').trim()}</h5>;
      }
      if (trimmedLine.startsWith('###')) {
        return <h4 key={idx} className="text-sm font-bold tracking-tight text-slate-800 mt-5 mb-2.5 border-b border-slate-100 pb-1 flex items-center">{trimmedLine.replace('###', '').trim()}</h4>;
      }
      if (trimmedLine.startsWith('##')) {
        return <h3 key={idx} className="text-base font-extrabold text-indigo-950 mt-6 mb-3 flex items-center space-x-2">{trimmedLine.replace('##', '').trim()}</h3>;
      }
      if (trimmedLine.startsWith('#')) {
        return <h2 key={idx} className="text-lg font-extrabold text-indigo-950 tracking-tight mt-6 mb-4">{trimmedLine.replace('#', '').trim()}</h2>;
      }
      
      // Bullets
      if (trimmedLine.startsWith('*') || trimmedLine.startsWith('-')) {
        const bulletText = trimmedLine.substring(1).trim();
        // Highlight bold portions
        const parts = bulletText.split('**');
        return (
          <li key={idx} className="ml-5 list-disc text-xs text-slate-600 leading-relaxed mb-1.5 home-bullet-item">
            {parts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="text-slate-900 font-bold">{part}</strong> : part)}
          </li>
        );
      }

      // Divider
      if (trimmedLine === '---') {
        return <div key={idx} className="h-px bg-slate-200/80 my-5" />;
      }

      // Empty space
      if (trimmedLine === '') {
        return <div key={idx} className="h-2" />;
      }

      // Regular paragraph
      const parts = line.split('**');
      return (
        <p key={idx} className="text-xs text-slate-600 leading-relaxed font-sans mb-2 select-text">
          {parts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="text-slate-800 font-bold">{part}</strong> : part)}
        </p>
      );
    });
  };

  return (
    <div className="space-y-6" id="advisor-section-root">
      
      {/* 1. Alerts & Sleep Health Flags Card */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="text-base font-extrabold text-slate-900 font-display flex items-center space-x-2 mb-4 border-b border-slate-100 pb-3">
          <Brain className="w-5 h-5 text-indigo-600" />
          <span>Biometric & Schedule Health Insights</span>
        </h3>

        {/* Cognitive Metric Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          {/* Average Sleep */}
          <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-150">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">🌙 Sleep Adequacy</span>
            <div className="flex items-baseline space-x-1.5 mt-2">
              <span className="text-2xl font-extrabold font-display text-slate-850">
                {analysis.sleepStats.averageSleepPerNight} hrs
              </span>
              <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                analysis.sleepStats.adequacyRating === 'Excellent' 
                  ? 'bg-emerald-100 text-emerald-800' 
                  : analysis.sleepStats.adequacyRating === 'Adequate' 
                    ? 'bg-indigo-150 text-indigo-800' 
                    : 'bg-rose-100 text-rose-800'
              }`}>
                {analysis.sleepStats.adequacyRating}
              </span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Recommended target is 7-9 hours per night.</p>
          </div>

          {/* Sleep consistency */}
          <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-150">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">📉 Sleep Consistency</span>
            <div className="flex items-baseline space-x-1.5 mt-2">
              <span className="text-2xl font-extrabold font-display text-slate-850">
                {analysis.sleepStats.consistencyScore}/100
              </span>
              <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded font-mono">
                Stable
              </span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Tracks start/wake time variance.</p>
          </div>

          {/* Active Study Efficiency vs Micro */}
          <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-150">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">⚡ Open vs Mix Balance</span>
            <div className="flex items-baseline space-x-2 mt-2">
              <span className="text-lg font-bold text-emerald-700">{analysis.totalOpenHours}h <span className="text-[10px] text-slate-400">Open</span></span>
              <span className="text-xs text-slate-350">|</span>
              <span className="text-lg font-bold text-amber-600">{analysis.totalMixHours}h <span className="text-[10px] text-slate-400">Mix</span></span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Balanced chunks prevent sensory overload.</p>
          </div>
        </div>

        {/* Schedule alerts list */}
        {analysis.sleepStats.alerts.length > 0 ? (
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wide flex items-center">
              <AlertTriangle className="w-4 h-4 text-amber-600 mr-1.5 shrink-0" />
              <span>Attitudinal Warnings to Keep in Mind:</span>
            </h4>
            <div className="space-y-2">
              {analysis.sleepStats.alerts.map((alert, i) => (
                <div key={i} className="p-3 bg-amber-50 rounded-xl border border-amber-100 flex items-start space-x-2.5 text-xs text-amber-900 leading-relaxed font-sans">
                  <span className="text-amber-600 shrink-0 select-none">⚠</span>
                  <p>{alert}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center space-x-2.5 text-xs text-emerald-900 leading-relaxed font-sans">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <p><strong>Excellent Chronobiology Balance!</strong> Your sleep average is healthy, ensuring solid cognitive consolidation of those names, dates, and historical trends overnight.</p>
          </div>
        )}
      </div>

      {/* 2. Personalized Strategic AI Action Counselor Plan */}
      <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800 p-6 text-white" id="advisor-output-card">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-indigo-900/60 pb-5">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="p-1 px-2.5 bg-indigo-500/15 rounded-full border border-indigo-500/20 text-indigo-400 text-[10px] font-mono uppercase tracking-wider font-semibold">
                AI Optimization Module
              </div>
            </div>
            <h3 className="text-lg font-bold font-display text-white">Chronobiology Cognitive Study Plan</h3>
          </div>

          <button
            onClick={triggerAIAnalysis}
            disabled={loading}
            className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 disabled:from-slate-700 disabled:to-slate-850 hover:shadow-lg disabled:cursor-not-allowed text-white font-bold text-xs rounded-xl shadow transition-all duration-300 flex items-center space-x-2 shrink-0 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Generating Strategy...</span>
              </>
            ) : (
              <>
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{aiReport ? 'Re-Optimize Pacing Model' : 'Request Gemini Study Blueprint'}</span>
              </>
            )}
          </button>
        </div>

        {/* Advisor Report Content Container */}
        <div className="mt-6">
          {errorVal && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/25 rounded-xl text-rose-400 text-xs text-center">
              🚫 {errorVal} (Fallback Report is rendered below)
            </div>
          )}

          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center space-y-4">
              <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
              <div className="text-center space-y-2">
                <p className="text-sm font-semibold tracking-wide text-indigo-300 animate-pulse font-mono">
                  Synthesizing sleep coordinates and comparative history targets...
                </p>
                <div className="flex flex-col space-y-1.5 max-w-sm font-mono text-[10px] text-slate-500">
                  <span>&gt; checking 10-minute "transit study" gaps index...</span>
                  <span>&gt; matching peak alertness with "Open" blocks...</span>
                  <span>&gt; formatting custom microlearning checklist...</span>
                </div>
              </div>
            </div>
          ) : aiReport ? (
            <div className="bg-slate-950/80 p-5 rounded-xl border border-indigo-950/40 text-slate-300 max-h-[700px] overflow-y-auto antialiased pr-4">
              {renderStyledMarkdown(aiReport)}
            </div>
          ) : (
            <div>
              {/* Default Interactive Manual Panel inside Advisor block */}
              <div className="bg-slate-950/50 p-5 rounded-xl border border-slate-800 text-slate-400 text-xs leading-relaxed space-y-5">
                <div className="flex items-center space-x-3 text-white">
                  <FileText className="w-6 h-6 text-indigo-400" />
                  <div>
                    <h4 className="font-bold text-sm tracking-tight">{STUDY_STRATEGIES_TEMPLATE.title}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">{STUDY_STRATEGIES_TEMPLATE.overview}</p>
                  </div>
                </div>

                <div className="h-px bg-slate-800 my-4" />

                <div className="space-y-4">
                  {STUDY_STRATEGIES_TEMPLATE.tactics.map((tGroup, gIdx) => (
                    <div key={gIdx} className="space-y-1.5 p-3.5 bg-slate-950 border border-slate-900 rounded-xl">
                      <h5 className="font-semibold text-xs text-indigo-400 uppercase tracking-wider font-mono">
                        🎯 {tGroup.window}
                      </h5>
                      <ul className="space-y-1 pl-1 font-sans text-[11px] text-slate-300">
                        {tGroup.tactics.map((item, iIdx) => (
                          <li key={iIdx} className="list-disc ml-4 leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="text-center pt-3 text-[11px] text-indigo-300 font-mono">
                  ✨ Press the <strong className="text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20">Request Gemini Study Blueprint</strong> button above to construct a bespoke, circadian-mapped calendar!
                </div>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
