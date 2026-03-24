# Tourism Confederation of Tanzania (TCT) - Official Website

A modern, professional one-page website for Tanzania's leading tourism organization.

## Overview

The Tourism Confederation of Tanzania (TCT) website is a single-page scrolling website featuring:
- 12 comprehensive sections
- Fully responsive design (mobile, tablet, desktop)
- Professional UI/UX with smooth animations
- Dynamic PDF resource library with upload capability
- Interactive photo gallery with lightbox
- Contact form with validation

## Sections Included

1. **Hero/Home** - Rotating slideshow with CTAs
2. **About** - Organization introduction, vision & mission
3. **Leadership** - Team member cards
4. **Member Associations** - Tourism associations grid
5. **Membership** - Benefits and application info
6. **News & Updates** - Latest news cards
7. **Events** - Upcoming events listing
8. **Resources** - PDF library with upload feature
9. **Partnerships** - Partner organizations
10. **Photo Gallery** - Image gallery with lightbox
11. **Job Opportunities** - Career listings
12. **Contact** - Form, info, and map

## Quick Start

### Option 1: Local Development

1. Navigate to the project folder:
   ```bash
   cd tct-website
   ```

2. Start a local server (if you have Python installed):
   ```bash
   # Python 3
   python -m http.server 8000
   ```

3. Open your browser and visit:
   ```
   http://localhost:8000
   ```

### Option 2: VS Code Live Server

1. Install the "Live Server" extension in VS Code
2. Right-click `index.html` and select "Open with Live Server"

## Hosting on Static Platforms

### Neocities

1. Create a Neocities account
2. Upload all files:
   - `index.html`
   - `css/style.css`
   - `js/main.js`
3. Your site will be live at `yourusername.neocities.org`

### Netlify

1. Create a Netlify account
2. Drag and drop the `tct-website` folder to Netlify dashboard
3. Your site will be deployed instantly
4. Or connect your Git repository for automatic deployments

### Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Navigate to the project folder:
   ```bash
   cd tct-website
   ```

3. Deploy:
   ```bash
   vercel
   ```

### GitHub Pages

1. Create a new repository on GitHub
2. Upload all files to the repository
3. Go to Settings > Pages
4. Select "main" branch as source
5. Your site will be live at `username.github.io/repository-name`

## Customization

### Colors

Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #1A3C40;
    --accent-color: #D4A056;
    /* ... other variables */
}
```

### Images

Replace the placeholder images in `index.html` with your own:
- Hero slides (search for `.hero-slide`)
- Leadership photos (search for `.leader-image`)
- Gallery images (search for `.gallery-item`)

### Content

Edit the HTML content in `index.html` to update:
- Organization information
- Leadership names and bios
- Member associations
- News and events
- Contact information

### PDF Resources

- Default PDFs are configured in `js/main.js` (in the `defaultResources` array)
- Uploaded PDFs are stored in browser memory (session only)
- For permanent uploads, integrate with a backend service

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, Custom Properties)
- Vanilla JavaScript
- Google Fonts
- Font Awesome Icons
- Unsplash Images

## License

Copyright © 2026 Tourism Confederation of Tanzania (TCT). All rights reserved.

## Support

For questions or support, contact:
- Email: info@tctz.org
- Phone: +255 22 123 4567
