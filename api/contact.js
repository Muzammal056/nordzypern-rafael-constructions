const cors = require('cors')({ origin: true });

module.exports = async (req, res) => {
  // Enable CORS
  cors(req, res, async () => {
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' });
    }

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
};

