/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar, ReferenceLine } from 'recharts';
import { AnalysisResults } from '../utils';
import { DAYS, DayOfWeek } from '../types';
import { Clock, TrendingUp, Info } from 'lucide-react';

interface FocusChartProps {
  analysis: AnalysisResults;
}

export default function FocusChart({ analysis }: FocusChartProps) {
  // 1. Prepare circadian curve data with student's schedule overlays
  // For each hour, count how many days a student marked as "Open" or "Mix"
  const chartData = analysis.alertnessIndex24h.map(item => {
    // Collect stats from all days for this hour
    return {
      hour: item.hour,
      alertness: item.alertnessValue,
      label: item.label,
      idealActivity: item.idealActivity,
    };
  });

  // 2. Prepare daily breakdown data representing hours available by day
  const dailyBreakdownData = DAYS.map(day => {
    const summary = analysis.daySummaries[day];
    return {
      day: day.substring(0, 3), // e.g. "Mon"
      Open: summary?.open || 0,
      Mix: summary?.mix || 0,
      Sleep: summary?.sleep || 0,
    };
  });

  // Custom tooltip for Circadian Alertness
  const CustomCircadianTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900 text-white p-3.5 rounded-xl border border-slate-700 shadow-xl max-w-xs text-xs font-sans">
          <p className="font-bold text-slate-200 text-sm flex items-center mb-1">
            <Clock className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
            <span>Hour: {data.hour}</span>
          </p>
          <div className="h-px bg-slate-800 my-1.5" />
          <p className="mb-1">
            <span className="text-indigo-300 font-semibold">Circadian Alertness:</span>{' '}
            <span className="font-bold text-white text-sm">{data.alertness}%</span>
          </p>
          <p className="mb-1.5 text-indigo-200 italic">"{data.label}"</p>
          <p className="text-slate-400 leading-relaxed bg-slate-950 p-2 rounded border border-slate-800">
            <strong className="text-amber-400 block text-[10px] uppercase font-mono tracking-wider mb-0.5">Recommended Tasks:</strong>
            {data.idealActivity}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="dashboard-trends-section">
      
      {/* 24-Hour Circadian Alertness Chart */}
      <div className="lg:col-span-7 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-bold font-display text-slate-900">24-Hour Circadian Alertness Focus Chart</h3>
          </div>
          <span className="px-2 py-0.5 text-[10px] bg-indigo-50 text-indigo-700 rounded-full font-semibold">
            Circadian Model
          </span>
        </div>
        
        <p className="text-xs text-slate-500 mb-6 font-sans">
          Graphs typical neuro-alertness cycles. Peak zones coincide with optimal complex historical analysis and reading sessions. Light slump zones fit microlearning modules.
        </p>

        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorAlertness" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis 
                dataKey="hour" 
                tick={{ fontSize: 9 }} 
                interval={2} 
                stroke="#64748b"
              />
              <YAxis 
                domain={[0, 100]} 
                tick={{ fontSize: 10 }} 
                stroke="#64748b"
                ticks={[0, 20, 40, 60, 80, 100]}
              />
              <Tooltip content={<CustomCircadianTooltip />} />
              <ReferenceLine y={80} stroke="#10b981" strokeDasharray="3 3" label={{ value: 'Peak Focus', fill: '#10b981', fontSize: 10, position: 'top' }} />
              <ReferenceLine y={40} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: 'Slump Threshold', fill: '#f59e0b', fontSize: 10, position: 'top' }} />
              <Area 
                type="monotone" 
                dataKey="alertness" 
                name="Alertness Level" 
                stroke="#4f46e5" 
                strokeWidth={2.5} 
                fillOpacity={1} 
                fill="url(#colorAlertness)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Legend annotation */}
        <div className="grid grid-cols-3 gap-2 mt-4 text-[10px] text-slate-500 text-center font-sans">
          <div className="p-2 rounded bg-emerald-50 border border-emerald-100 font-medium text-emerald-800">
            ⚡ &gt;80%: Peak Alertness for Reading & Contrasting
          </div>
          <div className="p-2 rounded bg-amber-50 border border-amber-100 font-medium text-amber-800">
            💡 40%-80%: Mid-Focus for Quizzing & Outline Drafting
          </div>
          <div className="p-2 rounded bg-rose-50 border border-rose-100 font-medium text-rose-800">
            🌙 &lt;40%: Down-State, Rest & Term Memorization
          </div>
        </div>
      </div>

      {/* Weekly Study Pathways Distribution */}
      <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-bold font-display text-slate-900">Weekly Study Style Footprint</h3>
            </div>
            <span className="px-2 py-0.5 text-[10px] bg-amber-50 text-amber-700 rounded-full font-semibold">
              Daily Hours
            </span>
          </div>
          <p className="text-xs text-slate-500 mb-6 font-sans">
            Compares "Open" (deep, intense blocks) vs. "Mix" (highly agile microlearning intervals) configured per day of the week.
          </p>

          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyBreakdownData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 10 }} allowDecimals={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '12px', border: 'none', fontSize: '11px', fontFamily: 'sans-serif' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11, fontFamily: 'sans-serif' }} />
                <Bar dataKey="Open" name="Open Study (Deep Chunks)" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Mix" name="Mix Study (Microlearning)" fill="#fbbf24" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Informative advice footnote */}
        <div className="mt-4 p-3 bg-indigo-50 text-indigo-900 text-xs rounded-xl flex items-start space-x-2 border border-indigo-100">
          <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
          <p className="leading-snug">
            <strong>Optimal Trend Guideline:</strong> Ensure you have at least <strong>9-12 total Mix hours</strong> distributed across your weekdays. This satisfies consistent term drills and discussion preparations without burnout.
          </p>
        </div>
      </div>

    </div>
  );
}
