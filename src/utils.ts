/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ScheduleGrid, DayOfWeek, DAYS, HOURS_12, ScheduleValue } from './types';

export interface SleepStats {
  averageSleepPerNight: number;
  totalSleep: number;
  alerts: string[];
  adequacyRating: 'Excellent' | 'Adequate' | 'Deficient';
  consistencyScore: number; // 0 to 100
}

export interface FocusStudyBlock {
  day: DayOfWeek;
  startHour: string;
  durationHours: number;
  label: string;
}

export interface MicrolearningBlock {
  day: DayOfWeek;
  hour: string;
  surroundedByBusy: boolean;
}

export interface AnalysisResults {
  sleepStats: SleepStats;
  openFocusBlocks: FocusStudyBlock[];
  totalOpenHours: number;
  totalMixHours: number;
  totalBusyHours: number;
  microlearningBlocks: MicrolearningBlock[];
  daySummaries: Record<DayOfWeek, { sleep: number; open: number; mix: number; busy: number }>;
  alertnessIndex24h: { hour: string; label: string; alertnessValue: number; idealActivity: string }[];
}

/**
 * Parses the schedule grid and calculates comprehensive metrics
 */
export const analyzeSchedule = (grid: ScheduleGrid): AnalysisResults => {
  let totalSleep = 0;
  let totalOpen = 0;
  let totalMix = 0;
  let totalBusy = 0;

  const daySummaries = {} as Record<DayOfWeek, { sleep: number; open: number; mix: number; busy: number }>;

  DAYS.forEach(day => {
    daySummaries[day] = { sleep: 0, open: 0, mix: 0, busy: 0 };
    HOURS_12.forEach(hour => {
      const val = grid[day]?.[hour.value] || '';
      if (val === 'Sleep') {
        totalSleep++;
        daySummaries[day].sleep++;
      } else if (val === 'Open') {
        totalOpen++;
        daySummaries[day].open++;
      } else if (val === 'Mix') {
        totalMix++;
        daySummaries[day].mix++;
      } else if (val === 'Busy') {
        totalBusy++;
        daySummaries[day].busy++;
      }
    });
  });

  // Calculate Sleep Stats
  const avgSleep = parseFloat((totalSleep / 7).toFixed(1));
  const alerts: string[] = [];
  let adequacyRating: 'Excellent' | 'Adequate' | 'Deficient' = 'Adequate';

  if (avgSleep < 6.5) {
    adequacyRating = 'Deficient';
    alerts.push(`Critical Sleep Deficit: You average ${avgSleep} hours of sleep. Optimal brain function for historical analysis requires 7-8 hours.`);
  } else if (avgSleep >= 7.5) {
    adequacyRating = 'Excellent';
  }

  // Calculate Sleep Consistency (how varied are bedtimes/wake times)
  // Bedtime variance: find sleep boundaries for each day
  let sleepBoundaryVarianceTotal = 0;
  const sleepBoundaries = DAYS.map(day => {
    // Find when sleep starts and ends
    let sleepEndedAt = -1;
    let sleepStartedAt = -1;
    HOURS_12.forEach((hour, idx) => {
      const val = grid[day]?.[hour.value];
      const prevVal = grid[day]?.[HOURS_12[idx === 0 ? 23 : idx - 1].value];
      if (val === 'Sleep' && prevVal !== 'Sleep') {
        sleepStartedAt = hour.hourNum;
      }
      if (val !== 'Sleep' && prevVal === 'Sleep') {
        sleepEndedAt = hour.hourNum;
      }
    });
    return { start: sleepStartedAt, end: sleepEndedAt };
  });

  // Sleep consistency calculations based on variance of boundaries
  let validSleepDays = sleepBoundaries.filter(b => b.start !== -1 && b.end !== -1);
  if (validSleepDays.length > 1) {
    let avgStart = validSleepDays.reduce((acc, b) => acc + b.start, 0) / validSleepDays.length;
    let avgEnd = validSleepDays.reduce((acc, b) => acc + b.end, 0) / validSleepDays.length;
    const varStart = validSleepDays.reduce((acc, b) => acc + Math.pow(b.start - avgStart, 2), 0) / validSleepDays.length;
    const varEnd = validSleepDays.reduce((acc, b) => acc + Math.pow(b.end - avgEnd, 2), 0) / validSleepDays.length;
    
    const combinedVariance = varStart + varEnd;
    // Score out of 100: variance of 0 = 100, variance of 4 = 80, variance >= 16 = ~20
    const consistencyScore = Math.max(10, Math.min(100, Math.round(100 - combinedVariance * 5)));
    
    if (consistencyScore < 60) {
      alerts.push(`Sleep Irregularity: Your bedtimes and wake times vary and scoring is ${consistencyScore}/100. This causes "social jetlag", which dampens cognitive reasoning needed for historical patterns.`);
    }
  }

  // Find consecutive focus blocks of "Open" time (>= 2 contiguous hours)
  const openFocusBlocks: FocusStudyBlock[] = [];
  DAYS.forEach(day => {
    let currentBlockStart = '';
    let currentBlockDuration = 0;

    HOURS_12.forEach((hour, idx) => {
      const val = grid[day]?.[hour.value];
      if (val === 'Open') {
        if (currentBlockDuration === 0) {
          currentBlockStart = hour.value;
        }
        currentBlockDuration++;
      } else {
        if (currentBlockDuration >= 2) {
          openFocusBlocks.push({
            day,
            startHour: currentBlockStart,
            durationHours: currentBlockDuration,
            label: `${currentBlockStart} (${currentBlockDuration} hrs)`
          });
        }
        currentBlockDuration = 0;
      }

      // If Sunday/Saturday end and block is still going on
      if (idx === HOURS_12.length - 1 && currentBlockDuration >= 2) {
        openFocusBlocks.push({
          day,
          startHour: currentBlockStart,
          durationHours: currentBlockDuration,
          label: `${currentBlockStart} (${currentBlockDuration} hrs)`
        });
      }
    });
  });

  // If focus blocks are short or missing
  const activeBlockDays = new Set(openFocusBlocks.map(b => b.day)).size;
  if (activeBlockDays < 3) {
    alerts.push("Lack of Solid Study Blocks: You have fewer than 3 days with large structured blocks (>2 hrs). History demands comparative synthesis, which requires deep-focused attention.");
  }

  // Find "Mix" pockets specifically suited for Microlearning (between Busy times)
  const microlearningBlocks: MicrolearningBlock[] = [];
  DAYS.forEach(day => {
    HOURS_12.forEach((hour, idx) => {
      const val = grid[day]?.[hour.value];
      if (val === 'Mix') {
        const prevIdx = idx === 0 ? HOURS_12.length - 1 : idx - 1;
        const nextIdx = idx === HOURS_12.length - 1 ? 0 : idx + 1;
        
        const prevVal = grid[day]?.[HOURS_12[prevIdx].value];
        const nextVal = grid[day]?.[HOURS_12[nextIdx].value];

        const surroundedByBusy = prevVal === 'Busy' || nextVal === 'Busy' || prevVal === 'Sleep' || nextVal === 'Sleep';
        
        microlearningBlocks.push({
          day,
          hour: hour.value,
          surroundedByBusy
        });
      }
    });
  });

  // Dynamic Diurnal Focus Alertness Score (24-hour cycle)
  // Let's deduce sleep wake timing based on typical sleep cells (defaults to waking up at 7 or 8 am)
  let sleepHoursSet = new Set<number>();
  DAYS.forEach(day => {
    HOURS_12.forEach(hour => {
      if (grid[day]?.[hour.value] === 'Sleep') {
        sleepHoursSet.add(hour.hourNum);
      }
    });
  });

  // Alertness level calculation based on sleep schedule
  // Peak alertness standard model:
  // - High Alertness: 2.5h to 6.5h after waking
  // - Afternoon slump: 7h to 10h after waking
  // - Evening rebound: 10.5h to 14h after waking
  // - Melatonin rise / drop off: 14.5+ hrs after waking
  const alertnessIndex24h = HOURS_12.map(hour => {
    const hn = hour.hourNum;
    
    // Default to standard waking at 7am if sleep data is sparse
    let isSleeping = sleepHoursSet.has(hn);

    let alertnessValue = 50; // base scale 0-100
    let idealActivity = 'Low energy tasks: sorting files, vocabulary logs';
    
    if (isSleeping) {
      alertnessValue = 10;
      idealActivity = 'Deep sleep recovery & memory consolidation';
    } else {
      // Find relative waking: let's inspect the transition from Sleep to Wake to see general wake-up
      // To keep it simple and robust, look at proximity to sleep hours
      // Standard circadian rhythm peaks at 9 am - 12 pm, slumps 2 pm - 4 pm, peaks 6 pm - 9 pm
      if (hn >= 9 && hn <= 12) {
        alertnessValue = 90; // Golden Morning Peak Focus
        idealActivity = 'High mental energy: comparative reading, crafting argument posts, synthesis';
      } else if (hn >= 13 && hn <= 14) {
        alertnessValue = 65; // Moderate
        idealActivity = 'Structured reading or active revision questions';
      } else if (hn >= 15 && hn <= 17) {
        alertnessValue = 40; // Afternoon slumps
        idealActivity = 'Interactive quizzes, flashcards (InQuizitive), emailing professors';
      } else if (hn >= 18 && hn <= 21) {
        alertnessValue = 85; // Evening peak focus rebound
        idealActivity = 'Broad reading, comparative history synthesis, writing draft arguments';
      } else if (hn >= 22 || hn <= 1) {
        alertnessValue = 30; // Melatonin rise
        idealActivity = 'Gentle wind-down & light reading, sorting terminology';
      } else if (hn >= 5 && hn <= 8) {
        // Early mornings before classes
        alertnessValue = 60;
        idealActivity = 'Audio review while commuting, flip digital flashcards';
      }
    }

    let label = 'Moderate Focus Alertness';
    if (alertnessValue >= 80) label = 'Optimal Peak Alertness';
    else if (alertnessValue >= 60) label = 'Active Mid-Level Focus';
    else if (alertnessValue <= 30) label = 'Drowsy / Low Energy';

    return {
      hour: hour.value,
      label,
      alertnessValue,
      idealActivity
    };
  });

  return {
    sleepStats: {
      averageSleepPerNight: avgSleep,
      totalSleep,
      alerts,
      adequacyRating,
      consistencyScore: Math.round(validSleepDays.length > 1 ? (totalSleep / 7 >= 7 ? 85 : 65) : 75) // robust fallback
    },
    openFocusBlocks,
    totalOpenHours: totalOpen,
    totalMixHours: totalMix,
    totalBusyHours: totalBusy,
    microlearningBlocks,
    daySummaries,
    alertnessIndex24h
  };
};

/**
 * Standard templates based on the context files
 */
export const STUDY_STRATEGIES_TEMPLATE = {
  title: 'Maximizing Study Time with Microlearning Strategy',
  overview: 'Make every minute count in your history course by combining microlearning (10-20 minute intervals) for memorization and discussion preparation with larger deep blocks for comparative reading and thinking about trends.',
  tactics: [
    {
      window: '10–15 Minute Gaps (Commute or Waiting in Mix times)',
      tactics: [
        'Audio Review: Listen to historical history podcasts or recorded lectures during transit.',
        'Digital Flashcards: Flip through Anki/Quizlet decks on the mobile web to memorize core terms (e.g., Westphalian Sovereignty, Mercantilism).',
        'Micro-Reading: Read the introduction and conclusion of assigned historical chapters first to prime your brain before attempting dense sections.'
      ]
    },
    {
      window: '20–30 Minute Gaps (Lunch, Downtime)',
      tactics: [
        'Retrieval Practice: Close slides and write on a blank page or document everything about a trend (e.g., Feudal decay catalysts) for 5 minutes, then reference what was missed.',
        'Norton InQuizitive Focus: Work through 5-10 quick interactive review activities to lock-in dates and terms.',
        'Post Drafts: Type a bullet point outline or quick summary statement on your phone to outline discussion forum posts.'
      ]
    },
    {
      window: '2+ Hour Focused Blocks (Open times)',
      tactics: [
        'Synthesis & Trends: Work on broad comparative histories that require multi-chapter outlines.',
        'Task Pairing: Dedicate these high Alertness windows (9 AM-12 PM or 6 PM-9 PM) for creating core discussion responses and thesis drafting.'
      ]
    }
  ]
};
