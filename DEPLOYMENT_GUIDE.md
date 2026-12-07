# MEL & MTP Website - Deployment Guide

## Quick Start Checklist

Before deploying, ensure you have completed:

- [ ] Upload all images to `assets/images/` folder
- [ ] Update placeholder contact information
- [ ] Test website locally by opening `index.html`
- [ ] Verify all pages work correctly
- [ ] Test forms and WhatsApp integration
- [ ] Check mobile responsiveness

## Option 1: GitHub Pages (Recommended - Free)

### Step 1: Create GitHub Account
1. Go to https://github.com
2. Click "Sign up"
3. Follow the registration process

### Step 2: Create New Repository
1. Click the "+" icon (top right) → "New repository"
2. Repository name: `mel-mtp-website` (or your choice)
3. Description: "MEL & MTP Educational Website"
4. Select "Public"
5. Click "Create repository"

### Step 3: Upload Files

**Method A: Using GitHub Web Interface (Easiest)**
1. Click "uploading an existing file"
2. Drag and drop ALL your website files
3. Add commit message: "Initial website upload"
4. Click "Commit changes"

**Method B: Using Git Command Line**
```bash
# In your project folder
git init
git add .
git commit -m "Initial website upload"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/mel-mtp-website.git
git push -u origin main
```

### Step 4: Enable GitHub Pages
1. Go to repository Settings
2. Click "Pages" in the left sidebar
3. Under "Source", select "main" branch
4. Select "/ (root)" folder
5. Click "Save"
6. Wait 1-2 minutes for deployment

### Step 5: Access Your Website
Your site will be available at:
```
https://YOUR-USERNAME.github.io/mel-mtp-website/
```

### Custom Domain (Optional)
To use your own domain (e.g., www.melmtp.co.za):
1. Buy a domain from a registrar
2. In GitHub Pages settings, add custom domain
3. Update your domain's DNS settings:
   - Add A records pointing to GitHub's IPs
   - Add CNAME record pointing to your GitHub Pages URL
4. Enable "Enforce HTTPS"

## Option 2: Netlify (Also Free & Easy)

### Step 1: Create Netlify Account
1. Go to https://netlify.com
2. Click "Sign up"
3. Sign up with GitHub (recommended) or email

### Step 2: Deploy Site
1. Drag and drop your entire project folder onto Netlify
2. Wait for deployment (usually under 1 minute)
3. Your site is live!

### Step 3: Custom Domain (Optional)
1. Click "Domain settings"
2. Add custom domain
3. Follow DNS configuration instructions

**Benefits of Netlify:**
- Automatic HTTPS
- Very fast deployment
- Form handling (if you add backend)
- Automatic deployments from Git

## Option 3: Traditional Web Hosting

If you have traditional web hosting (cPanel, FTP):

### Step 1: Connect via FTP
1. Use FileZilla or similar FTP client
2. Connect using your hosting credentials

### Step 2: Upload Files
1. Navigate to `public_html` or `www` folder
2. Upload all website files
3. Maintain folder structure

### Step 3: Access Website
Your site will be at your domain: `www.yourdomain.com`

## Post-Deployment Checklist

After deploying, verify:

- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] All 7 pages are accessible
- [ ] Images display properly
- [ ] Forms submit successfully to WhatsApp
- [ ] Mobile version looks good
- [ ] WhatsApp float button works
- [ ] Gallery lightbox functions
- [ ] Contact information is correct

## Testing Your Live Site

### Desktop Testing
1. Test in Chrome, Firefox, Safari, Edge
2. Check all pages load
3. Verify all links work
4. Test forms
5. Check WhatsApp integration

### Mobile Testing
1. Test on actual mobile device or use browser DevTools
2. Check hamburger menu
3. Verify responsiveness
4. Test all buttons and links
5. Check WhatsApp button placement

### Performance Testing
Use these free tools:
- **Google PageSpeed Insights:** https://pagespeed.web.dev/
- **GTmetrix:** https://gtmetrix.com/
- **WebPageTest:** https://www.webpagetest.org/

Target scores:
- PageSpeed: 80+ (Mobile & Desktop)
- Load time: Under 3 seconds

## Updating Your Website

### GitHub Pages Method
1. Make changes to your local files
2. Commit and push to GitHub:
```bash
git add .
git commit -m "Updated contact information"
git push
```
3. Wait 1-2 minutes for automatic deployment

### Netlify Method
- Just drag and drop updated files
- Or connect to GitHub for automatic deployment

### Traditional Hosting Method
- Upload changed files via FTP
- Overwrite existing files

## SEO & Analytics Setup (Optional but Recommended)

### Google Search Console
1. Go to https://search.google.com/search-console
2. Add your property (website URL)
3. Verify ownership
4. Submit sitemap

### Google Analytics (Track Visitors)
1. Create account at https://analytics.google.com
2. Get tracking code
3. Add to `<head>` section of all HTML pages:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-GA-ID');
</script>
```

## Troubleshooting

### Images Not Loading
- Check file names match exactly (case-sensitive)
- Verify images are in `assets/images/` folder
- Check file extensions (.jpg vs .jpeg)

### Pages Show 404 Error
- Ensure file names are correct
- Check that all HTML files are in root directory
- Verify deployment included all files

### Forms Not Working
- Check WhatsApp number is correct in `js/script.js`
- Verify JavaScript file is loading
- Test in different browsers

### Mobile Menu Not Working
- Clear browser cache
- Check JavaScript is loading
- Verify no console errors

## Backup Your Website

Always keep backups:
1. Download entire website folder
2. Store in cloud (Google Drive, Dropbox)
3. Keep version history if using Git
4. Export database if you add one later

## Maintenance Schedule

**Weekly:**
- Check website loads correctly
- Verify forms still work
- Monitor any error reports

**Monthly:**
- Update content if needed
- Check for broken links
- Review analytics

**Quarterly:**
- Update contact information if changed
- Add new achievements/gallery photos
- Refresh content

## Security Best Practices

1. **Always use HTTPS** (automatic on GitHub Pages & Netlify)
2. **Keep backups** of your website files
3. **Don't publish sensitive information**
4. **Respect learner privacy** - get consent for photos
5. **Monitor form submissions** for spam

## Support Resources

- **GitHub Pages Docs:** https://docs.github.com/pages
- **Netlify Docs:** https://docs.netlify.com
- **Web.dev:** https://web.dev (best practices)
- **MDN Web Docs:** https://developer.mozilla.org

## Need Help?

If you encounter issues:
1. Check browser console for errors (F12 → Console)
2. Verify all files uploaded correctly
3. Test in different browsers
4. Clear cache and try again
5. Check deployment status on hosting platform

---

**Congratulations! Your MEL & MTP website is now live!** 🎉

Share your website URL:
- On social media
- In promotional materials
- With current and prospective students
- With partner schools

**Learn Today. Lead Tomorrow.**
