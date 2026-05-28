/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ScheduleGrid, DayOfWeek, DAYS, HOURS_12, HistoryFlashcard, HistoryTopicPrompt } from './types';

// Let's create a realistic typical weekly schedule for a college student taking history
export const createInitialSchedule = (): ScheduleGrid => {
  const grid = {} as ScheduleGrid;

  DAYS.forEach(day => {
    grid[day] = {};
    HOURS_12.forEach(hour => {
      const hn = hour.hourNum;
      
      // Default Sleep times: mostly 11:00 pm to 7:00 am
      if (hn >= 23 || hn <= 7) {
        grid[day][hour.value] = 'Sleep';
      } 
      // Sane defaults for standard college life
      else if (day === 'Saturday' || day === 'Sunday') {
        if (hn >= 9 && hn <= 11) {
          grid[day][hour.value] = 'Open'; // Weekend morning reading
        } else if (hn === 12 || hn === 13) {
          grid[day][hour.value] = 'Mix'; // Lunch downtime
        } else if (hn >= 14 && hn <= 17) {
          grid[day][hour.value] = 'Open'; // High-quality afternoon study blocks
        } else if (hn >= 18 && hn <= 20) {
          grid[day][hour.value] = 'Busy'; // Evening social or rest
        } else {
          grid[day][hour.value] = 'Open'; // Free time study
        }
      } else {
        // Monday - Friday
        // 8 AM is transitioning/commute
        if (hn === 8) {
          grid[day][hour.value] = 'Mix'; // Commute (excellent for audio listening!)
        } 
        // 9 AM - 12 PM is classes/work (Busy)
        else if (hn >= 9 && hn <= 12) {
          grid[day][hour.value] = 'Busy';
        }
        // Lunch hour (Mix)
        else if (hn === 13) {
          grid[day][hour.value] = 'Mix'; // Quick flashcards/discussion check
        }
        // Early afternoon class/work (Busy)
        else if (hn >= 14 && hn <= 16) {
          grid[day][hour.value] = 'Busy';
        }
        // Late school commute & exercise (Mix)
        else if (hn === 17) {
          grid[day][hour.value] = 'Mix'; // Listening to recorded lecture walking home
        }
        // Focus Study Blocks (Open)
        else if (hn >= 18 && hn <= 20) {
          grid[day][hour.value] = 'Open'; // Golden focus windows for compare/contrast work
        }
        // Late Evening Wind-Down or Quick Prep (Mix)
        else if (hn === 21) {
          grid[day][hour.value] = 'Mix'; // Quick check of historical terms
        }
        else {
          grid[day][hour.value] = 'Busy'; // Dinners or high-alert social commitments
        }
      }
    });
  });

  return grid;
};

export const DEFAULT_FLASHCARDS: HistoryFlashcard[] = [
  {
    id: 'fc-1',
    term: 'Social Contract Theory',
    definition: 'An Enlightenment agreement where individuals surrender some freedoms to an authority in exchange for protection of their natural rights (Hobbes, Locke, Rousseau).',
    category: 'Concepts',
    era: '17th-18th Century'
  },
  {
    id: 'fc-2',
    term: 'Mercantilism',
    definition: 'Economic theory that empires should generate wealth by maximizing exports, restricting imports via tariffs, and accumulating gold; drove colonial expansion.',
    category: 'Historical Trends',
    era: '16th-18th Century'
  },
  {
    id: 'fc-3',
    term: 'Westphalian Sovereignty',
    definition: 'The principle of international law that each nation-state has exclusive sovereignty over its territory, established after the Peace of Westphalia in 1648.',
    category: 'Terms',
    era: '1648 (Early Modern Europe)'
  },
  {
    id: 'fc-4',
    term: 'Industrialization vs. Agrarianism',
    definition: 'The transition from an economy dominated by agriculture to one based on machine manufacturing, resulting in massive wage-labor urbanization and social stratification.',
    category: 'Historical Trends',
    era: '18th-19th Century'
  },
  {
    id: 'fc-5',
    term: 'Direct Democracy vs. Constitutional Republic',
    definition: 'Direct legislative participation by citizens (Athens) vs. representative systems bounded by written law protecting minority rights (Roman Republic influence on American framers).',
    category: 'Concepts',
    era: 'Classical to Modern Times'
  }
];

export const HISTORY_TOPIC_PROMPTS: HistoryTopicPrompt[] = [
  {
    id: 'tp-1',
    topic: 'Enlightenment Roots vs. Revolutionary Realities',
    type: 'Compare & Contrast',
    guidedPrompts: [
      'To what degree did the French Declaration of the Rights of Man reflect Locke’s vs. Rousseau’s social contracts?',
      'How did practical economic grievances (wheat shortages, estate system taxes) override abstract ideas during the Reign of Terror?',
      'Compare this shift with the intellectual moderation of the American Revolution.'
    ]
  },
  {
    id: 'tp-2',
    topic: 'Colonial Imperialism and Commodity Flows',
    type: 'Discussion Post',
    guidedPrompts: [
      'Focus Term: "Triangular Trade". What was the impact of Caribbean sugar cultivation on European manufacturing hubs?',
      'Draft a brief paragraph analyzing the correlation between chattel slavery labor density and corporate banking developments in Europe.',
      'Critique the mercantilist theory that colonial resource drain was a zero-sum game.'
    ]
  },
  {
    id: 'tp-3',
    topic: 'The Spread of the Black Death and Feudal Decay',
    type: 'Identify Significance',
    guidedPrompts: [
      'Analyze the demographic collapse in 14th-century Europe as a catalyst for peasant wage negotiation.',
      'How did the sudden labor shortage break the lord-vassal land-bound obligations (feudalism)?',
      'What are the contrasting impacts between Western Europe (labor liberalization) and Eastern Europe (second serfdom)?'
    ]
  }
];
