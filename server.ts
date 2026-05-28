/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const aiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (aiKey) {
  ai = new GoogleGenAI({
    apiKey: aiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// REST API for checking API capability status
app.get('/api/status', (req: Request, res: Response) => {
  res.json({
    hasApiKey: !!aiKey,
    message: aiKey 
      ? 'Gemini API is active and ready on the server.' 
      : 'Using local analytical engine. To unlock personalized AI recommendations, add an API key in Settings > Secrets.'
  });
});

// AI analysis route
app.post('/api/analyze', async (req: Request, res: Response) => {
  try {
    const { scheduleSummary, stats } = req.body;
    
    if (!ai) {
      return res.status(200).json({
        isMock: true,
        markdown: `### 📝 Local Scheduler Report (AI Connection Pending)
        
Your schedule has been successfully calculated below using our local focus engine. **To activate bespoke cognitive analysis, please configure your \`GEMINI_API_KEY\` inside the Settings panel.**

#### 📊 Core Schedule Metrics:
* **Average Sleep**: ${stats?.averageSleepPerNight || 0} Hours/Night (${stats?.adequacyRating || 'Adequate'})
* **Active Reading Focus blocks ("Open" times)**: ${stats?.totalOpenHours || 0} Hours total per week
* **Ambient Multi-task Blocks ("Mix" times)**: ${stats?.totalMixHours || 0} Hours total per week
* **Occupied blocks ("Busy" times)**: ${stats?.totalBusyHours || 0} Hours per week

---

### 🏛️ Tailored Study Plan for History Students:
Based on **Maximizing Study Time with Microlearning**:

1. **Leverage the 10-15 Minute "Mix" Windows (Commutes / Gaps)**:
   * **Vocabulary Drill**: Memorize history terms like *Westphalian Sovereignty* or *Mercantilism* with flashcard apps.
   * **Audio Prep**: Listen to podcasts (like *The Rest is History* or recorded lectures) during your **Mix** hours.

2. **Utilize 20-30 Minute Downtimes (Between classes, lunch joints)**:
   * **Active Retrieval**: Test your recollection of historical trends by scribbling memory outlines on a notepad.
   * **Interactive Reinforcement**: Complete *Norton InQuizitive* or self-quizzing modules to lock in factual dates.

3. **Deploy the 2+ Hour "Open" blocks for Historical Trends**:
   * Use high-alertness focus times (mornings/evenings) to tackle **Compare and Contrast** assignments.
   * Do not "study" passively; break tasks into atomic goals such as *"Draft thesis paragraphs"* rather than generic *"Read history chapter"*.`
      });
    }

    const systemInstruction = `You are an elite academic counselor specializing in college-level cognitive pacing, scheduling optimization, and history study workflows. 
    You craft custom-tailored, laser-focused academic schedule plans using the principles of "Maximizing Study Time with Microlearning".
    
    Focus on these three key requirements from the course manual:
    1. ADEQUATE SLEEP: College students need 7-9 hours of consistent, restorative sleep. Flag irregular sleeping patterns or sleep deficits (< 7h) as major obstacles to high-level historical analysis, explanation of causation, and comparison.
    2. "OPEN" TIMES: Broad, uninterrupted study chunks. Highlight that these blocks must be dedicated to cognitively exhausting tasks: complex historical reading, comparative analysis between eras, outlining essays, and synthesis of trends.
    3. "MIX" TIMES: Short, flexible periods. Highlight these for active recall, listening to recorded lectures/podcasts while transitioning, flipping digital flashcards, answering Norton InQuizitive questions, and prepping discussion forum posts.
    
    HISTORICAL CONTEXT SPECIFICS:
    The student is taking a rigorous History course which demands:
    - Frequent brief posts (discussion boards).
    - Memorizing specific terminologies and matching dates.
    - Comparing and contrasting events, analyzing long-term historical trends.
    
    MAXIMIZING STUDY TIME FILE CONTENT SUMMARY TO INTEGRATE:
    - The 10-15 Minute Window (While Commuting/Waiting): Audio Review (lectures/podcasts), Digital Flashcards (Quizlet/Anki), Micro-Reading (intro/conclusions to prime brain).
    - The 20-30 Minute Window (Lunch/Between classes): Retrieval Practice (write everything remembered on blank sheet, test yourself), Formula or chronological drills, drafting emails to professors.
    - Bite-sized Organization: No vague "study history" to-do items; write atomized items instead (e.g., "Draft 3 thesis arguments", "Compare Westphalian Sovereignty with Feudalism"). Batch reading tasks.
    - Task-Pairing: High energy (writing, trend outlining) during Peak Alertness, low energy (sorting cards, organizing files) during slumps.
    
    Structure your response into 4 beautifully formatted Markdown sections:
    1. 📊 SCHEDULE COGNITIVE HEALTH & SLEEP ASSESSMENT: Clear, visual-friendly scorecard and concise critique of their sleep quality and consistency. Focus on how it affects sleep-induced memory consolidation (vital for dates and historical names).
    2. 🏛️ HISTORY WORKFLOW STRATEGY MATRIX (OPEN vs MIX): A gorgeous, structured comparison table or clear bullet list detailing exactly what specific historical tasks should be paired with their identified "Open" blocks vs "Mix" blocks. Define how to prep "frequent brief posts" and terms in small slots, saving big essays for "Open" blocks.
    3. ⚡ HOUR-BY-HOUR ALERTNESS OVERLAY (CIRCADIAN ANALYSIS): Give them concrete hourly windows (e.g., "Your peak focus is 9 AM - 12 PM - use this for dense comparative trends reading. Your 3 PM-5 PM slump is perfect for quick Norton InQuizitive quizzes").
    4. 💡 THE 2-MINUTE MICRO-LIST TO START NOW: Scannable, bite-sized tasks tailored for this specific student's schedule. Use enthusiastic, precise, scholarly language.`;

    const userPrompt = `Here is the student's current weekly schedule summary:
    Total hours scheduled per category:
    - Sleep times: ${stats?.totalSleep || 0} hours total (Avg: ${stats?.averageSleepPerNight || 0} hr/night, Consistency Score: ${stats?.consistencyScore || 0}/100)
    - Focused Active Studying ("Open" Blocks): ${stats?.totalOpenHours || 0} hours total
    - Ambient/Microlearning ("Mix" Blocks): ${stats?.totalMixHours || 0} hours total
    - Occupied hours ("Busy" Blocks): ${stats?.totalBusyHours || 0} hours total
    
    Key schedule details:
    ${JSON.stringify(scheduleSummary, null, 2)}
    
    Please study their sleep patterns, focus slots, and active multitasking gaps. Write a pristine, academically stellar, and encouraging Microlearning study strategies plan. Make sure to embed the required course materials, history terms, and Norton InQuizitive guidelines natively into their custom study prescription.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    res.status(200).json({
      isMock: false,
      markdown: response.text
    });

  } catch (err: any) {
    console.error('Error in /api/analyze:', err);
    res.status(500).json({ error: 'Failed to generate AI strategy report: ' + err.message });
  }
});

// Vite server development mode initialization
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
