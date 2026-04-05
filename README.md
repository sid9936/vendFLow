# VendFlow - AI-Powered Vendor Automation

A fully functional static marketing website for automating local vendors and shops business activities. Built with pure HTML, CSS, and JavaScript - perfect for hosting on GitHub Pages.

## Features

VendFlow offers four core automation modules:

### 1. Inventory Management
- Real-time stock tracking
- Supplier management
- Low-stock alerts with AI predictions
- Purchase order generation
- Sales analytics
- Batch tracking with expiration dates

### 2. Customer Management
- Customer profiles with detailed information
- Purchase history tracking
- Loyalty program with points and tiers (Bronze, Silver, Gold, Platinum)
- Automated communications
- Customer analytics and insights
- Feedback collection

### 3. Billing & Invoicing
- Professional invoice generation
- Payment tracking (pending/paid status)
- Receipt generation
- Expense management
- Financial reports
- Tax-ready documentation

### 4. Staff Management
- Smart scheduling with shift management
- Attendance tracking
- Payroll management with hourly rates
- Performance reviews
- Employee directory
- Team communication tools

## Live Demo

Each feature page includes an interactive demo powered by localStorage:
- Add, edit, and delete records directly in your browser
- Sample data available for demonstration
- No server required - all data stored locally

## Project Structure

```
C:\Users\HP\Downloads\Claude_practice\
├── index.html              # Landing page
├── inventory.html           # Inventory management
├── customers.html          # Customer management
├── billing.html            # Billing & invoicing
├── staff.html              # Staff management
├── contact.html            # Contact & enrollment form
├── css/
│   └── styles.css          # Main stylesheet
├── js/
│   ├── main.js             # Shared functionality
│   ├── inventory.js        # Inventory demo module
│   ├── customers.js        # Customer demo module
│   ├── billing.js          # Billing demo module
│   └── staff.js            # Staff demo module
└── README.md               # This file
```

## Deployment to GitHub Pages

### Option 1: Direct Upload
1. Create a new repository on GitHub (e.g., `vendflow`)
2. Upload all files from this project to the repository
3. Go to repository Settings > Pages
4. Select "main" branch and click Save
5. Your site will be live at `https://yourusername.github.io/vendflow/`

### Option 2: Git Clone & Push
```bash
git init
git add .
git commit -m "Initial commit - VendFlow website"
git remote add origin https://github.com/yourusername/vendflow.git
git push -u origin main
```

Then enable GitHub Pages in repository Settings.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technical Details

- **No build step required** - Pure static HTML/CSS/JS
- **No dependencies** - Uses native browser APIs
- **localStorage for demos** - Data persists in browser
- **Responsive design** - Mobile-first approach
- **CSS variables** - Easy theming and customization
- **No external frameworks** - Lightweight and fast

## Customization

### Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #10b981;
    --accent-color: #f59e0b;
    /* ... */
}
```

### Content
All page content is in the HTML files. Edit text directly to match your business needs.

### Adding New Pages
1. Copy an existing HTML file as a template
2. Update navigation links in all pages
3. Create corresponding JS module if needed

## License

This project is free to use for commercial and non-commercial purposes.

## Contact

For questions or support, reach out via the contact form at `/contact.html` or email hello@vendflow.com