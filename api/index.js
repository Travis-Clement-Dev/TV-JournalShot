const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// POST endpoint for webhook
app.post('/webhook', (req, res) => {
  try {
    const { symbol, entry_price, direction, timeframe } = req.body;

    // Validate required fields
    if (!symbol || entry_price === undefined || !direction || !timeframe) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['symbol', 'entry_price', 'direction', 'timeframe']
      });
    }

    // Log the webhook payload (in production, you'd process this data)
    console.log('Webhook received:', {
      symbol,
      entry_price,
      direction,
      timeframe,
      timestamp: new Date().toISOString()
    });

    // Return success response
    res.status(200).json({
      success: true,
      message: 'Webhook received successfully',
      data: {
        symbol,
        entry_price,
        direction,
        timeframe,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Error processing webhook:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Export for Vercel serverless function
// Vercel will handle routing based on vercel.json
module.exports = app;
