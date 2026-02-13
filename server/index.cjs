/**
 * GitVibe Local Server
 * 
 * Simple Express server for local development without Convex.
 * Uses Prisma with SQLite for data persistence.
 * 
 * Setup:
 * 1. npm install express prisma @prisma/client cors body-parser
 * 2. npx prisma generate
 * 3. npx prisma db push
 * 4. node server/index.js
 */

const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
const prisma = new PrismaClient();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Simple hash function for API keys
function hashString(str) {
  return crypto.createHash('sha256').update(str).digest('hex');
}

// ============ USER ROUTES ============

// Check if user has API key
app.get('/api/users/:clerkId/has-api-key', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { clerkId: req.params.clerkId },
    });
    res.json({ hasApiKey: !!user?.apiKeyHash });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Save API key
app.post('/api/users/:clerkId/api-key', async (req, res) => {
  try {
    const { apiKey } = req.body;
    const keyHash = hashString(apiKey);

    let user = await prisma.user.findUnique({
      where: { clerkId: req.params.clerkId },
    });

    if (user) {
      user = await prisma.user.update({
        where: { clerkId: req.params.clerkId },
        data: { apiKeyHash: keyHash },
      });
    } else {
      user = await prisma.user.create({
        data: {
          clerkId: req.params.clerkId,
          apiKeyHash: keyHash,
        },
      });
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete API key
app.delete('/api/users/:clerkId/api-key', async (req, res) => {
  try {
    await prisma.user.update({
      where: { clerkId: req.params.clerkId },
      data: { apiKeyHash: null },
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ ROAST ROUTES ============

// Get roast history
app.get('/api/users/:clerkId/roasts', async (req, res) => {
  try {
    const roasts = await prisma.roast.findMany({
      where: { user: { clerkId: req.params.clerkId } },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });
    res.json(roasts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate roast
app.post('/api/roasts/generate', async (req, res) => {
  try {
    const { clerkId, profile, repos, targetType } = req.body;

    // Get user and check for API key
    const user = await prisma.user.findUnique({
      where: { clerkId },
    });

    if (!user?.apiKeyHash) {
      return res.status(400).json({ error: 'No API key configured' });
    }

    // For local dev without real API, generate mock response
    // In production, replace with actual Gemini API call
    const mockResponse = generateMockRoast(profile, repos, targetType);

    // Save to database
    const roast = await prisma.roast.create({
      data: {
        userId: user.id,
        targetType,
        targetName: targetType === 'profile' ? profile.login : repos[0].full_name,
        roast: mockResponse.roast,
        vibeScore: mockResponse.vibeScore,
        proTips: JSON.stringify(mockResponse.proTips),
      },
    });

    res.json({
      roast: mockResponse.roast,
      vibeScore: mockResponse.vibeScore,
      proTips: mockResponse.proTips,
      targetType,
      analyzedAt: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mock roast generator for local development
function generateMockRoast(profile, repos, targetType) {
  const roasts = [
    "Your code is like your commit messages - non-existent. At least be consistent.",
    "I've seen more activity from a graveyard. The ghosts code more than you.",
    "Your GitHub profile is so empty, even the void is jealous.",
    "Zero contributions? Bold strategy. Let's see if it pays off.",
    "Your repositories are cleaner than a fresh OS install. Too clean.",
  ];

  const tips = [
    "Start with small daily commits - consistency beats intensity",
    "Add a descriptive bio that shows personality",
    "Contribute to open source, even documentation counts",
    "Create a README for each project with setup instructions",
    "Pin your best work to show off your skills",
  ];

  const random = (arr) => arr[Math.floor(Math.random() * arr.length)];

  return {
    roast: random(roasts),
    vibeScore: Math.floor(Math.random() * 40) + 20,
    proTips: [random(tips), random(tips), random(tips)],
  };
}

// Start server
app.listen(PORT, () => {
  console.log(`🚀 GitVibe server running at http://localhost:${PORT}`);
  console.log(`📦 Using SQLite database at prisma/dev.db`);
});
