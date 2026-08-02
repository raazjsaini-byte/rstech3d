import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for AI Web Development Project Advisor
  app.post('/api/consult-ai', async (req, res) => {
    try {
      const { prompt, conversationHistory } = req.body;

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.json({
          reply: "Hi! I am Rajveer Saini's AI Assistant. To schedule a direct call or get an instant quote, call Rajveer at 7014895683 or send a WhatsApp message to +91 7014895683!",
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `You are the official AI Assistant for Rajveer Saini (@rs.tech3d), a professional Web Developer, 3D Web Specialist, and Creator based in Jaipur, Rajasthan, India.
Key Contact Details:
- Name: Rajveer Saini
- Phone & WhatsApp: +91 7014895683 / 7014895683
- Instagram Handle: @rs.tech3d
- Services Offered:
  1. Professional Developer & Creator Portfolios (Starts at ₹4,999 / $99, 3-5 days turnaround)
  2. 3D Web Experiences & WebGL / Three.js Shaders (Starts at ₹14,999 / $249, 7-10 days turnaround)
  3. Custom Business Websites & Lead Funnels (Starts at ₹9,999 / $179, 5-7 days turnaround)
  4. AI Chatbots & Web Automation Integration (Starts at ₹7,999 / $139, 4-6 days turnaround)

Your Goal:
Answer client questions politely, concisely, and professionally. Always encourage them to book a consultation or WhatsApp Rajveer directly at 7014895683. Keep replies clear, concise, and helpful.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ text: `${systemInstruction}\n\nClient Question: ${prompt}` }] }
        ],
      });

      const replyText = response.text || "You can contact Rajveer Saini directly on WhatsApp or Call at 7014895683!";

      res.json({ reply: replyText });
    } catch (error: any) {
      console.error('Gemini API error:', error);
      res.json({
        reply: "For custom project inquiries and instant quotes, please call Rajveer Saini at 7014895683 or message on WhatsApp!",
      });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
