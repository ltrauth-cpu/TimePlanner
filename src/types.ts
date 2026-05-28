/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ScheduleValue = 'Sleep' | 'Busy' | 'Open' | 'Mix' | '';

export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export const DAYS: DayOfWeek[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday'
];

export const HOURS_12 = [
  { value: '8:00 am', hourNum: 8 },
  { value: '9:00 am', hourNum: 9 },
  { value: '10:00 am', hourNum: 10 },
  { value: '11:00 am', hourNum: 11 },
  { value: '12:00 pm', hourNum: 12 },
  { value: '1:00 pm', hourNum: 13 },
  { value: '2:00 pm', hourNum: 14 },
  { value: '3:00 pm', hourNum: 15 },
  { value: '4:00 pm', hourNum: 16 },
  { value: '5:00 pm', hourNum: 17 },
  { value: '6:00 pm', hourNum: 18 },
  { value: '7:00 pm', hourNum: 19 },
  { value: '8:00 pm', hourNum: 20 },
  { value: '9:00 pm', hourNum: 21 },
  { value: '10:00 pm', hourNum: 22 },
  { value: '11:00 pm', hourNum: 23 },
  { value: '12:00 am', hourNum: 0 },
  { value: '1:00 am', hourNum: 1 },
  { value: '2:00 am', hourNum: 2 },
  { value: '3:00 am', hourNum: 3 },
  { value: '4:00 am', hourNum: 4 },
  { value: '5:00 am', hourNum: 5 },
  { value: '6:00 am', hourNum: 6 },
  { value: '7:00 am', hourNum: 7 }
];

export interface ScheduleCell {
  day: DayOfWeek;
  hour: string; // e.g., '8:00 am'
  value: ScheduleValue;
}

export type ScheduleGrid = Record<DayOfWeek, Record<string, ScheduleValue>>;

export interface HistoryFlashcard {
  id: string;
  term: string;
  definition: string;
  category: 'Concepts' | 'Dates' | 'Terms' | 'Historical Trends';
  era?: string;
}

export interface HistoryTopicPrompt {
  id: string;
  topic: string;
  type: 'Discussion Post' | 'Compare & Contrast' | 'Identify Significance';
  guidedPrompts: string[];
}
