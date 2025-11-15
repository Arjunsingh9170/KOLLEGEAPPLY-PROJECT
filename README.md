# KolegeApply - University Landing Pages

A fully functional and attractive website featuring two single-page landing pages for private universities with lead form integration, API endpoints, and responsive design.

## Features

- ✅ Two Single-Page Landing Pages (TechVista University & Global Excellence University)
- ✅ Lead Form Integration with Pipedream API workflow
- ✅ API Development (Simple and Nested JSON responses)
- ✅ Responsive Design (Mobile & Desktop)
- ✅ Modern, Attractive UI/UX
- ✅ Course-wise Fees Modal with Dynamic Data
- ✅ Form Validation & Success/Error Messages
- ✅ Download Brochure CTA
- ✅ Apply Now CTA

## Project Structure

```
KOLLEGEAPPLY/
├── server.js              # Express server with API endpoints
├── package.json           # Dependencies
├── public/
│   ├── index.html         # Home page
│   ├── university1.html   # TechVista University landing page
│   ├── university2.html   # Global Excellence University landing page
│   ├── styles.css         # Global styles
│   └── script.js          # Client-side JavaScript
└── README.md
```

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Pipedream Webhook URL (Optional)**
   - Create a webhook in Pipedream
   - Set environment variable: `PIPEDREAM_WEBHOOK_URL=your-webhook-url`
   - Or update the URL in `server.js`

3. **Run the Server**
   ```bash
   npm start
   ```

4. **Access the Website**
   - Home: http://localhost:3000
   - University 1: http://localhost:3000/university1
   - University 2: http://localhost:3000/university2

## API Endpoints

### Simple JSON APIs
- `GET /api/university1/courses` - Returns course list
- `GET /api/university2/courses` - Returns course list

### Nested JSON APIs
- `GET /api/university1/fees` - Returns nested fee structure
- `GET /api/university2/fees` - Returns nested fee structure

### Form Submission
- `POST /api/submit-lead` - Submits lead form to Pipedream

## Landing Page Sections

Each landing page includes:
1. **Header** - Navigation menu
2. **Hero Section** - University name, tagline, and CTAs
3. **Overview** - About, Mission, Why Choose Us
4. **Courses** - Dynamic course listing from API
5. **Fees** - Fee structure with modal for detailed view
6. **Placements** - Statistics and top recruiters
7. **Facilities** - Campus facilities showcase
8. **Lead Form** - Application form with validation
9. **Footer** - Copyright information

## Lead Form Fields

- Full Name (required)
- Email (required, validated)
- Phone Number (required, 10-digit India format)
- State (required, dropdown)
- Course Interested (required, dynamic from API)
- Intake Year (required, 2024-2026)
- Consent Checkbox (required)

## Features Implementation

### Modal for Course Fees
- Clicking "Check Course-wise Fees" opens a modal
- Displays dynamic fee data from API
- Shows fee range, annual fees, total fees, and breakdown
- Responsive and accessible

### Form Submission
- Validates all fields before submission
- Posts to Pipedream endpoint via proxy
- Shows success/error messages without page refresh
- Resets form on successful submission

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px and 480px
- Touch-friendly buttons and inputs
- Optimized layouts for all screen sizes

## Deployment

### Free Hosting Options with SSL

1. **Vercel**
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Netlify**
   - Connect GitHub repository
   - Build command: `npm install && npm start`
   - Publish directory: `public`

3. **Render**
   - Create new Web Service
   - Connect repository
   - Build command: `npm install`
   - Start command: `npm start`

4. **Railway**
   - New Project → Deploy from GitHub
   - Auto-detects Node.js

## Environment Variables

- `PORT` - Server port (default: 3000)
- `PIPEDREAM_WEBHOOK_URL` - Your Pipedream webhook URL

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

ISC

