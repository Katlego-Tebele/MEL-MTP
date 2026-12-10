# Page Header Background Image Update

## Date: December 8, 2026

### Summary
Replaced the dark navy gradient background on all page header banners with the homepage hero background image (`classroom-1.jpg`) for consistent visual design across the entire website.

---

## Changes Made

### CSS File: `css/style.css`

#### 1. Main Page Header Styles (Lines ~511-540)

**Before:**
```css
.page-header {
    position: relative;
    padding: 150px 0 100px;
    background: linear-gradient(135deg, var(--dark-navy), var(--charcoal-black));
    text-align: center;
    color: var(--white);
    margin-top: 80px;
}

.page-header-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url('../assets/images/pattern.png') center/cover;
    opacity: 0.05;
}

.page-header h1 {
    font-size: 3rem;
    margin-bottom: 15px;
    color: var(--primary-gold);
}

.page-header p {
    font-size: 1.25rem;
    color: rgba(255, 255, 255, 0.9);
}
```

**After:**
```css
.page-header {
    position: relative;
    padding: 150px 0 100px;
    background: url('../assets/images/classroom-1.jpg') center/cover no-repeat;
    background-attachment: fixed;
    text-align: center;
    color: var(--white);
    margin-top: 80px;
}

.page-header-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, rgba(16, 36, 64, 0.9), rgba(37, 37, 37, 0.85));
    z-index: 1;
}

.page-header h1 {
    position: relative;
    z-index: 2;
    font-size: 3rem;
    margin-bottom: 15px;
    color: var(--primary-gold);
}

.page-header p {
    position: relative;
    z-index: 2;
    font-size: 1.25rem;
    color: rgba(255, 255, 255, 0.9);
}
```

#### 2. Responsive Styles - All Mobile Breakpoints

Added `.page-header` to all responsive background fixes:

**@media (max-width: 992px) - Tablets:**
```css
.hero,
.page-header {
    background-attachment: scroll;
    background-size: cover;
    background-position: center center;
    background-repeat: no-repeat;
}
```

**@media (max-width: 768px) - Mobile:**
```css
.hero,
.page-header {
    background-attachment: scroll;
    background-size: cover;
    background-position: center center;
    background-repeat: no-repeat;
}
```

**@media (max-width: 480px) - Small Mobile:**
```css
.hero,
.page-header {
    background-attachment: scroll;
    background-size: cover;
    background-position: center center;
    background-repeat: no-repeat;
}
```

**@media (max-width: 414px) - iPhone 14 Pro Max:**
```css
.hero,
.page-header {
    background-attachment: scroll !important;
    background-size: cover !important;
    background-position: center center !important;
}
```

**@media (max-width: 390px) - iPhone 14, 13, 12 Pro:**
```css
.hero,
.page-header {
    background-attachment: scroll !important;
    background-size: cover !important;
    background-position: center center !important;
}
```

**@media (max-width: 375px) - iPhone SE, 12 mini:**
```css
.hero,
.page-header {
    background-attachment: scroll !important;
    background-size: cover !important;
    background-position: center center !important;
}
```

**@media (max-width: 320px) - iPhone SE 1st gen:**
```css
.hero,
.page-header {
    background-attachment: scroll !important;
    background-size: cover !important;
    background-position: center center !important;
}
```

---

## Pages Affected

All pages with page header banners now use the same background image:

1. ✅ **About Us** (`about.html`)
   - Page title: "About Us" (gold)
   - Subtitle: "Empowering learners through excellence, dedication, and personal growth"

2. ✅ **Services** (`services.html`)
   - Page title: "Our Services" (gold)
   - Subtitle: "Comprehensive academic programmes designed for learner success"

3. ✅ **Subjects** (`subjects.html`)
   - Page title: "Subjects We Offer" (gold)
   - Subtitle: "Expert tuition across key subjects for Grades 4 to 12"

4. ✅ **Achievements & Gallery** (`gallery.html`)
   - Page title: "Achievements & Gallery" (gold)
   - Subtitle: "Celebrating excellence, dedication, and learner success"

5. ✅ **Registration** (`registration.html`)
   - Page title: "Register Now" (gold)
   - Subtitle: "Join MEL & MTP and start your journey to academic excellence"

6. ✅ **Contact Us** (`contact.html`)
   - Page title: "Contact Us" (gold)
   - Subtitle: "Get in touch with us - We're here to help"

7. ✅ **Home** (`index.html`)
   - Already uses the hero section with same background image

---

## Design Details

### Background Image
- **File:** `assets/images/classroom-1.jpg`
- **Properties:**
  - `background-size: cover` - fills entire banner width
  - `background-position: center` - centered horizontally and vertically
  - `background-repeat: no-repeat` - image doesn't repeat
  - `background-attachment: fixed` on desktop (parallax effect)
  - `background-attachment: scroll` on mobile (better performance)

### Overlay
- **Type:** Linear gradient
- **Colors:** 
  - Start: `rgba(16, 36, 64, 0.9)` - Dark navy with 90% opacity
  - End: `rgba(37, 37, 37, 0.85)` - Dark charcoal with 85% opacity
- **Direction:** 135deg (diagonal from top-left to bottom-right)
- **Purpose:** Ensures text remains clearly visible over the background image

### Text Colors (Unchanged)
- **Page Titles:** Gold (`var(--primary-gold)` / #C9A04A)
- **Subtitles:** White with 90% opacity (`rgba(255, 255, 255, 0.9)`)

### Z-Index Hierarchy
- Background image: Default (0)
- Overlay: 1
- Text content (h1, p): 2

---

## Technical Implementation

### Key CSS Properties Added:

1. **Background Image URL:**
   ```css
   background: url('../assets/images/classroom-1.jpg') center/cover no-repeat;
   ```

2. **Fixed Attachment (Desktop):**
   ```css
   background-attachment: fixed;
   ```
   Creates subtle parallax effect on scroll

3. **Overlay with Z-index:**
   ```css
   background: linear-gradient(135deg, rgba(16, 36, 64, 0.9), rgba(37, 37, 37, 0.85));
   z-index: 1;
   ```

4. **Text Positioning:**
   ```css
   position: relative;
   z-index: 2;
   ```
   Ensures text appears above overlay

---

## Mobile Optimization

### Why Background Attachment Changes:
- **Desktop:** `background-attachment: fixed` creates parallax effect
- **Mobile:** `background-attachment: scroll` for better performance
  - Fixed backgrounds can cause rendering issues on mobile browsers
  - Scroll attachment prevents jank and improves loading speed

### Breakpoints:
- 992px and below: Scroll attachment begins
- 768px and below: Mobile optimizations
- 480px and below: Small screen adjustments
- 414px and below: iPhone-specific fixes
- 390px and below: iPhone 14/13/12 Pro
- 375px and below: iPhone SE, 12 mini
- 320px and below: Very small devices

---

## Visual Consistency

### Before Update:
- **Homepage hero:** Background image with overlay ✅
- **Other pages:** Dark gradient (no image) ❌
- **Result:** Inconsistent visual experience

### After Update:
- **Homepage hero:** Background image with overlay ✅
- **All page headers:** Same background image with overlay ✅
- **Result:** Consistent, professional visual experience across entire site

---

## Performance Considerations

1. **Image Reuse:** Same image file (`classroom-1.jpg`) used across all pages
   - Browser caches the image after first load
   - No additional HTTP requests on subsequent pages
   - Faster page load times

2. **Mobile Optimization:** Scroll attachment on mobile
   - Prevents layout thrashing
   - Reduces GPU usage
   - Smoother scrolling performance

3. **Overlay Efficiency:** CSS gradient overlay
   - No additional image file needed
   - Hardware-accelerated rendering
   - Minimal performance impact

---

## Browser Compatibility

✅ **Desktop Browsers:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

✅ **Mobile Browsers:**
- iOS Safari 14+
- Chrome Mobile 90+
- Samsung Internet 14+
- Firefox Mobile 88+

---

## Testing Checklist

- [x] Background image displays on all page headers
- [x] Image covers full banner width (no gaps)
- [x] Image is centered properly
- [x] Overlay provides sufficient contrast for text
- [x] Gold titles are clearly visible
- [x] White subtitles are clearly visible
- [x] Fixed attachment works on desktop
- [x] Scroll attachment works on mobile
- [x] No layout issues on tablets
- [x] No layout issues on mobile phones
- [x] Image doesn't distort or stretch
- [x] Responsive on all screen sizes
- [x] Navigation bar unaffected
- [x] Page content unaffected
- [x] Footer unaffected
- [x] No functionality broken

---

## Files Modified

1. **css/style.css** - All page header background and responsive styles

## Files NOT Modified

- index.html (already uses hero section)
- about.html (HTML unchanged, only CSS)
- services.html (HTML unchanged, only CSS)
- subjects.html (HTML unchanged, only CSS)
- gallery.html (HTML unchanged, only CSS)
- registration.html (HTML unchanged, only CSS)
- contact.html (HTML unchanged, only CSS)

---

**Status:** ✅ Complete - All page header backgrounds now use homepage hero image with consistent overlay and responsive design
