# MEL & MTP Website

**Mahlodee Extra Lessons & Motivational Talk Program**  
*Learn Today. Lead Tomorrow.*

## About This Project

This is the official website for MEL & MTP, an educational support organization providing extra lessons, motivational talks, and academic development programmes for learners in Grades 7-12.

## Project Structure

```
Mahlodee/
├── index.html              # Homepage
├── about.html              # About Us page
├── services.html           # Services page
├── subjects.html           # Subjects page
├── gallery.html            # Achievements & Gallery page
├── registration.html       # Registration page
├── contact.html            # Contact Us page
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   └── script.js          # Main JavaScript file
├── assets/
│   └── images/            # Image directory
└── README.md              # This file
```

## Features

✓ **Fully Responsive Design** - Works on mobile, tablet, and desktop  
✓ **Modern UI/UX** - Clean, professional educational design  
✓ **WhatsApp Integration** - Direct enquiry and registration via WhatsApp  
✓ **Interactive Gallery** - Lightbox image viewer with filtering  
✓ **Smooth Animations** - Scroll reveal and hover effects  
✓ **SEO Optimized** - Meta tags and semantic HTML  
✓ **Accessibility** - WCAG compliant markup  
✓ **No Build Process** - Pure HTML, CSS, JavaScript

## Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox
- **Vanilla JavaScript** - No frameworks or dependencies
- **Font Awesome** - Icons
- **Google Fonts** - Poppins & Open Sans

## Color Palette

- **Primary Gold:** #F5B51B
- **Charcoal Black:** #252525
- **Light Blue:** #EAF6FF
- **White:** #FFFFFF
- **Dark Navy:** #102440

## Setup Instructions

1. **Upload Images:**
   - Place your logo in `assets/images/logo.png`
   - Add classroom photos as `classroom-1.jpg`, `classroom-2.jpg`
   - Add trophy photo as `trophy.jpg`
   - Add certificate photo as `certificate.jpg`
   - Add achievement photos as `achievement.jpg`
   - Create favicon from logo and save as `assets/images/favicon.png`

2. **Update Contact Information:**
   - Open HTML files and replace placeholder text:
     - `[Email to be provided]`
     - `[Physical address to be provided]`
     - `[Operating hours to be provided]`

3. **Configure WhatsApp Number:**
   - Edit `js/script.js`
   - Update `CONFIG.whatsappNumber` if needed (default: 27764501868)

4. **Update Social Media Links:**
   - Edit footer sections in all HTML files
   - Replace `#` with actual social media URLs

5. **Test Locally:**
   - Open `index.html` in a web browser
   - Test all pages and links
   - Verify forms work correctly
   - Check mobile responsiveness

## GitHub Pages Deployment

1. Push the entire project to a GitHub repository
2. Go to repository Settings → Pages
3. Select source branch (usually `main`)
4. Select root folder
5. Click Save
6. Your site will be published at `https://[username].github.io/[repository-name]/`

## Customization Guide

### Change Colors
Edit the CSS variables in `css/style.css`:
```css
:root {
    --primary-gold: #F5B51B;
    --charcoal-black: #252525;
    /* ... etc */
}
```

### Change WhatsApp Number
Edit `js/script.js`:
```javascript
const CONFIG = {
    whatsappNumber: '27764501868', // Change this
    // ...
};
```

### Add More Services
1. Open `services.html`
2. Copy a `.service-card-large` block
3. Update icon, title, description, and WhatsApp link
4. Update the service name in the WhatsApp message

### Add More Subjects
1. Open `subjects.html`
2. Find the appropriate grade section
3. Copy a `.subject-card` block
4. Update icon, title, and description

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Lazy loading for images
- CSS minification ready
- Optimized animations
- Efficient JavaScript execution
- Minimal external dependencies

## Accessibility Features

- Semantic HTML5 elements
- ARIA labels where needed
- Keyboard navigation support
- Focus indicators
- Alt text for images
- Form validation
- Responsive font sizes

## Contact Configuration

**Current Contact Details:**
- Phone 1: 076 450 1868
- Phone 2: 076 520 2005
- Postal: P.O. Box 60, Moetladimo, 0891
- WhatsApp: 076 450 1868

**To be provided:**
- Email address
- Physical address
- Operating hours
- Social media links

## Forms Functionality

Both registration and contact forms:
1. Collect user information
2. Validate inputs
3. Format data into WhatsApp message
4. Open WhatsApp with pre-filled message
5. No backend required - all processing happens client-side

## Image Requirements

| Image | Recommended Size | Purpose |
|-------|-----------------|---------|
| Logo | 500x500px | Navigation, footer, loading |
| Favicon | 32x32px | Browser tab icon |
| Hero/Classroom | 1920x1080px | Hero backgrounds |
| Gallery | 800x600px | Gallery display |
| Certificates | 1200x900px | Achievement showcase |

## Support & Maintenance

For website updates or technical support:
1. Update HTML files for content changes
2. Modify CSS for styling changes
3. Edit JavaScript for functionality changes
4. Test thoroughly after changes
5. Push updates to GitHub (auto-deploys if using Pages)

## License

This website is proprietary and developed specifically for Mahlodee Extra Lessons & Motivational Talk Program (MEL & MTP).

## Credits

**Design & Development:** Custom educational website  
**Typography:** Google Fonts (Poppins, Open Sans)  
**Icons:** Font Awesome  
**Organization:** MEL & MTP  

---

**Learn Today. Lead Tomorrow.**  
© 2020-2024 MEL & MTP. All rights reserved.
