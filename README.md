# EDU VALLEY College of Integrated Studies - Website

A complete, responsive, frontend-only college website built with HTML, CSS, and Vanilla JavaScript.

## Project Structure

```
eduvalley-website/
│
├── index.html          # Home page
├── admission.html      # Admission page with application form
├── events.html         # Events page with filters
├── about.html          # About page with history, vision, mission
├── donate.html         # Donation page with payment options
├── contact.html        # Contact page with form and info
├── coming-soon.html    # Coming soon page for admission portal
│
├── css/
│   └── style.css       # Main stylesheet
│
├── js/
│   └── script.js       # Main JavaScript file
│
└── assets/
    ├── logo/
    │   ├── eduvalley-logo-dark.png    # Dark logo (for light backgrounds)
    │   └── eduvalley-logo-light.png   # Light logo (for dark backgrounds)
    │
    └── images/
        ├── hero-banner.jpg            # Hero section background
        ├── campus-1.jpg               # Campus image 1
        ├── campus-2.jpg               # Campus image 2
        ├── qr-code.png                # QR code for donations
        └── placeholder.jpg            # Placeholder for course/event images
```

## Features

### Design
- **Minimal, modern design** with white background, black text, and bold headings
- **Fully responsive** - works on mobile, tablet, and desktop
- **Poppins font** from Google Fonts
- **Consistent color scheme**: Primary (#000000), Background (#FFFFFF), Card (#F9F9F9)

### Navigation
- **Sticky navbar** on all pages
- **Desktop**: Horizontal menu with dropdowns for Admission and Events
- **Mobile**: Hamburger menu with slide-in drawer and accordion dropdowns
- **Active link highlighting** based on current page

### Pages

#### 1. Home (index.html)
- Full-width hero section with overlay
- Mobile-only quote section
- Horizontal scrolling course carousel
- About overview with statistics
- Admission steps
- Donation teaser
- Events teaser

#### 2. Admission (admission.html)
- Page hero with background image
- Login/Register buttons
- How to apply steps
- Complete application form with validation
- Eligibility criteria
- Important dates table
- Why choose EDU VALLEY blog section

#### 3. Events (events.html)
- Page hero
- Filter buttons (All, Upcoming, Past, Categories)
- Events grid with status badges
- Past events gallery

#### 4. About (about.html)
- Timeline history
- Vision & Mission cards
- Core values grid
- Facilities showcase
- Accreditation badges

#### 5. Donate (donate.html)
- Donation tier cards (One Day, Kafalath, Cloth, Rice Scheme)
- Custom amount input
- Payment options
- Bank transfer details
- QR code for UPI payments
- Fund allocation chart
- Donor hall of fame
- Impact testimonials

#### 6. Contact (contact.html)
- Contact info cards (Location, Phone, Email)
- Contact form with validation
- Map placeholder
- Social media links

#### 7. Coming Soon (coming-soon.html)
- Full-viewport coming soon page
- Email notification form
- Social media links

### Footer
- 4-column grid on desktop, single column on mobile
- Branding with logo and tagline
- Quick links
- Contact details
- Newsletter subscription

## JavaScript Features

- **Mobile menu** toggle with overlay
- **Dropdown menus** (desktop hover, mobile accordion)
- **Course carousel** with navigation and dots
- **Form validation** for contact and admission forms
- **Toast notifications** for user feedback
- **Smooth scrolling** for anchor links
- **Active navigation** highlighting
- **Scroll animations** for cards
- **Event filtering** on events page
- **Chart animations** on donate page

## Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus states for interactive elements
- Skip to content link
- Alt text for images
- Proper heading hierarchy (H1, H2, H3)

## SEO

- Unique meta titles and descriptions for each page
- Open Graph tags for social sharing
- Clean URL structure
- Semantic HTML
- Mobile-friendly responsive design

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Setup Instructions

1. **Clone or download** this repository
2. **Add images**: Replace placeholder images in `assets/` folder with actual images:
   - `hero-banner.jpg` (1920x1080 recommended)
   - `campus-1.jpg` and `campus-2.jpg` (800x600 recommended)
   - `eduvalley-logo-dark.png` and `eduvalley-logo-light.png`
   - `qr-code.png` for donation QR code
3. **Open `index.html`** in a web browser to view the site
4. **For local development**, use a local server (e.g., Live Server extension in VS Code)

## Customization

### Colors
Edit CSS variables in `css/style.css`:
```css
:root {
  --primary-color: #000000;
  --background: #FFFFFF;
  --card-bg: #F9F9F9;
  --border-color: #E0E0E0;
  --hover-color: #333333;
  --error-color: #CC0000;
  --success-color: #28a745;
}
```

### Content
- Update text content in HTML files
- Modify contact information in footer and contact page
- Update social media links
- Add real images to assets folder

### Forms
Forms are frontend-only. To make them functional:
- Connect to a backend API
- Use a form service like Formspree or Netlify Forms
- Add email functionality with a service like EmailJS

## License

This project is created for EDU VALLEY College of Integrated Studies.

## Contact

**EDU VALLEY College of Integrated Studies**
- Address: Malapparamba, Perinthalmanna, Kerala — 679338
- Phone: +91 9061178173
- Email: eduvalley786@gmail.com
- Website: https://eduvalley.io

---

Built with ❤️ using HTML, CSS, and Vanilla JavaScript.