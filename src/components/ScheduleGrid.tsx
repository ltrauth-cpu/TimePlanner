/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { ScheduleGrid as GridType, ScheduleValue, DAYS, HOURS_12, DayOfWeek } from '../types';
import { Sparkles, Trash2, RotateCcw, Paintbrush, Award, Moon, Eye, Zap, HelpCircle, Calendar } from 'lucide-react';

interface ScheduleGridProps {
  grid: GridType;
  onChange: (newGrid: GridType) => void;
  onReset: () => void;
}

export default function ScheduleGrid({ grid, onChange, onReset }: ScheduleGridProps) {
  // Paint brush state
  const [selectedBrush, setSelectedBrush] = useState<ScheduleValue>('Open');
  const [isMouseDown, setIsMouseDown] = useState(false);
  const dragStartValRef = useRef<ScheduleValue | null>(null);

  // Map option types to styles and emoji icons
  const optionsMap: Record<Exclude<ScheduleValue, ''>, { label: string; color: string; hoverColor: string; bgClass: string; borderClass: string; iconClass: string; desc: string }> = {
    'Sleep': { 
      label: 'Sleep', 
      color: 'bg-indigo-600', 
      hoverColor: 'bg-indigo-700', 
      bgClass: 'bg-indigo-50 hover:bg-indigo-100 text-indigo-900 font-medium', 
      borderClass: 'border-indigo-200',
      iconClass: 'text-indigo-500', 
      desc: 'Adequate consistent recovery block (Target 7-9 hr/night)'
    },
    'Busy': { 
      label: 'Busy', 
      color: 'bg-slate-400', 
      hoverColor: 'bg-slate-500', 
      bgClass: 'bg-slate-100 hover:bg-slate-150 text-slate-700', 
      borderClass: 'border-slate-300',
      iconClass: 'text-slate-500', 
      desc: 'Classes, work, commutes, or chores with no mental space'
    },
    'Open': { 
      label: 'Open', 
      color: 'bg-emerald-500', 
      hoverColor: 'bg-emerald-600', 
      bgClass: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-950 font-semibold', 
      borderClass: 'border-emerald-200',
      iconClass: 'text-emerald-600', 
      desc: 'Peak Alertness study windows: complex textbook analysis/writing'
    },
    'Mix': { 
      label: 'Mix', 
      color: 'bg-amber-500', 
      hoverColor: 'bg-amber-600', 
      bgClass: 'bg-amber-50 hover:bg-amber-100 text-amber-950 font-medium', 
      borderClass: 'border-amber-200',
      iconClass: 'text-amber-600', 
      desc: 'Active microlearning slots: audio lectures, digital cards, quiz modules'
    }
  };

  const setCell = (day: DayOfWeek, hourStr: string, value: ScheduleValue) => {
    const updated = { ...grid };
    if (!updated[day]) updated[day] = {};
    updated[day][hourStr] = value;
    onChange(updated);
  };

  const handleCellMouseDown = (day: DayOfWeek, hourStr: string) => {
    setIsMouseDown(true);
    setCell(day, hourStr, selectedBrush);
  };

  const handleCellMouseEnter = (day: DayOfWeek, hourStr: string) => {
    if (isMouseDown) {
      setCell(day, hourStr, selectedBrush);
    }
  };

  const handleMouseUpGlobal = () => {
    setIsMouseDown(false);
  };

  React.useEffect(() => {
    window.addEventListener('mouseup', handleMouseUpGlobal);
    return () => {
      window.removeEventListener('mouseup', handleMouseUpGlobal);
    };
  }, []);

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear your current schedule? This will make all cells empty.')) {
      const cleared = {} as GridType;
      DAYS.forEach(day => {
        cleared[day] = {};
        HOURS_12.forEach(hour => {
          cleared[day][hour.value] = '';
        });
      });
      onChange(cleared);
    }
  };

  // Helper to color/align cells beautifully
  const getCellClasses = (day: DayOfWeek, hourStr: string) => {
    const val = grid[day]?.[hourStr];
    if (val && optionsMap[val]) {
      return `${optionsMap[val].bgClass} border-${val.toLowerCase()}-200`;
    }
    return 'bg-white hover:bg-slate-50 text-slate-300 border-slate-200';
  };

  // Counts for summary tags
  const getCounts = () => {
    let s = 0, b = 0, o = 0, m = 0;
    DAYS.forEach(day => {
      HOURS_12.forEach(hour => {
        const val = grid[day]?.[hour.value];
        if (val === 'Sleep') s++;
        else if (val === 'Busy') b++;
        else if (val === 'Open') o++;
        else if (val === 'Mix') m++;
      });
    });
    return { Sleep: s, Busy: b, Open: o, Mix: m };
  };

  const counts = getCounts();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6" id="planner-section-root">
      
      {/* Header controls inside the card */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold font-display text-slate-900 flex items-center space-x-2">
            <Calendar className="w-5.5 h-5.5 text-indigo-600" />
            <span>Weekly Pacing Scheduler</span>
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Build your typical weekly hourly footprint. Complete blank blocks to refine recommendations.
          </p>
        </div>

        {/* Action controllers */}
        <div className="flex flex-wrap items-center gap-2">
          <button 
            type="button"
            onClick={onReset}
            className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all border border-slate-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Load Scholar Default</span>
          </button>
          
          <button 
            type="button"
            onClick={handleClearAll}
            className="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all border border-rose-100"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Grid</span>
          </button>
        </div>
      </div>

      {/* Interactive Brush Painter Tool */}
      <div className="bg-slate-50 rounded-xl p-4 my-6 border border-slate-200/60">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center mb-3">
          <Paintbrush className="w-4 h-4 text-indigo-500 mr-1.5" />
          <span>Active Paint Brush (Choose a type, then click & drag over grid below)</span>
        </label>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {(['Open', 'Mix', 'Sleep', 'Busy'] as Exclude<ScheduleValue, ''>[]).map(type => {
            const isSelected = selectedBrush === type;
            const opt = optionsMap[type];
            return (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedBrush(type)}
                className={`py-2 px-3 rounded-xl border flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 ${
                  isSelected 
                    ? 'ring-2 ring-indigo-600 ring-offset-2 scale-[1.03] shadow-sm ' + opt.color + ' text-white' 
                    : 'bg-white hover:bg-slate-100 text-slate-800'
                }`}
              >
                <div className="flex items-center space-x-1.5 font-bold text-sm">
                  {type === 'Sleep' && <Moon className="w-4 h-4" />}
                  {type === 'Open' && <Zap className="w-4 h-4" />}
                  {type === 'Mix' && <Sparkles className="w-4 h-4" />}
                  {type === 'Busy' && <Eye className="w-4 h-4" />}
                  <span>{opt.label}</span>
                </div>
                <span className={`text-[10px] mt-1 ${isSelected ? 'text-indigo-100' : 'text-slate-400'}`}>
                  {counts[type]} hrs ({Math.round(counts[type] / 1.68)}%)
                </span>
                <span className="hidden md:block text-[9px] mt-1 text-center opacity-70 line-clamp-1 max-w-[150px]">
                  {opt.desc}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setSelectedBrush('')}
            className={`py-2 px-3 rounded-xl border flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 ${
              selectedBrush === '' 
                ? 'ring-2 ring-indigo-400 ring-offset-2 scale-[1.03] bg-slate-700 text-white border-slate-800' 
                : 'bg-white hover:bg-slate-100 text-slate-800'
            }`}
          >
            <div className="flex items-center space-x-1.5 font-bold text-sm">
              <span className="block w-2.5 h-2.5 border-2 border-slate-300 rounded" />
              <span>Clear</span>
            </div>
            <span className={`text-[10px] mt-1 ${selectedBrush === '' ? 'text-slate-200' : 'text-slate-400'}`}>
              Empty block
            </span>
          </button>
        </div>
      </div>

      {/* Core Time-Block Matrix View */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 scrollbar-thin">
        <table className="w-full text-left border-collapse min-w-[850px]" id="schedule-pacing-grid-table">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200">
              <th className="sticky left-0 z-10 bg-slate-100 p-2 text-xs font-bold uppercase tracking-wider text-slate-500 w-[110px] text-center border-r border-slate-200">
                Hour
              </th>
              {DAYS.map(day => (
                <th key={day} className="p-3 text-xs font-bold uppercase tracking-wider text-slate-700 text-center border-r border-slate-200 last:border-r-0">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HOURS_12.map((hour, rIdx) => {
              // Highlight hours to make reading/tracking easier. (e.g. 12:00 PM, 5:00 PM shifts)
              const hourLabel = hour.value;
              return (
                <tr 
                  key={hour.value} 
                  className={`border-b border-indigo-50/60 last:border-b-0 hover:bg-slate-55/40 ${
                    rIdx % 2 === 0 ? 'bg-slate-50/20' : 'bg-white'
                  }`}
                >
                  {/* Sticky hour column */}
                  <td className="sticky left-0 z-10 bg-slate-50/95 font-mono p-2 text-xs font-semibold text-slate-600 text-center select-none border-r border-slate-200/80 shadow-[2px_0_4px_rgba(0,0,0,0.02)]">
                    {hourLabel}
                  </td>
                  
                  {/* Daily cells */}
                  {DAYS.map(day => {
                    const cellVal = grid[day]?.[hourLabel] || '';
                    const cellClass = getCellClasses(day, hourLabel);
                    
                    return (
                      <td
                        key={`${day}-${hourLabel}`}
                        onMouseDown={() => handleCellMouseDown(day, hourLabel)}
                        onMouseEnter={() => handleCellMouseEnter(day, hourLabel)}
                        className={`p-1.5 border-r border-slate-100 text-center transition-all cell-transition cursor-crosshair select-none last:border-r-0 h-10 min-w-[100px] ${cellClass}`}
                        title={`${day} @ ${hourLabel}: ${cellVal || 'Empty'}`}
                      >
                        <div className="flex flex-col items-center justify-center h-full">
                          {cellVal === 'Sleep' && (
                            <span className="text-xs flex items-center space-x-1 font-bold">
                              <span>🌙</span>
                              <span className="hidden sm:inline">Sleep</span>
                            </span>
                          )}
                          {cellVal === 'Busy' && (
                            <span className="text-xs flex items-center space-x-1 text-slate-600">
                              <span>🔒</span>
                              <span className="hidden sm:inline">Busy</span>
                            </span>
                          )}
                          {cellVal === 'Open' && (
                            <span className="text-xs flex items-center space-x-1 text-emerald-800 font-extrabold text-[11px]">
                              <span>⚡</span>
                              <span>Open Block</span>
                            </span>
                          )}
                          {cellVal === 'Mix' && (
                            <span className="text-xs flex items-center space-x-1 text-amber-800 font-bold text-[11px]">
                              <span>💡</span>
                              <span>Mix/Micro</span>
                            </span>
                          )}
                          {cellVal === '' && (
                            <span className="text-[10px] text-slate-350 italic opacity-40 hover:opacity-100">
                              (blank)
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Grid instruction reminder footnote */}
      <div className="mt-4 p-3 bg-slate-50 border border-slate-205 rounded-xl flex items-start space-x-2 text-[11px] text-slate-500">
        <HelpCircle className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
        <div>
          <strong>Painting Tip:</strong> Tap one of the five pill brushes at the top, then press your mouse key down on a starting hour-block and slide your mouse down or across headers to instantly batch-assign blocks. Perfect for setting a whole day of sleep or block classes in seconds!
        </div>
      </div>

    </div>
  );
}
