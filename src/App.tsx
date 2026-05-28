/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import ScheduleGrid from './components/ScheduleGrid';
import FocusChart from './components/FocusChart';
import AIAdvisor from './components/AIAdvisor';
import MicrolearningManual from './components/MicrolearningManual';
import SecretsGuide from './components/SecretsGuide';
import { ScheduleGrid as GridType, DAYS, HOURS_12 } from './types';
import { createInitialSchedule } from './defaultData';
import { analyzeSchedule } from './utils';
import { Clock, HelpCircle, FileText, CheckSquare, Award, AlertCircle, Sparkles, BookOpen, Layers } from 'lucide-react';

export default function App() {
  const [schedule, setSchedule] = useState<GridType>(() => {
    const saved = localStorage.getItem('clio-chrono-weekly-schedule-v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.warn('Failed parsing saved schedule, reverting to default.');
      }
    }
    return createInitialSchedule();
  });

  const [isManualOpen, setIsManualOpen] = useState(false);
  const [isSecretsOpen, setIsSecretsOpen] = useState(false);

  // Auto-persist schedule updates
  useEffect(() => {
    localStorage.setItem('clio-chrono-weekly-schedule-v1', JSON.stringify(schedule));
  }, [schedule]);

  // Derive all calculations in real-time
  const analysis = useMemo(() => {
    return analyzeSchedule(schedule);
  }, [schedule]);

  // Compile a dense summary of daily hours to pass to Gemini API
  const scheduleSummaryText = useMemo(() => {
    const summary: Record<string, string> = {};
    DAYS.forEach(day => {
      const sleep: string[] = [];
      const open: string[] = [];
      const mix: string[] = [];
      HOURS_12.forEach(hour => {
        const val = schedule[day]?.[hour.value];
        if (val === 'Sleep') sleep.push(hour.value);
        else if (val === 'Open') open.push(hour.value);
        else if (val === 'Mix') mix.push(hour.value);
      });
      summary[day] = `🌙 Sleep: ${sleep.length}h [${sleep.join(', ') || 'none'}], ⚡ Open Focus blocks: ${open.length}h [${open.join(', ') || 'none'}], 💡 Mix/Microlearning slots: ${mix.length}h [${mix.join(', ') || 'none'}]`;
    });
    return summary;
  }, [schedule]);

  const handleResetToDefault = () => {
    if (window.confirm('Reset schedule to standard college student recommended default?')) {
      const newSched = createInitialSchedule();
      setSchedule(newSched);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between" id="clio-chrono-app">
      
      {/* 1. Header & Status Indicators */}
      <Header 
        onShowHelp={() => setIsManualOpen(true)}
        onOpenSecretsGuide={() => setIsSecretsOpen(true)}
      />

      {/* 2. Main Dashboard Panel Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-10">
        
        {/* Row 1: Quick Scorecard Header */}
        <section className="bg-gradient-to-br from-indigo-50/70 to-blue-50/30 border border-indigo-100 p-6 rounded-2xl shadow-inner flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-lg font-bold font-display text-indigo-950 flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-indigo-600 animate-pulse" />
              <span>Study Power Ratio</span>
            </h3>
            <p className="text-xs text-indigo-900/80 leading-relaxed font-sans max-w-2xl">
              We weigh your <strong>Open study sessions</strong> (for compare & contrast essays and identifying trends) 
              against your <strong>Mix slots</strong> (for audio review, digital flashcards, and self-quizzing) 
              to maximize retention and minimize study exhaustion.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex flex-wrap gap-3 shrink-0">
            <div className="px-4 py-3 bg-white border border-indigo-100 rounded-xl text-center min-w-[100px] shadow-sm">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Open Blocks</span>
              <span className="block text-xl font-black text-emerald-600">{analysis.totalOpenHours}h</span>
            </div>
            <div className="px-4 py-3 bg-white border border-indigo-100 rounded-xl text-center min-w-[100px] shadow-sm">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Mix slots</span>
              <span className="block text-xl font-black text-amber-500">{analysis.totalMixHours}h</span>
            </div>
            <div className="px-4 py-3 bg-white border border-indigo-100 rounded-xl text-center min-w-[100px] shadow-sm">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Sleep Total</span>
              <span className="block text-xl font-black text-indigo-600">{analysis.sleepStats.totalSleep}h</span>
            </div>
          </div>
        </section>

        {/* Row 2: Visual Focus Windows & Sleep Assessment Charts */}
        <section className="space-y-3" id="visual-trends-block">
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-indigo-600" />
            <h3 className="font-display font-bold text-slate-900 tracking-tight text-lg">Visual Trends & Circadian Alertness</h3>
          </div>
          <FocusChart analysis={analysis} />
        </section>

        {/* Row 3: Double Panel Column block (Scheduler Grid Left / AI Strategy Right) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="scheduler-advisor-container">
          
          {/* Scheduling Grid Builder Panel */}
          <div className="lg:col-span-7 space-y-4">
            <ScheduleGrid 
              grid={schedule}
              onChange={setSchedule}
              onReset={handleResetToDefault}
            />
          </div>

          {/* AI Strategy Advisor Panel */}
          <div className="lg:col-span-5">
            <AIAdvisor 
              analysis={analysis}
              scheduleSummary={scheduleSummaryText}
            />
          </div>

        </section>

      </main>

      {/* 3. Global Drawer Modals */}
      <MicrolearningManual 
        isOpen={isManualOpen}
        onClose={() => setIsManualOpen(false)}
      />

      <SecretsGuide 
        isOpen={isSecretsOpen}
        onClose={() => setIsSecretsOpen(false)}
      />

      {/* 4. Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-6 text-xs text-center font-sans mt-16 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <p>
            Clio Chrono: Balanced Schedule Builder & Cognitive History Companion
          </p>
          <div className="flex items-center justify-center space-x-3 text-[11px] text-slate-600">
            <span>Powered by Gemini 3.5 Flash</span>
            <span>•</span>
            <span>Local Microlearning Core</span>
            <span>•</span>
            <span>Responsive Recharts Visualization</span>
          </div>
          <p className="text-[10px] text-slate-700 mt-2">
            Based on clinical recommendations from &quot;Maximizing Study Time with Microlearning&quot;. All research copyrights honored.
          </p>
        </div>
      </footer>

    </div>
  );
}
