# Deployment Guide for Fitts's Law Study

This guide explains how to deploy this study to GitHub Pages and configure Google Sheets data collection.

## Prerequisites

- A GitHub account
- A Google account with Google Sheets access
- Basic knowledge of Git

## Step 1: Set Up Google Sheets Data Collection

1. **Create a Google Sheet**
   - Go to [Google Sheets](https://sheets.google.com)
   - Create a new spreadsheet for your study data

2. **Deploy the Google Apps Script**
   - In your Google Sheet, go to `Extensions > Apps Script`
   - Copy the contents of `google-sheets-script.gs` into the script editor
   - Click `Deploy > New deployment`
   - Select type: `Web app`
   - Set "Execute as": `Me`
   - Set "Who has access": `Anyone` (or `Anyone with Google account` for restricted access)
   - Click `Deploy`
   - **Copy the Web App URL** - you'll need this next

3. **Configure the Application**
   - In your local project directory, copy `config.example.js` to `config.js`:
     ```bash
     cp config.example.js config.js
     ```
   - Edit `config.js` and replace `YOUR_GOOGLE_SHEETS_WEB_APP_URL_HERE` with your Web App URL:
     ```javascript
     const CONFIG = {
         GOOGLE_SHEETS_URL: 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec'
     };
     ```

## Step 2: Deploy to GitHub Pages

### Option A: Deploy from Main Branch (Recommended)

1. **Create a GitHub repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git push -u origin master
   ```

2. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click `Settings` > `Pages`
   - Under "Source", select `master` branch
   - Click `Save`
   - Your site will be available at: `https://yourusername.github.io/your-repo-name/`

### Option B: Deploy from gh-pages Branch

1. **Create and push to gh-pages branch**
   ```bash
   git checkout -b gh-pages
   git add .
   git commit -m "Deploy to GitHub Pages"
   git push -u origin gh-pages
   ```

2. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click `Settings` > `Pages`
   - Under "Source", select `gh-pages` branch
   - Click `Save`

## Step 3: Important Security Notes

### What Gets Committed to GitHub

✅ **Safe to commit:**
- All HTML, CSS, and JavaScript files
- `config.example.js` (template file)
- `google-sheets-script.gs` (the script itself is not sensitive)
- All d3 library files

❌ **DO NOT commit:**
- `config.js` (contains your Google Sheets Web App URL)

The `.gitignore` file is already configured to exclude `config.js`.

### Google Apps Script Security

The Google Sheets Web App URL is not highly sensitive because:
- It only accepts POST requests with specific data structure
- It only writes to your specific Google Sheet
- It doesn't expose any data (read-only)
- You can revoke/redeploy at any time if compromised

However, to prevent spam/abuse:
- Consider adding rate limiting to your Google Apps Script
- Monitor your Google Sheet for unusual activity
- You can restrict access to "Anyone with Google account" instead of "Anyone"

## Step 4: Testing Your Deployment

1. Visit your GitHub Pages URL
2. Fill out the consent form
3. Complete a few test trials
4. Check your Google Sheet to confirm data is being recorded

## Step 5: Sharing with Participants

You can now share your GitHub Pages URL with study participants:
```
https://yourusername.github.io/your-repo-name/
```

## Updating the Deployment

To update your deployed site:
```bash
git add .
git commit -m "Description of changes"
git push origin master  # or gh-pages, depending on your setup
```

GitHub Pages will automatically update within a few minutes.

## Troubleshooting

### Data not being saved to Google Sheets

1. **Check the browser console** (F12) for errors
2. **Verify CORS is enabled** in Google Apps Script:
   - The script should handle CORS automatically
   - Make sure you deployed with "Who has access: Anyone"
3. **Check the Google Apps Script execution log**:
   - Go to Apps Script > Executions
   - Look for any errors

### 404 Error on GitHub Pages

1. Make sure GitHub Pages is enabled in repository settings
2. Wait a few minutes for the initial deployment
3. Check that `index.html` is in the root of your branch

### Config.js Error

If you see "CONFIG is not defined":
1. Make sure `config.js` exists (copy from `config.example.js`)
2. Make sure `config.js` is loaded in `index.html` before `fitts-law.js`
3. Check browser console for loading errors

## Local Development

To test locally:
```bash
# Use a simple HTTP server (Python 3)
python -m http.server 8000

# Or Python 2
python -m SimpleHTTPServer 8000

# Or Node.js
npx http-server -p 8000
```

Then visit: `http://localhost:8000`

## Additional Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Google Apps Script Documentation](https://developers.google.com/apps-script)
- [Fitts's Law Research](https://en.wikipedia.org/wiki/Fitts%27s_law)

