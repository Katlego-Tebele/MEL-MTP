# Website Update Testing Guide

## Quick Testing Checklist

### ✅ Homepage (index.html)

1. **Hero Section**
   - [ ] Background image visible on desktop
   - [ ] Background image visible on mobile
   - [ ] Text: "Learn Today. Lead Tomorrow."
   - [ ] Subtext: "Empowering Learners from Grade 4 to Grade 12"
   - [ ] Three buttons: Book Us Now, Register Now, Explore Our Programmes

2. **Intervention Classes Section**
   - [ ] Shows 6 programme cards
   - [ ] New programmes listed correctly

3. **Book Us Now Section**
   - [ ] Navy blue background
   - [ ] Three buttons work: Book a Programme, WhatsApp Us, Call Us

4. **Contact Info**
   - [ ] Phone numbers clickable: 076 520 2005, 076 450 1868
   - [ ] Email clickable: mahlodeeextralessons@gmail.com

---

### ✅ Services Page (services.html)

1. **Programme Categories**
   - [ ] Academic Camps and Classes (4 programmes)
   - [ ] Academic Intervention (3 programmes)
   - [ ] Career and Personal Development (2 programmes)
   - [ ] Teacher Development (1 programme)

2. **Each Programme Card**
   - [ ] Has icon
   - [ ] Has description
   - [ ] "Book Now" button opens WhatsApp

3. **WhatsApp Links**
   - [ ] All use primary number: 076 520 2005
   - [ ] Message mentions intervention classes

---

### ✅ Subjects Page (subjects.html)

1. **Tab Navigation**
   - [ ] Two tabs: Grades 4-9, Grades 10-12
   - [ ] Clicking tabs switches content

2. **Grades 4-9**
   - [ ] 4 subjects listed
   - [ ] Mathematics, English, EMS, Natural Sciences & Technology
   - [ ] Enquiry button at bottom

3. **Grades 10-12**
   - [ ] 9 subjects listed
   - [ ] All subjects have icons and descriptions
   - [ ] Enquiry button at bottom

---

### ✅ Registration Page (registration.html)

1. **Grade Selection**
   - [ ] Includes Grades 4, 5, 6
   - [ ] Full range: Grades 4-12
   - [ ] Matric Rewrite option

2. **Programme Selection**
   - [ ] Three-Day Camp
   - [ ] One-Week Camp / Classes
   - [ ] Two-Week Camp / Classes
   - [ ] Weekend Intervention
   - [ ] Matric Rewrite
   - [ ] Cross-Night Sessions
   - [ ] Cross-Day Sessions
   - [ ] Career Expo
   - [ ] Motivational Talks
   - [ ] Teachers' Workshops
   - [ ] Multiple Programmes

3. **Form Submission**
   - [ ] Validates required fields
   - [ ] Opens WhatsApp with form data
   - [ ] Uses primary number: 076 520 2005

---

### ✅ Contact Page (contact.html)

1. **Contact Cards**
   - [ ] Telephone: 076 520 2005, 076 450 1868
   - [ ] WhatsApp: 076 520 2005
   - [ ] Email: mahlodeeextralessons@gmail.com
   - [ ] Postal address shown

2. **Clickable Links**
   - [ ] Phone numbers open dialer
   - [ ] WhatsApp opens chat
   - [ ] Email opens mail client

3. **Contact Form**
   - [ ] All fields work
   - [ ] Submits via WhatsApp

---

### ✅ About Page (about.html)

1. **Content Updates**
   - [ ] "Programme" (not "Program")
   - [ ] Contact info in footer correct

---

### ✅ Gallery Page (gallery.html)

1. **Gallery Functions**
   - [ ] Filter buttons work
   - [ ] Images display
   - [ ] Lightbox opens on click
   - [ ] Navigation arrows work

---

### ✅ Color Scheme

Check these pages for new colors:

1. **Navy Blue (#10283F)**
   - [ ] Page headers
   - [ ] Dark sections
   - [ ] Navigation hover

2. **Gold (#C9A04A)**
   - [ ] Buttons
   - [ ] Icons
   - [ ] Accents and highlights

3. **Black (#101010)**
   - [ ] Body text
   - [ ] Headings

---

### ✅ Mobile Testing

**Test on these widths:**
- 320px (iPhone SE 1st gen)
- 375px (iPhone SE 2nd/3rd gen)
- 390px (iPhone 14)
- 414px (iPhone 14 Pro Max)
- 768px (iPad)

**Check:**
- [ ] Hero background visible
- [ ] Hamburger menu works
- [ ] All text readable
- [ ] Buttons accessible
- [ ] Forms work
- [ ] No horizontal scrolling
- [ ] WhatsApp float button positioned correctly

---

### ✅ All Pages Footer

Every page should have:
- [ ] "Programme" (not "Program")
- [ ] Phone: 076 520 2005, 076 450 1868 (clickable)
- [ ] Email: mahlodeeextralessons@gmail.com (clickable)
- [ ] All footer links work

---

### ✅ WhatsApp Float Button

On every page:
- [ ] Green button bottom-right
- [ ] Opens WhatsApp
- [ ] Uses number: 076 520 2005
- [ ] Message mentions "intervention classes"

---

### ✅ Navigation

On every page:
- [ ] Logo displays
- [ ] All 7 menu items present
- [ ] Active page highlighted
- [ ] Mobile hamburger works
- [ ] Links go to correct pages

---

## 🧪 Quick Test Commands

### Desktop Browser Test:
1. Open `index.html`
2. Click through all pages
3. Test all buttons
4. Verify colors

### Mobile Test (Browser DevTools):
1. Press F12
2. Click device toggle icon
3. Test: 375px, 768px
4. Verify hero background
5. Test hamburger menu

### Real Mobile Test:
1. Deploy to hosting
2. Open on iPhone/Android
3. Test all functionality
4. Verify WhatsApp links

---

## ✅ Sign-Off Checklist

Before going live:

**Content:**
- [ ] All text updated (Programme not Program)
- [ ] Grades 4-12 shown everywhere
- [ ] New programmes listed
- [ ] Contact info correct

**Functionality:**
- [ ] All pages load
- [ ] All links work
- [ ] Forms submit
- [ ] WhatsApp opens

**Design:**
- [ ] New colors applied
- [ ] Mobile responsive
- [ ] Images display
- [ ] Animations work

**SEO:**
- [ ] Page titles updated
- [ ] Meta descriptions updated
- [ ] Keywords include intervention classes

**Mobile:**
- [ ] Hero background works
- [ ] Navigation works
- [ ] Buttons accessible
- [ ] No horizontal scroll

---

## 🎯 Critical Tests

**Must work before deployment:**

1. ✅ Hero background on mobile
2. ✅ WhatsApp links open correctly
3. ✅ Phone numbers are clickable
4. ✅ Email is clickable
5. ✅ Registration form submits
6. ✅ New programmes show correctly
7. ✅ Grades 4-12 appears
8. ✅ Colors updated

---

## 📊 Expected Results

**Homepage:**
- Hero: "Learn Today. Lead Tomorrow."
- Subhead: "Grade 4 to Grade 12"
- 6 programme cards
- Book Us Now section with 3 buttons

**Services:**
- 10 official programmes
- Grouped in 4 categories
- Book Now buttons

**Subjects:**
- Grades 4-9: 4 subjects
- Grades 10-12: 9 subjects
- Tab navigation works

**Registration:**
- Grades 4-12 selectable
- 10+ programme options
- WhatsApp submission

**Contact:**
- Phone: 076 520 2005 (primary)
- Phone: 076 450 1868 (secondary)
- Email: mahlodeeextralessons@gmail.com
- All clickable

---

## ✅ All Tests Passed?

If yes, your website is ready to deploy! 🎉

**Next:** Deploy to GitHub Pages, Netlify, or your hosting provider.

---

**Learn Today. Lead Tomorrow.** 🎓
