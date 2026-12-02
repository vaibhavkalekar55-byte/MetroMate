import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const VALID_STATIONS = [
  { id: 'pcmc', name: 'PCMC', line: 'Purple', lat: 18.6279, lng: 73.8009 },
  { id: 'civil-court', name: 'Civil Court', line: 'Purple & Aqua Interchange', lat: 18.5314, lng: 73.8516 },
  { id: 'budhwar-peth', name: 'Budhwar Peth', line: 'Purple', lat: 18.5177, lng: 73.8567 },
  { id: 'mandai', name: 'Mandai', line: 'Purple', lat: 18.5105, lng: 73.8560 },
  { id: 'swargate', name: 'Swargate', line: 'Purple', lat: 18.5018, lng: 73.8636 },
  { id: 'vanaz', name: 'Vanaz', line: 'Aqua', lat: 18.5112, lng: 73.8077 },
  { id: 'garware-college', name: 'Garware College', line: 'Aqua', lat: 18.5150, lng: 73.8371 },
  { id: 'ramwadi', name: 'Ramwadi', line: 'Aqua', lat: 18.5567, lng: 73.9045 },
] as const;

const VALID_STATION_IDS = new Set<string>(VALID_STATIONS.map((s) => s.id));

function createGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function generateWithRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: unknown) {
      lastError = error;
      const msg = error instanceof Error ? error.message : String(error);
      const isTransient =
        msg.includes('503') ||
        msg.includes('500') ||
        msg.includes('UNAVAILABLE') ||
        msg.includes('ECONNRESET');
      if (!isTransient || attempt === maxRetries) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, 400 * Math.pow(2, attempt)));
    }
  }
  throw lastError;
}

const app = express();
app.use(express.json({ limit: '100kb' }));

app.post('/api/parse-trip', async (req, res) => {
  try {
    const rawQuery = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
    const uiLanguage =
      req.body?.uiLanguage === 'hi' || req.body?.uiLanguage === 'mr' ? req.body.uiLanguage : 'en';
    const currentOriginId =
      typeof req.body?.currentOriginId === 'string' && VALID_STATION_IDS.has(req.body.currentOriginId)
        ? req.body.currentOriginId
        : 'swargate';

    if (!rawQuery || rawQuery.length > 300) {
      res.status(400).json({
        error: 'Please enter a destination or short travel sentence (under 300 characters).',
      });
      return;
    }

    const ai = createGeminiClient();

    const stationCatalog = VALID_STATIONS.map(
      (s) => `- ${s.id}: ${s.name} (${s.line}, lat ${s.lat}, lng ${s.lng})`
    ).join('\n');

    const systemInstruction = `You are MetroMate's Pune Metro trip parser.
Understand commuter input in English, Hindi (Devanagari or Hinglish), and Marathi (Devanagari or Romanized Marathi such as "mala Hinjewadi la jaycha ahe", "mala 9:30 paryant Baner la pohochaycha ahe", "Swargate varun Ramwadi la jaycha ahe").

Available Pune Metro stations (ONLY pick station IDs from this exact list):
${stationCatalog}

Rules:
1. Extract destinationName cleanly in Title Case (e.g. "Hinjewadi Phase 1", "Viman Nagar", "Kothrud", "Swargate", "Baner").
2. Provide accurate approximate Pune coordinates (destinationLat between 18.42 and 18.68, destinationLng between 73.70 and 73.98).
3. Choose nearestExitStationId from the 8 valid station IDs above that is geographically closest and most practical for reaching the destination (e.g. Hinjewadi -> "pcmc", Kothrud/Baner -> "vanaz", FC Road/Deccan -> "garware-college", Viman Nagar/Kharadi/Airport -> "ramwadi", Shivajinagar/JM Road -> "civil-court", Laxmi Road/Tulshibaug -> "budhwar-peth" or "mandai", Katraj/Bibwewadi -> "swargate").
4. If the commuter explicitly mentions an origin/starting point, map it to originStationId from the 8 valid IDs. Otherwise return empty string "" for originStationId.
5. If an arrival time is mentioned (e.g. "9 baje", "by 6:30 pm", "sakaali 9:15", "18:00"), return it in 24-hour "HH:MM" format. Otherwise return empty string "".
6. If the commuter mentions weekend/Saturday/Sunday/Shanivar/Ravivar, set dayTypeHint to "weekend"; if weekday/Monday-Friday, set "weekday"; otherwise "".
7. Detect the commuter's input language: "en", "hi", or "mr" (Romanized Marathi like "mala ... jaycha ahe" is "mr"; Hinglish like "mujhe ... jana hai" is "hi").
8. Write friendlySummary as a crisp 1-sentence confirmation in language "${uiLanguage}" (or the detected language if natural), under 18 words.`;

    const response = await generateWithRetry(() =>
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Commuter input: "${rawQuery}"\nCurrent boarding station if none specified: ${currentOriginId}`,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              destinationName: {
                type: Type.STRING,
                description: 'Normalized Pune destination name in Title Case.',
              },
              destinationLat: {
                type: Type.NUMBER,
                description: 'Approximate latitude in Pune (18.42 to 18.68).',
              },
              destinationLng: {
                type: Type.NUMBER,
                description: 'Approximate longitude in Pune (73.70 to 73.98).',
              },
              nearestExitStationId: {
                type: Type.STRING,
                description: 'Closest valid Pune Metro station ID from the 8 stations.',
              },
              originStationId: {
                type: Type.STRING,
                description: 'Valid station ID if explicitly mentioned as origin, else empty string.',
              },
              arrivalTime: {
                type: Type.STRING,
                description: '24-hour HH:MM arrival time if mentioned, else empty string.',
              },
              dayTypeHint: {
                type: Type.STRING,
                description: '"weekday", "weekend", or empty string.',
              },
              detectedLanguage: {
                type: Type.STRING,
                description: '"en", "hi", or "mr".',
              },
              friendlySummary: {
                type: Type.STRING,
                description: 'Short 1-sentence localized confirmation under 18 words.',
              },
            },
            required: [
              'destinationName',
              'destinationLat',
              'destinationLng',
              'nearestExitStationId',
              'originStationId',
              'arrivalTime',
              'dayTypeHint',
              'detectedLanguage',
              'friendlySummary',
            ],
          },
        },
      })
    );

    const text = (response.text ?? '').trim();
    if (!text) {
      res.status(502).json({ error: 'Gemini returned an empty response. Please try again.' });
      return;
    }

    const parsed = JSON.parse(text);

    const nearestExitStationId = VALID_STATION_IDS.has(parsed.nearestExitStationId)
      ? parsed.nearestExitStationId
      : 'civil-court';

    const originStationId = VALID_STATION_IDS.has(parsed.originStationId)
      ? parsed.originStationId
      : null;

    const clampedLat =
      typeof parsed.destinationLat === 'number' && Number.isFinite(parsed.destinationLat)
        ? Math.min(18.68, Math.max(18.42, parsed.destinationLat))
        : VALID_STATIONS.find((s) => s.id === nearestExitStationId)?.lat ?? 18.5314;

    const clampedLng =
      typeof parsed.destinationLng === 'number' && Number.isFinite(parsed.destinationLng)
        ? Math.min(73.98, Math.max(73.70, parsed.destinationLng))
        : VALID_STATIONS.find((s) => s.id === nearestExitStationId)?.lng ?? 73.8516;

    const arrivalTime =
      typeof parsed.arrivalTime === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(parsed.arrivalTime)
        ? parsed.arrivalTime
        : null;

    const dayTypeHint =
      parsed.dayTypeHint === 'weekday' || parsed.dayTypeHint === 'weekend'
        ? parsed.dayTypeHint
        : null;

    const detectedLanguage =
      parsed.detectedLanguage === 'hi' || parsed.detectedLanguage === 'mr'
        ? parsed.detectedLanguage
        : 'en';

    res.json({
      destinationName:
        typeof parsed.destinationName === 'string' && parsed.destinationName.trim()
          ? parsed.destinationName.trim()
          : rawQuery,
      destinationLat: clampedLat,
      destinationLng: clampedLng,
      nearestExitStationId,
      originStationId,
      arrivalTime,
      dayTypeHint,
      detectedLanguage,
      friendlySummary:
        typeof parsed.friendlySummary === 'string' ? parsed.friendlySummary.trim() : '',
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unexpected server error';
    console.error('[/api/parse-trip] error:', message);

    if (message === 'GEMINI_API_KEY_MISSING') {
      res.status(503).json({
        error: 'Gemini API key is not configured. Add GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    if (message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID') || message.includes('403')) {
      res.status(403).json({
        error: 'Gemini API key was rejected. Please verify your API key in Settings > Secrets.',
      });
      return;
    }

    if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
      res.status(429).json({
        error: 'Gemini quota limit reached right now. Please wait a moment and try again.',
      });
      return;
    }

    res.status(500).json({
      error: 'Could not parse your trip with Gemini right now. Please try again.',
    });
  }
});

app.post('/api/landmark-directions', async (req, res) => {
  try {
    const stationId =
      typeof req.body?.stationId === 'string' && VALID_STATION_IDS.has(req.body.stationId)
        ? req.body.stationId
        : 'vanaz';
    const exitGate =
      req.body?.exitGate === 'Exit 1' ||
      req.body?.exitGate === 'Exit 2' ||
      req.body?.exitGate === 'Exit 3'
        ? req.body.exitGate
        : 'Exit 2';
    const destinationName =
      typeof req.body?.destinationName === 'string'
        ? req.body.destinationName.trim().slice(0, 120)
        : '';
    const language =
      req.body?.language === 'hi' || req.body?.language === 'mr' ? req.body.language : 'en';
    const standardSteps: string[] = Array.isArray(req.body?.standardSteps)
      ? req.body.standardSteps
          .filter((s: unknown): s is string => typeof s === 'string' && s.trim().length > 0)
          .slice(0, 6)
      : [];

    if (!destinationName) {
      res.status(400).json({ error: 'Destination name is required.' });
      return;
    }

    const stationObj = VALID_STATIONS.find((s) => s.id === stationId) ?? VALID_STATIONS[0];
    const ai = createGeminiClient();

    const langLabel =
      language === 'mr'
        ? 'natural spoken Marathi in Devanagari script (the way Pune locals guide someone on the street)'
        : language === 'hi'
          ? 'natural spoken Hindi in Devanagari script (friendly local Pune commuter tone)'
          : 'natural conversational Indian English (the way Pune locals give directions)';

    const systemInstruction = `You are MetroMate's Pune Landmark Navigator.
Convert standard street-name walking steps from a Pune Metro station exit into warm, hyper-local landmark directions the way Pune residents actually give them — referencing everyday landmarks like chai stalls, chowks, petrol pumps, banks, medical stores, bus depots, and temple corners instead of dry compass headings or obscure lane numbers.

Language requirement: Write all instructions and summaryParagraph in ${langLabel}.
Keep summaryParagraph concise (2 short sentences, max 45 words), starting with the chosen station exit (e.g. "Take ${exitGate}...").
Return 4 clear sequential steps.`;

    const promptText = `Metro Station: ${stationObj.name} (${stationObj.line})
Selected Exit: ${exitGate}
Destination: ${destinationName}
Standard map steps to convert into local landmark instructions:
${standardSteps.length > 0 ? standardSteps.map((s, idx) => `${idx + 1}. ${s}`).join('\n') : `1. Exit ${stationObj.name} via ${exitGate}.\n2. Head along the main feeder road toward ${destinationName}.\n3. Cross the junction signal and continue straight.\n4. Arrive at ${destinationName}.`}`;

    const response = await generateWithRetry(() =>
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: promptText,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summaryParagraph: {
                type: Type.STRING,
                description:
                  'A warm 1-2 sentence local landmark walking instruction starting from the chosen exit.',
              },
              walkMinutes: {
                type: Type.INTEGER,
                description: 'Estimated walking time in minutes (between 3 and 25).',
              },
              steps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    landmark: {
                      type: Type.STRING,
                      description: 'Short recognizable landmark anchor (e.g. Chai stall at Vanaz Chowk).',
                    },
                    instruction: {
                      type: Type.STRING,
                      description: 'Actionable walking step using that landmark.',
                    },
                    distanceNote: {
                      type: Type.STRING,
                      description: 'Short distance/time cue (e.g. 120 m · 2 min).',
                    },
                  },
                  required: ['landmark', 'instruction', 'distanceNote'],
                },
              },
            },
            required: ['summaryParagraph', 'walkMinutes', 'steps'],
          },
        },
      })
    );

    const text = (response.text ?? '').trim();
    if (!text) {
      res.status(502).json({ error: 'Empty landmark response from Gemini.' });
      return;
    }

    const parsed = JSON.parse(text);
    const steps = Array.isArray(parsed.steps)
      ? parsed.steps.slice(0, 5).map((s: Record<string, unknown>) => ({
          landmark: typeof s.landmark === 'string' ? s.landmark : 'Local Landmark',
          instruction: typeof s.instruction === 'string' ? s.instruction : '',
          distanceNote: typeof s.distanceNote === 'string' ? s.distanceNote : '100 m',
        }))
      : [];

    res.json({
      stationId,
      exitGate,
      destinationName,
      language,
      summaryParagraph:
        typeof parsed.summaryParagraph === 'string' ? parsed.summaryParagraph.trim() : '',
      walkMinutes:
        typeof parsed.walkMinutes === 'number' && Number.isFinite(parsed.walkMinutes)
          ? Math.max(3, Math.min(25, Math.round(parsed.walkMinutes)))
          : 7,
      steps,
      source: 'gemini',
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unexpected server error';
    console.error('[/api/landmark-directions] error:', message);
    if (message === 'GEMINI_API_KEY_MISSING') {
      res.status(503).json({
        error: 'Gemini API key is not configured. Using offline landmark guide.',
      });
      return;
    }
    res.status(500).json({
      error: 'Could not reach Gemini Landmark Navigator right now.',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MetroMate server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
