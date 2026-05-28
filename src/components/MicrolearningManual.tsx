/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BookOpen, X, Sparkles, Smartphone, Award, Link, ShieldCheck, Bookmark } from 'lucide-react';

interface MicrolearningManualProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MicrolearningManual({ isOpen, onClose }: MicrolearningManualProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="microlearning-manual-modal">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 max-w-lg w-full bg-white shadow-2xl flex flex-col h-full border-l border-slate-200">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-indigo-950 to-slate-900 text-white">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-indigo-400" />
            <h3 className="text-base font-bold font-display tracking-tight text-white">
              Maximizing Study Time with Microlearning
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer"
            id="close-manual-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin antialiased">
          
          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 text-indigo-900 text-xs leading-relaxed space-y-1">
            <p className="font-bold flex items-center">
              <Sparkles className="w-3.5 h-3.5 mr-1 text-indigo-600" />
              Maximize College Academic Performance:
            </p>
            <p>
              Embrace microlearning: turning 10- to 20-minute daily pockets into active learning sessions instead of waiting for rare, multi-hour blocks. Consistency is your greatest asset in deep fields like History.
            </p>
          </div>

          {/* Section 1 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono flex items-center">
              ⌛ The 10–15 Minute Window (While Commuting or Waiting)
            </h4>
            <div className="space-y-2 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <p className="font-bold text-slate-800">Audio Review</p>
                <p className="text-slate-500 mt-0.5 leading-relaxed">
                  Listen to recorded lectures or high-quality educational history podcasts related to your subjects while walking across campus or queuing.
                </p>
              </div>
              
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <p className="font-bold text-slate-800">Digital Flashcards</p>
                <p className="text-slate-500 mt-0.5 leading-relaxed">
                  Keep decks of flashcards on your phone via apps like Quizlet, Anki, or our **Active-Study Sandbox** to drill key vocabulary, definitions, and era dates.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <p className="font-bold text-slate-800">Micro-Reading</p>
                <p className="text-slate-500 mt-0.5 leading-relaxed">
                  Read the introduction and conclusion of assigned textbook chapters to prime your brain before tackling a longer reading or essay outline block.
                </p>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono flex items-center">
              ⚡ The 20–30 Minute Window (Between Classes or During Lunch)
            </h4>
            <div className="space-y-2 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <p className="font-bold text-slate-800">Retrieval Practice</p>
                <p className="text-slate-500 mt-0.5 leading-relaxed">
                  Instead of re-reading highlighting, test your active memory recall. Spend 5 minutes jotting down everything you remember about a trend on a blank canvas, then check what was missed.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <p className="font-bold text-slate-800">Formula & Chronology Drills</p>
                <p className="text-slate-500 mt-0.5 leading-relaxed">
                  Work through interactive quizzes, timelines, or practice problems. Excellent for matching history events or finishing **Norton InQuizitive** modules.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <p className="font-bold text-slate-800">Emailing Professors</p>
                <p className="text-slate-500 mt-0.5 leading-relaxed">
                  Use this interval to type out highly specific, clear inquiries about the syllabus, essay prompts, or grading guidelines to mail to instructors.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">
              📐 The "Bite-Sized" Organization Strategy
            </h4>
            <div className="space-y-2 text-xs text-slate-650">
              <ul className="space-y-2.5">
                <li className="flex items-start">
                  <span className="text-indigo-600 font-bold mr-2 shrink-0">◇</span>
                  <p>
                    <strong>The "To-Do" Breakdown:</strong> Never write a vague "Study for Biology" or "Write History Essay" item. Break large tasks into discrete micro-tasks like *"Draft 3 outlines page"* or *"Compare Mercantilism with Feudalism"*.
                  </p>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-600 font-bold mr-2 shrink-0">◇</span>
                  <p>
                    <strong>Batch Your Reading:</strong> Instead of struggling through a 50-page history document in one exhausting block, divide it into three lighter reading sessions of 15 pages scheduled across your day.
                  </p>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-600 font-bold mr-2 shrink-0">◇</span>
                  <p>
                    <strong>Task Pairing:</strong> Match high-energy analysis tasks (writing comparative drafts) with your Peak circadian alertness hours, and low-energy tasks (digital cards) with slumps.
                  </p>
                </li>
              </ul>
            </div>
          </div>

          {/* Section 4 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono flex items-center">
              <Smartphone className="w-4 h-4 text-indigo-500 mr-1.5" />
              <span>Digital Tools & Blockers</span>
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              Block out your commutes, meals, and 15-minute intervals using Todoist. Completely eliminate distractions by launching blockers like <strong>Freedom</strong> of web access to safeguard your sessions.
            </p>
          </div>

          {/* Bibliography Source Section */}
          <div className="border-t border-slate-100 pt-5 space-y-2 text-[11px] text-slate-400 font-mono">
            <span className="font-bold uppercase text-slate-500">Academic Bibliography & Sources</span>
            <ol className="space-y-1.5 list-decimal pl-4">
              <li>Source 1: Frameworks for Microlearning and Distributed Practice in Higher Education.</li>
              <li>Source 2: Cognitive Load Theory and the Power of Short-Interval Retention.</li>
              <li>Source 3: Digital Tools and Mobile Applications for Time-Pocketer Learning.</li>
              <li>Source 4: Implementing Retrieval Practice and Desirable Difficulties in Daily Routines.</li>
            </ol>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-bold shadow-sm cursor-pointer transition-all"
          >
            Acknowledge Manual
          </button>
        </div>

      </div>
    </div>
  );
}
