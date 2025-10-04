# Troubleshooting: No Data in Google Sheets

## Problem: You see column headers but no data rows

This usually means one of the following:

## ✅ Step-by-Step Debugging

### 1. Verify Google Apps Script Deployment

**Check your deployment settings:**

1. Open your Google Sheet
2. Go to `Extensions > Apps Script`
3. Click `Deploy > Manage deployments`
4. Verify:
   - ✅ Type is "Web app"
   - ✅ "Execute as" is set to **"Me"**
   - ✅ "Who has access" is set to **"Anyone"** (or "Anyone with Google account")
   - ✅ Copy the Web App URL

5. **Test the URL directly:**
   - Open the Web App URL in a new browser tab
   - You should see: `Fitts Law Study Data Collector is running!`
   - If you see an error, the deployment is not working

### 2. Test Data Submission

Open this file in your browser:
```
http://localhost:8080/debug-submission.html
```

Follow the steps:
1. ✅ Check configuration is loaded
2. ✅ Test endpoint (should respond)
3. ✅ Send minimal test data
4. ✅ Check Google Sheet for new row

### 3. Check the Execution Log in Apps Script

1. In Apps Script editor, click on `Executions` (left sidebar, clock icon)
2. Look for recent executions
3. Check for errors:
   - ❌ **"Exception: You do not have permission to call..."**
     → You need to authorize the script
   - ❌ **"Exception: Cannot read property..."**
     → Data format mismatch
   - ✅ **Status: Completed** → Script ran successfully!

### 4. Verify You've Completed a Full Test

**Important:** Data is only sent AFTER completing all 40 trials!

- Just filling out the form → No data sent yet
- Completing 10 trials → No data sent yet
- Completing all 40 trials → ✅ Data is sent

**To test without doing 40 trials:**
Use the debug page: `http://localhost:8080/debug-submission.html`

### 5. Check Browser Console

1. Open your experiment page: `http://localhost:8080/index.html`
2. Press **F12** to open Developer Tools
3. Go to the **Console** tab
4. Complete the experiment and look for:
   - ❌ Red errors → Something is wrong
   - ✅ No errors → Check network tab
5. Go to the **Network** tab
6. Look for a POST request to `script.google.com`
7. Check its status:
   - ✅ Status 200 or "CORS" → Request was sent
   - ❌ Status 4xx/5xx → Server error

### 6. Common Issues & Solutions

#### Issue: "CONFIG is not defined"
**Solution:** Make sure `config.js` exists and is loaded before `fitts-law.js`

```html
<script src="config.js"></script>
<script src="fitts-law.js"></script>
```

#### Issue: Script says "You do not have permission"
**Solution:** You need to authorize the script first

1. In Apps Script editor, click `Run > testCreateSheet`
2. Click "Review permissions"
3. Choose your Google account
4. Click "Advanced" → "Go to [project name] (unsafe)"
5. Click "Allow"
6. Now try deploying again

#### Issue: Headers appear but no data
**Possible causes:**

1. **You only created the headers but haven't sent data yet**
   - The `getOrCreateSheet()` function creates headers automatically
   - Data rows only appear after completing the experiment

2. **Data was sent but script had an error**
   - Check Apps Script execution log
   - Look for error messages

3. **Wrong sheet name**
   - Data goes to a sheet named `FittsLaw_Study_Data`
   - Check if you're looking at the correct sheet/tab

#### Issue: Fetch says success but no data appears
**Possible causes:**

1. **"no-cors" mode prevents error detection**
   - The browser can't read the response
   - Check Apps Script execution log to see if it actually ran

2. **Script execution failed silently**
   - Check Apps Script quotas (too many requests?)
   - Check if spreadsheet has write permissions

### 7. Test with the Built-in Test Function

In your Google Apps Script editor:

1. Find the function `testCreateSheet()` at the bottom of the script
2. Click on it to select it
3. Click the `Run` button (▶️)
4. Check your spreadsheet - you should see a test row added
5. If this works, the script is fine, and the issue is with the web app deployment

### 8. Re-deploy the Script

If nothing else works, try a fresh deployment:

1. In Apps Script, click `Deploy > New deployment`
2. Choose "Web app"
3. Set new description: "Fitts Law v2"
4. Execute as: **Me**
5. Who has access: **Anyone**
6. Click `Deploy`
7. **Copy the NEW URL**
8. Update your `config.js` with the new URL
9. Try again

### 9. Quick Debug Script

Run this in your browser console while on the experiment page:

```javascript
// Check if config is loaded
console.log('CONFIG:', typeof CONFIG !== 'undefined' ? CONFIG : 'NOT LOADED');

// Check if participant data is set
console.log('Participant Data:', fittsTest.participantData);

// Check trials completed
console.log('Trials completed:', fittsTest.totalTrials);

// Check Google Sheets URL
console.log('Sheets URL:', fittsTest.googleSheetsUrl);

// Manually trigger send (only after completing 40 trials)
// fittsTest.sendToGoogleSheets();
```

### 10. Expected Behavior

**What should happen:**

1. ✅ User fills out form → Data stored in `fittsTest.participantData`
2. ✅ User completes trials → Data stored in `fittsTest.data`
3. ✅ After 40 trials → `completeExperiment()` is called
4. ✅ `sendToGoogleSheets()` sends data via fetch
5. ✅ Apps Script receives POST request
6. ✅ Script writes rows to sheet
7. ✅ User sees success message

**Debug at each step:**
- After form: `console.log(fittsTest.participantData)`
- After trial 1: `console.log(fittsTest.data)`
- After trial 40: Check Network tab for POST request
- In Google: Check Executions log

## Still Not Working?

If you've tried everything above and it's still not working, please check:

1. **Run the debug page and share results:**
   ```
   http://localhost:8080/debug-submission.html
   ```

2. **Check the browser console for errors (F12)**

3. **Check Apps Script execution log for errors**

4. **Verify the test function works:**
   - Run `testCreateSheet()` in Apps Script
   - If it adds a row, your script is working
   - If not, there's a script error

5. **Try the CSV download fallback:**
   - The experiment offers a download option if sheets fails
   - This at least saves your data locally

