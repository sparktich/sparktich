/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini AI client to prevent startup failures if API key is not yet present
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey === '') {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// ==========================================
// API ROUTE: AI Color Recommendation
// ==========================================
app.post('/api/color-recommendation', async (req, res) => {
  const { prompt, family } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Description prompt is required' });
  }

  const ai = getAiClient();
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `You are an expert interior designer and color therapist for Sparktich Paints. 
Generate a professional paint color palette for a room described as: "${prompt}". 
${family ? `Try to skew or align the palette with the color family: "${family}".` : ''}

You MUST return your response as a valid JSON object matching this schema:
{
  "themeName": "String (elegant, custom named theme)",
  "vibeDescription": "String (warm, professional, description of the psychological mood)",
  "primaryColor": { "hex": "String (valid Hex color e.g. #0A3D91)", "name": "String", "rationale": "String" },
  "secondaryColor": { "hex": "String (valid Hex)", "name": "String", "rationale": "String" },
  "accentColor": { "hex": "String (valid Hex)", "name": "String", "rationale": "String" },
  "supportingNeutrals": [
    { "hex": "String (valid Hex)", "name": "String", "rationale": "String" },
    { "hex": "String (valid Hex)", "name": "String", "rationale": "String" }
  ]
}`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              themeName: { type: Type.STRING },
              vibeDescription: { type: Type.STRING },
              primaryColor: {
                type: Type.OBJECT,
                properties: {
                  hex: { type: Type.STRING },
                  name: { type: Type.STRING },
                  rationale: { type: Type.STRING }
                },
                required: ['hex', 'name', 'rationale']
              },
              secondaryColor: {
                type: Type.OBJECT,
                properties: {
                  hex: { type: Type.STRING },
                  name: { type: Type.STRING },
                  rationale: { type: Type.STRING }
                },
                required: ['hex', 'name', 'rationale']
              },
              accentColor: {
                type: Type.OBJECT,
                properties: {
                  hex: { type: Type.STRING },
                  name: { type: Type.STRING },
                  rationale: { type: Type.STRING }
                },
                required: ['hex', 'name', 'rationale']
              },
              supportingNeutrals: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    hex: { type: Type.STRING },
                    name: { type: Type.STRING },
                    rationale: { type: Type.STRING }
                  },
                  required: ['hex', 'name', 'rationale']
                }
              }
            },
            required: ['themeName', 'vibeDescription', 'primaryColor', 'secondaryColor', 'accentColor', 'supportingNeutrals']
          }
        }
      });

      const text = response.text;
      if (text) {
        const jsonResult = JSON.parse(text.trim());
        return res.json(jsonResult);
      }
    } catch (err: any) {
      console.error('Gemini API Error, falling back to local recommendation rules:', err.message);
    }
  }

  // FALLBACK: Rules-based local intelligent recommendation if API key is missing or throws error
  const fallbackThemes = [
    {
      themeName: 'Coastal Haven',
      vibeDescription: 'Brings the crisp freshness of sea air and warm coastal sand inside, promoting peaceful relaxation and mental clarity.',
      primaryColor: { hex: '#42A5F5', name: 'Symphony Sky', rationale: 'Evokes the expansive ceiling of a sunny seaside sky.' },
      secondaryColor: { hex: '#E3F2FD', name: 'Whispering Wind', rationale: 'Softest breeze tone for primary walls to maximize natural light.' },
      accentColor: { hex: '#FF7A00', name: 'Coral Sunset', rationale: 'A pop of warm coral energy on a single statement shelf or pillar.' },
      supportingNeutrals: [
        { hex: '#F9F6F0', name: 'Alabaster White', rationale: 'Warm sand tone for high-contrast ceilings and trim work.' },
        { hex: '#CFD8DC', name: 'Pebble Gray', rationale: 'Grounds the flooring or primary millwork with natural stone colors.' }
      ]
    },
    {
      themeName: 'Organic Sanctuary',
      vibeDescription: 'A biophilic palette that connects indoor spaces with elements of dense foliage and wet stone to lower cortisol.',
      primaryColor: { hex: '#1B5E20', name: 'Emerald Canopy', rationale: 'Establishes a deep, forest-like focus wall that holds the room.' },
      secondaryColor: { hex: '#C8E6C9', name: 'Soft Sage', rationale: 'Light reflecting green for side walls that creates depth.' },
      accentColor: { hex: '#FDD835', name: 'Sprouted Dandelion', rationale: 'Cheerful yellow highlight for dynamic joy.' },
      supportingNeutrals: [
        { hex: '#ECEFF1', name: 'Slate Cloud', rationale: 'Clean limestone gray for modern contrast on ceilings.' },
        { hex: '#3E2723', name: 'Espresso Bark', rationale: 'Deep timber tone for window sashes and wood baseboards.' }
      ]
    },
    {
      themeName: 'Midnight Velvet',
      vibeDescription: 'A moody, highly elegant theme designed for media rooms, master suites, or high-end executive lounges.',
      primaryColor: { hex: '#0D47A1', name: 'Deep Abyss Navy', rationale: 'Velvety dark depth that makes walls appear to recede.' },
      secondaryColor: { hex: '#880E4F', name: 'Cabernet Royale', rationale: 'Luxurious burgundy for velvet drapes and alcoves.' },
      accentColor: { hex: '#FF7A00', name: 'Sparktich Copper', rationale: 'Metallic-feeling copper highlight to catch lamplight.' },
      supportingNeutrals: [
        { hex: '#CFD8DC', name: 'Silver Ash', rationale: 'Refined neutral gray that balances the rich navy saturation.' },
        { hex: '#F9F6F0', name: 'Cotton Frost', rationale: 'High-contrast clean bone color for crisp door frames.' }
      ]
    }
  ];

  // Pick a theme based on some keywords or random
  let selected = fallbackThemes[0];
  const query = prompt.toLowerCase();
  if (query.includes('forest') || query.includes('green') || query.includes('nature') || query.includes('plant') || query.includes('garden')) {
    selected = fallbackThemes[1];
  } else if (query.includes('dark') || query.includes('moody') || query.includes('office') || query.includes('luxury') || query.includes('night') || query.includes('navy')) {
    selected = fallbackThemes[2];
  }

  res.json({
    ...selected,
    isLocalFallback: true,
    message: 'Sparktich Local AI recommendation engine initialized.'
  });
});

// ==========================================
// API ROUTE: Paint Technical Assistant & Calculator
// ==========================================
app.post('/api/estimator', async (req, res) => {
  const { area, roomType, condition, productCategory } = req.body;

  if (!area || isNaN(Number(area))) {
    return res.status(400).json({ error: 'Valid area in square feet is required' });
  }

  const sqft = Number(area);
  const ai = getAiClient();

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `You are a Senior Paint Application Engineer at Sparktich Paints. 
Provide expert, structured technical painting advice for the following job:
- Surface Area: ${sqft} sq.ft
- Room/Project Type: ${roomType || 'General'}
- Wall Condition: ${condition || 'Standard pre-painted wall'}
- Desired Paint Class: ${productCategory || 'Interior Emulsion'}

Recommend precise coat requirements, primer specifications, surface preparation steps, and paint quantity calculations. Keep the tone professional, direct, and authoritative. Return the advice in standard HTML paragraphs or lists (no markdown code blocks, just pure readable HTML layout with <h4>, <p>, and <ul> tags).`
      });

      const adviceHtml = response.text || 'Advice unavailable.';
      return res.json({ adviceHtml });
    } catch (err: any) {
      console.error('Gemini API Estimator Error, using local estimator logic:', err.message);
    }
  }

  // FALLBACK: Local expert rule system
  const paintNeeded = Math.ceil(sqft / 130); // 130 sqft/L is average 2-coat coverage
  const primerNeeded = Math.ceil(sqft / 200); // 1-coat primer is 200 sqft/L
  const puttyNeeded = Math.ceil(sqft / 35); // Putty is 35 sqft/kg

  const adviceHtml = `
    <h4>Sparktich Paints Application Plan (${roomType || 'Standard'} Project)</h4>
    <p>For a painting area of <strong>${sqft} sq.ft</strong> with walls in <strong>${condition || 'Standard'}</strong> condition, here is your curated professional application specification:</p>
    <ul>
      <li><strong>Recommended Paint Quantity:</strong> ~${paintNeeded} Liters of Sparktich Premium Finish (assuming 2 coats for perfect saturation).</li>
      <li><strong>Recommended Primer Base:</strong> ~${primerNeeded} Liters of Sparktich Acrylic Primer (1 coat required to bind surface chalk and secure adhesion).</li>
      <li><strong>Wall Putty Requirement:</strong> ~${puttyNeeded} kg of Sparktich White Cement Putty (only for uneven patches or new plaster to fill micro-crevices).</li>
    </ul>
    <h4>Crucial Surface Preparation Steps:</h4>
    <ol>
      <li><strong>Sanding:</strong> Scrape off peeling paint using a wire brush or paint scraper. Sand surface with 180-grit sandpaper and wipe away micro-dust.</li>
      <li><strong>Algae Treatment (If Exterior):</strong> Wash any mold or black fungus with 10% bleach solution, rinse thoroughly, and let dry for 24 hours.</li>
      <li><strong>Priming:</strong> Apply 1 coat of Sparktich primer diluted with 15% clean water. Let dry for 4-6 hours before applying the topcoat paints.</li>
    </ol>
  `;

  res.json({ adviceHtml, isLocalFallback: true });
});

// ==========================================
// API ROUTE: Mock Portal Authentication
// ==========================================
app.post('/api/portal/login', (req, res) => {
  const { username, password, portalType } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  // Demo accounts
  if (portalType === 'dealer') {
    if (username.toLowerCase().includes('dealer') && password === 'sparktich123') {
      return res.json({
        success: true,
        token: 'mock-dealer-jwt-token-xyz',
        profile: {
          id: 'dealer-779',
          companyName: 'Apex Coatings Distributors Inc.',
          email: username,
          creditLimit: 50000,
          balance: 12450,
          orders: [
            { id: 'ORD-9910', date: '2026-06-25', total: 4200, status: 'Processing', items: [{ productName: 'Royale Silk Plastic Emulsion (16L)', qty: 10, total: 3700 }, { productName: 'Premium Interior Primer Sealer (16L)', qty: 2, total: 500 }] },
            { id: 'ORD-9844', date: '2026-05-14', total: 8900, status: 'Delivered', items: [{ productName: 'Weather Shield Protection (16L)', qty: 20, total: 8900 }] }
          ],
          inventory: [
            { productName: 'Sparktich Royale Silk Plastic Emulsion (4L)', stock: 45, minStock: 20 },
            { productName: 'Sparktich Weather Shield Protection (16L)', stock: 8, minStock: 15 },
            { productName: 'Sparktich AquaShield Elastomeric Waterproofing (16L)', stock: 12, minStock: 10 },
            { productName: 'Sparktich Acrylic Wall Putty (20kg)', stock: 60, minStock: 30 }
          ]
        }
      });
    }
    return res.status(401).json({ error: 'Invalid dealer credentials. Try username: "dealer@sparktich.com" and password: "sparktich123"' });
  } else {
    // Customer Portal Login
    if (username.toLowerCase().includes('customer') && password === 'customer123') {
      return res.json({
        success: true,
        token: 'mock-customer-jwt-token-abc',
        profile: {
          name: 'Sarah Peterson',
          email: username,
          phone: '+1 (415) 555-0822',
          wishlist: ['sparktich-royale-luxury', 'sparktich-aquashield-rubber'],
          savedColors: ['#0A3D91', '#F9F6F0', '#1B5E20'],
          orders: [
            { id: 'ORD-4022', date: '2026-06-12', total: 367.5, status: 'Delivered', items: [{ productName: 'Royale Silk Plastic Emulsion (4L)', qty: 4, total: 296 }, { productName: 'AquaShield Elastomeric Waterproofing (4L)', qty: 1, total: 71.5 }] }
          ]
        }
      });
    }
    return res.status(401).json({ error: 'Invalid customer credentials. Try username: "customer@sparktich.com" and password: "customer123"' });
  }
});

// ==========================================
// API ROUTE: Career Applications
// ==========================================
app.post('/api/careers/apply', (req, res) => {
  const { name, email, jobId, jobTitle, summary, resumeName } = req.body;
  if (!name || !email || !jobId) {
    return res.status(400).json({ error: 'Name, email, and Job ID are required' });
  }

  // Simulating database storage
  res.json({
    success: true,
    message: `Application for "${jobTitle}" successfully logged in Sparktich Recruitment Engine.`,
    applicationId: `APP-${Math.floor(100000 + Math.random() * 900000)}`
  });
});

// ==========================================
// VITE OR STATIC SERVING MIDDLEWARE
// ==========================================
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sparktich Paints Enterprise server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
