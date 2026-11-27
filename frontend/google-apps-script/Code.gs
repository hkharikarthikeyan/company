const SPREADSHEET_ID = 'PASTE_YOUR_GOOGLE_SHEET_ID_HERE';
const SHEET_NAME = 'Feedback';
const HEADERS = ['Date/Time', 'Rating', 'Feedback', 'Approved'];
const MAX_FEEDBACK_LENGTH = 1000;

function doPost(event) {
  let payload;
  try {
    payload = JSON.parse(event && event.postData ? event.postData.contents : '');
  } catch (error) {
    return jsonOutput_({ success: false, message: 'Invalid request data.' });
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return jsonOutput_({ success: false, message: 'Invalid request data.' });
  }

  const rating = payload.rating;
  const feedback = typeof payload.feedback === 'string' ? payload.feedback.trim() : '';

  if (typeof rating !== 'number' || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return jsonOutput_({ success: false, message: 'Rating must be between 1 and 5.' });
  }
  if (!feedback || feedback.length > MAX_FEEDBACK_LENGTH) {
    return jsonOutput_({
      success: false,
      message: `Feedback must contain 1 to ${MAX_FEEDBACK_LENGTH} characters.`,
    });
  }

  try {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = getFeedbackSheet_();
      const sheetFeedback = /^[=+\-@]/.test(feedback) ? `'${feedback}` : feedback;
      sheet.appendRow([new Date(), rating, sheetFeedback, 'NO']);
    } finally {
      lock.releaseLock();
    }
    return jsonOutput_({ success: true, message: 'Feedback submitted successfully.' });
  } catch (error) {
    console.error(error);
    return jsonOutput_({ success: false, message: 'Unable to save feedback.' });
  }
}

function doGet() {
  try {
    const sheet = getFeedbackSheet_();
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return jsonOutput_([]);

    const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    const approvedFeedback = rows
      .filter((row) => String(row[3]).trim().toUpperCase() === 'YES')
      .filter((row) => Number.isInteger(Number(row[1])) && Number(row[1]) >= 1 && Number(row[1]) <= 5)
      .filter((row) => typeof row[2] === 'string' && row[2].trim())
      .map((row) => ({
        rating: Number(row[1]),
        feedback: row[2].trim(),
        date: row[0] instanceof Date
          ? Utilities.formatDate(row[0], Session.getScriptTimeZone(), 'dd MMM yyyy')
          : '',
      }))
      .reverse();

    return jsonOutput_(approvedFeedback);
  } catch (error) {
    console.error(error);
    return jsonOutput_({ success: false, message: 'Unable to load feedback.' });
  }
}

function getFeedbackSheet_() {
  if (!SPREADSHEET_ID || SPREADSHEET_ID === 'PASTE_YOUR_GOOGLE_SHEET_ID_HERE') {
    throw new Error('Configure SPREADSHEET_ID before deployment.');
  }

  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }

  return sheet;
}

function jsonOutput_(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
