/**
 * Google Apps Script to receive Fitts's Law experiment data
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = getOrCreateSheet();
    
    // Write header if empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        // Participant Info
        'SessionID', 'ParticipantID', 'CompletedAt', 'StartTime',
        'AgeRange', 'Handedness', 'Gender', 
        'DeviceType', 'DeviceExperience', 'ComputerUsage', 'DevicePreference',
        // Trial Data
        'DataSet', 'TrialNumber', 
        'Time(ms)', 'Distance(px)', 'Width(px)',
        'StartX', 'StartY', 'TargetX', 'TargetY', 
        'HitX', 'HitY', 
        // Fitts's Law Metrics
        'ID', 'IDe', 'Throughput',
        // Technical
        'UserAgent'
      ]);
    }
    
    // Write trial data (each trial gets participant info repeated)
    data.trials.forEach(function(trial) {
      sheet.appendRow([
        // Participant Info
        data.sessionId,
        data.participant.participantId,
        data.completedAt,
        data.participant.startTime,
        data.participant.ageRange,
        data.participant.handedness,
        data.participant.gender,
        data.participant.deviceType,
        data.participant.deviceExperience,
        data.participant.computerUsage,
        data.participant.devicePreference,
        // Trial Data
        trial.dataSet,
        trial.trialNumber,
        trial.time,
        trial.distance,
        trial.width,
        trial.startX,
        trial.startY,
        trial.targetX,
        trial.targetY,
        trial.hitX,
        trial.hitY,
        // Fitts's Law Metrics
        trial.ID || '',
        trial.IDe || '',
        trial.throughput || '',
        // Technical
        data.participant.userAgent
      ]);
    });
    
    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      message: 'Data saved successfully',
      rowsAdded: data.trials.length
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetName = 'FittsLaw_Study_Data';
  var sheet = ss.getSheetByName(sheetName);
  
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    // Format header row (25 columns now with ID added)
    sheet.getRange(1, 1, 1, 25).setFontWeight('bold').setBackground('#4CAF50').setFontColor('white');
    sheet.setFrozenRows(1);
  }
  
  return sheet;
}

// Test function
function doGet(e) {
  return ContentService.createTextOutput("Fitts Law Study Data Collector is running!");
}

// Test with sample data
function testCreateSheet() {
  var testData = {
    postData: {
      contents: JSON.stringify({
        sessionId: 'test_session_' + Date.now(),
        completedAt: new Date().toISOString(),
        participant: {
          participantId: 'P12345678',
          ageRange: '18-24',
          handedness: 'Right',
          gender: 'Male',
          deviceType: 'Mouse',
          deviceExperience: '5+years',
          computerUsage: '6+hours',
          devicePreference: 'Mouse',
          startTime: new Date().toISOString(),
          userAgent: 'Test Browser'
        },
        trials: [
          {
            dataSet: 1,
            trialNumber: 1,
            time: 450,
            distance: 200,
            width: 50,
            startX: 310.5,
            startY: 200.0,
            targetX: 410.5,
            targetY: 200.0,
            hitX: 408.2,
            hitY: 198.5,
            ID: 2.321,
            IDe: 2.5,
            throughput: 5.56
          }
        ]
      })
    }
  };
  
  var result = doPost(testData);
  Logger.log(result.getContent());
  
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('FittsLaw_Study_Data');
  if (sheet) {
    Logger.log('✅ Sheet created successfully!');
    Logger.log('Rows: ' + sheet.getLastRow());
  }
}
