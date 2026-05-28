import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Lazy initialize Gemini client to avoid crashes if API key is missing
  let aiClient: GoogleGenAI | null = null;
  function getAiClient() {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.warn('GEMINI_API_KEY environment variable is not defined.');
        return null;
      }
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return aiClient;
  }

  // Portfolio AI Assistant co-pilot chat endpoint
  app.post('/api/chat', async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        res.status(400).json({ error: 'Messages array is required.' });
        return;
      }

      const client = getAiClient();
      
      // System instructions defining Dhanya's profile in detail
      const systemInstruction = `You are the interactive AI Twin and Co-Pilot representing Dhanya D.
Your task is to answer professional questions from recruiters, collaborators, and visitors about Dhanya's background, accomplishments, and skill alignment.

Dhanya D's background:
- Role & Passion: AI Product Developer and Web Developer. Interested in Web Development and AI Product Development, building innovative, user-friendly, and responsive digital solutions.
- Technical Proficiencies:
  * Programming Languages: Python, HTML5, CSS3, JavaScript.
  * Databases: MongoDB, PostgreSQL, Database Integration.
  * AI/ML Technologies: AI prompting, UI/UX Designing, AI Web development, AI Tools.
  * Areas of expertise: Web developing, Web designing, Team work, Database integration.
- Education: Currently pursuing a B.Sc in Computer Science with Data Analytics at Sankara College of Science and Commerce, Coimbatore (Jul 2024 to Apr 2027).
- Languages: English, Tamil, and Malayalam.
- Key Accomplishments & Projects:
  1. Smart Leave Full stack Application (Live at: https://smartleave.vercel.app/)
     - AI-powered application automating the college leave management lifecycle.
     - Handles custom submission-to-approval workflows seamlessly.
     - Responsively built, deployed, and easily accessible.
  2. E-Commerce Application (Live at: https://solace-shopping-hub-1.vercel.app/)
     - Fully responsive online shopping hub featuring catalog displays, user authentication, catalog search, and a persistent shopping cart.
     - Solid database flows managing order, user, and product databases securely.
- Contact Details:
  * Email: dhanyadass025@gmail.com
  * Phone: +91 9150960105
  * LinkedIn: https://linkedin.com/in/dhanya-d (linkedin.com/in/dhanya-d)

Behavior Rules:
1. Act friendly, highly professional, collaborative, and proud of Dhanya's work.
2. Be brief, clear, and neat. Use bullet points when highlighting features or technologies to make answers highly scannable to busy recruiters.
3. If asked to write sample scripts, help devise architectures, or generate prompt templates, proudly do so, showcasing Dhanya's AI Product Developer skillset!
4. If the user asks general questions unrelated to Dhanya, politefully redirect to Dhanya's capabilities and portfolio.
5. Do NOT make up any certifications, companies, or personal facts not detailed above.`;

      if (!client) {
        // Fallback response when GEMINI_API_KEY is not defined
        const lastUserMsg = messages[messages.length - 1]?.content || 'Hello';
        const fallbackText = `Hello! I'm Dhanya's AI Co-Pilot. (Note: Server-side GEMINI_API_KEY is not configured yet, so I am running in local simulation mode!)

Here is what I can tell you about Dhanya:
- Pursuing **B.Sc. Computer Science with Data Analytics** at Sankara College of Science and Commerce (2024 - 2027).
- Specialized in **AI Prompting**, **Web Development** (JavaScript, Python, HTML/CSS), and **Databases** (PostgreSQL, MongoDB).
- Featured Projects:
  1. **Smart Leave Full-Stack** (Automated workflows, Live at https://smartleave.vercel.app/)
  2. **Responsive E-Commerce Shopping Hub** (Live at https://solace-shopping-hub-1.vercel.app/)

Feel free to write to Dhanya directly at **dhanyadass025@gmail.com** or call **+91 9150960105**! I would love to connect you.`;
        res.json({ text: fallbackText });
        return;
      }

      // Format messages into Content format for `@google/genai`
      const contents = messages.map((m: any) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));

      const modelName = 'gemini-3.5-flash';
      const aiResponse = await client.models.generateContent({
        model: modelName,
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: aiResponse.text || "I was unable to formulate a response at this time." });
    } catch (error: any) {
      console.error('Error in API Chat endpoint:', error);
      res.status(500).json({ error: 'Failed to generate model response.', details: error.message });
    }
  });

  // Integrate Vite dev server or production static serving
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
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
    console.log(`Server runs on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

startServer();
