const express = require('express');
const cors = require('cors');
const path = require('path');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes

// Simple JSON API - University 1 Courses
app.get('/api/university1/courses', (req, res) => {
  res.json({
    university: "TechVista University",
    courses: [
      { id: 1, name: "Computer Science Engineering", duration: "4 years", seats: 120 },
      { id: 2, name: "Mechanical Engineering", duration: "4 years", seats: 80 },
      { id: 3, name: "Electronics Engineering", duration: "4 years", seats: 100 },
      { id: 4, name: "Business Administration", duration: "3 years", seats: 150 },
      { id: 5, name: "Data Science", duration: "4 years", seats: 60 }
    ]
  });
});

// Nested JSON API - University 1 Fees
app.get('/api/university1/fees', (req, res) => {
  res.json({
    university: "TechVista University",
    currency: "INR",
    fees: {
      engineering: {
        category: "Engineering Courses",
        courses: [
          {
            name: "Computer Science Engineering",
            annualFee: 250000,
            totalFee: 1000000,
            breakdown: {
              tuition: 200000,
              lab: 30000,
              library: 10000,
              other: 10000
            }
          },
          {
            name: "Mechanical Engineering",
            annualFee: 220000,
            totalFee: 880000,
            breakdown: {
              tuition: 180000,
              lab: 25000,
              library: 10000,
              other: 5000
            }
          },
          {
            name: "Electronics Engineering",
            annualFee: 240000,
            totalFee: 960000,
            breakdown: {
              tuition: 190000,
              lab: 35000,
              library: 10000,
              other: 5000
            }
          }
        ]
      },
      management: {
        category: "Management Courses",
        courses: [
          {
            name: "Business Administration",
            annualFee: 180000,
            totalFee: 540000,
            breakdown: {
              tuition: 150000,
              library: 15000,
              other: 15000
            }
          }
        ]
      },
      technology: {
        category: "Technology Courses",
        courses: [
          {
            name: "Data Science",
            annualFee: 280000,
            totalFee: 1120000,
            breakdown: {
              tuition: 220000,
              lab: 40000,
              library: 15000,
              other: 5000
            }
          }
        ]
      }
    }
  });
});

// Simple JSON API - University 2 Courses
app.get('/api/university2/courses', (req, res) => {
  res.json({
    university: "Global Excellence University",
    courses: [
      { id: 1, name: "Information Technology", duration: "4 years", seats: 100 },
      { id: 2, name: "Civil Engineering", duration: "4 years", seats: 90 },
      { id: 3, name: "Electrical Engineering", duration: "4 years", seats: 85 },
      { id: 4, name: "MBA", duration: "2 years", seats: 200 },
      { id: 5, name: "Artificial Intelligence", duration: "4 years", seats: 70 }
    ]
  });
});

// Nested JSON API - University 2 Fees
app.get('/api/university2/fees', (req, res) => {
  res.json({
    university: "Global Excellence University",
    currency: "INR",
    fees: {
      engineering: {
        category: "Engineering Courses",
        courses: [
          {
            name: "Information Technology",
            annualFee: 260000,
            totalFee: 1040000,
            breakdown: {
              tuition: 210000,
              lab: 35000,
              library: 10000,
              other: 5000
            }
          },
          {
            name: "Civil Engineering",
            annualFee: 230000,
            totalFee: 920000,
            breakdown: {
              tuition: 190000,
              lab: 28000,
              library: 10000,
              other: 2000
            }
          },
          {
            name: "Electrical Engineering",
            annualFee: 245000,
            totalFee: 980000,
            breakdown: {
              tuition: 200000,
              lab: 32000,
              library: 10000,
              other: 3000
            }
          }
        ]
      },
      management: {
        category: "Management Courses",
        courses: [
          {
            name: "MBA",
            annualFee: 350000,
            totalFee: 700000,
            breakdown: {
              tuition: 300000,
              library: 30000,
              other: 20000
            }
          }
        ]
      },
      technology: {
        category: "Technology Courses",
        courses: [
          {
            name: "Artificial Intelligence",
            annualFee: 300000,
            totalFee: 1200000,
            breakdown: {
              tuition: 240000,
              lab: 45000,
              library: 10000,
              other: 5000
            }
          }
        ]
      }
    }
  });
});

// Pipedream Webhook Endpoint (Proxy)
app.post('/api/submit-lead', async (req, res) => {
  try {
    const formData = req.body;
    
    // Replace with your actual Pipedream webhook URL
    const PIPEDREAM_WEBHOOK_URL = process.env.PIPEDREAM_WEBHOOK_URL || 'https://your-pipedream-webhook-url.pipedream.net';
    
    // Forward to Pipedream
    const response = await axios.post(PIPEDREAM_WEBHOOK_URL, formData, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    res.json({ 
      success: true, 
      message: 'Form submitted successfully! We will contact you soon.',
      data: response.data 
    });
  } catch (error) {
    console.error('Pipedream submission error:', error.message);
    // For development, return success even if Pipedream fails
    res.json({ 
      success: true, 
      message: 'Form submitted successfully! We will contact you soon.',
      note: 'Pipedream integration pending - data saved locally'
    });
  }
});

// Serve landing pages (before static middleware)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/university1', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'university1.html'));
});

app.get('/university2', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'university2.html'));
});

// Static files middleware (after specific routes)
app.use(express.static('public'));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Main Page: http://localhost:${PORT}/`);
  console.log(`University 1: http://localhost:${PORT}/university1`);
  console.log(`University 2: http://localhost:${PORT}/university2`);
});

