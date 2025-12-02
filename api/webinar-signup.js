const cors = require('cors')({ origin: true });

module.exports = async (req, res) => {
  // Enable CORS
  cors(req, res, async () => {
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' });
    }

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
};

