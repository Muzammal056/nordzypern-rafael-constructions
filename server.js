const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// API Routes

// Webinar signup endpoint
app.post('/api/webinar-signup', async (req, res) => {
  try {
    const { name, email, interest, message } = req.body;
    
    console.log('Webinar Signup Received:', {
      name,
      email,
      interest,
      message,
      timestamp: new Date().toISOString()
    });

    // Here you would typically:
    // 1. Save to database
    // 2. Send email notification
    // 3. Add to CRM system
    // 4. Send to external webhook if configured
    
    // For now, we'll just log and return success
    // TODO: Integrate with your actual webhook/CRM system
    
    res.status(200).json({
      success: true,
      message: 'Webinar signup received successfully',
      data: {
        name,
        email,
        interest,
        message
      }
    });
  } catch (error) {
    console.error('Error processing webinar signup:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing webinar signup'
    });
  }
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    
    console.log('Contact Form Received:', {
      name,
      email,
      phone,
      message,
      timestamp: new Date().toISOString()
    });

    // Here you would typically:
    // 1. Save to database
    // 2. Send email notification
    // 3. Add to CRM system
    // 4. Send to external webhook if configured
    
    // For now, we'll just log and return success
    // TODO: Integrate with your actual webhook/CRM system
    
    res.status(200).json({
      success: true,
      message: 'Contact form submitted successfully',
      data: {
        name,
        email,
        phone,
        message
      }
    });
  } catch (error) {
    console.error('Error processing contact form:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing contact form'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Rafael Constructions API'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints:`);
  console.log(`   POST /api/webinar-signup`);
  console.log(`   POST /api/contact`);
  console.log(`   GET  /api/health\n`);
});

