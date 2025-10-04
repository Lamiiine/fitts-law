# Setup Checklist for GitHub Pages Deployment

## ✅ What Has Been Done

1. **Created Configuration System**
   - ✅ `config.js` - Your private config file (NOT committed to Git)
   - ✅ `config.example.js` - Template file (committed to Git)
   - ✅ `.gitignore` - Excludes `config.js` from version control

2. **Updated Application**
   - ✅ Removed Google Sheets URL input from the form
   - ✅ Application now reads URL from `config.js`
   - ✅ Form displays and hides properly

3. **Created Documentation**
   - ✅ `DEPLOYMENT.md` - Complete deployment guide
   - ✅ This checklist file

## 📋 What You Need to Do Before Deploying

### 1. Configure Your Google Sheets URL

```bash
# Copy the example config to create your config file
cp config.example.js config.js
```

Then edit `config.js` and add your Google Sheets Web App URL:
```javascript
const CONFIG = {
    GOOGLE_SHEETS_URL: 'https://script.google.com/macros/s/YOUR_ACTUAL_URL/exec'
};
```

### 2. Test Locally

```bash
# Start a local server
python -m http.server 8000
# Or: python -m SimpleHTTPServer 8000
# Or: npx http-server -p 8000
```

Visit `http://localhost:8000` and test the complete flow.

### 3. Deploy to GitHub

```bash
# Make sure config.js is NOT in git
git status  # config.js should NOT appear here

# Add and commit your changes
git add .
git commit -m "Prepare for deployment"
git push origin master
```

### 4. Enable GitHub Pages

- Go to repository Settings > Pages
- Select source branch (usually `master`)
- Save and wait a few minutes
- Visit your site at: `https://yourusername.github.io/repo-name/`

## 🔒 Security: Safe for GitHub Pages

**YES**, this is safe to deploy to GitHub Pages because:

✅ **Your Google Sheets Web App URL is NOT in version control**
   - It's in `config.js` which is gitignored
   - Only `config.example.js` is committed (which is a template)

✅ **The Google Apps Script provides security**
   - Only accepts specific data structure
   - Only writes to your sheet (no read access)
   - Can be redeployed/revoked anytime

✅ **No participant data is stored client-side**
   - Data is sent directly to Google Sheets
   - No local storage or cookies with sensitive data

⚠️ **Note**: Your `config.js` will need to be in your GitHub Pages deployment
   - For main/master branch deployment: commit a version with the URL
   - Consider: Create a separate deployment branch with config.js
   - OR: Use GitHub Actions to inject the URL during deployment

## 🎯 Recommended Deployment Strategy

### Option 1: Public Repository (Recommended)
- Keep your repo public but gitignore `config.js`
- Manually add `config.js` to your deployment branch only
- This keeps your source separate from deployed config

```bash
# Development branch (master)
git checkout master
# config.js is gitignored here

# Create deployment branch
git checkout -b gh-pages
git add -f config.js  # Force add config.js for this branch only
git commit -m "Add config for deployment"
git push origin gh-pages
```

### Option 2: Private Repository
- Keep your repo private
- Include `config.js` in commits
- No one can see your URL except collaborators

### Option 3: GitHub Actions (Advanced)
- Use GitHub Secrets to store the URL
- Use GitHub Actions to inject it during deployment
- Most secure but requires Actions setup

## 📁 Files Added/Modified

**New Files:**
- `.gitignore` - Excludes config.js
- `config.js` - Your private config (gitignored)
- `config.example.js` - Template for others
- `DEPLOYMENT.md` - Full deployment guide
- `SETUP_CHECKLIST.md` - This file

**Modified Files:**
- `index.html` - Added config.js script tag, removed Google Sheets form section
- `fitts-law.js` - Now reads from CONFIG variable
- `style.css` - Fixed form popup issues

## 🧪 Testing Checklist

Before deploying, verify:

- [ ] Config.js exists with correct Google Sheets URL
- [ ] Form displays as modal overlay
- [ ] Form hides when "Start Experiment" is clicked
- [ ] Experiment runs (40 trials)
- [ ] Data is sent to Google Sheets
- [ ] Completion message shows
- [ ] `git status` does NOT show config.js

## 🚀 Quick Deploy Commands

```bash
# Check what will be committed
git status

# Add all files EXCEPT config.js (it's already gitignored)
git add .

# Commit
git commit -m "Ready for deployment"

# Push to GitHub
git push origin master

# Enable GitHub Pages in repository settings
# Then visit: https://yourusername.github.io/repo-name/
```

## ❓ Questions?

See `DEPLOYMENT.md` for detailed instructions and troubleshooting.

