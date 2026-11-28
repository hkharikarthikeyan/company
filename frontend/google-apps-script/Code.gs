const SPREADSHEET_ID = '1FNDtPoK-ZYfBWTf3yZJRcX6MzamFUhPDcWHCLMNPbxw';
const SHEET_NAME = 'Feedback';
const HEADERS = ['Date/Time', 'Rating', 'Feedback', 'Approved', 'Name', 'Role'];
const MAX_FEEDBACK_LENGTH = 1000;
const MAX_NAME_LENGTH = 100;
const MAX_ROLE_LENGTH = 120;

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
  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const role = typeof payload.role === 'string' ? payload.role.trim() : '';

  if (typeof rating !== 'number' || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return jsonOutput_({ success: false, message: 'Rating must be between 1 and 5.' });
  }
  if (!feedback || feedback.length > MAX_FEEDBACK_LENGTH) {
    return jsonOutput_({
      success: false,
      message: `Feedback must contain 1 to ${MAX_FEEDBACK_LENGTH} characters.`,
    });
  }
  if (name.length > MAX_NAME_LENGTH || role.length > MAX_ROLE_LENGTH) {
    return jsonOutput_({ success: false, message: 'Name or role is too long.' });
  }

  try {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = getFeedbackSheet_();
      const safeValues = [feedback, name, role].map((value) => (
        /^[=+\-@]/.test(value) ? `'${value}` : value
      ));
      sheet.appendRow([new Date(), rating, safeValues[0], 'YES', safeValues[1], safeValues[2]]);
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
    const publicFeedback = rows
      .filter((row) => Number.isInteger(Number(row[1])) && Number(row[1]) >= 1 && Number(row[1]) <= 5)
      .filter((row) => typeof row[2] === 'string' && row[2].trim())
      .map((row) => ({
        rating: Number(row[1]),
        feedback: row[2].trim(),
        date: row[0] instanceof Date
          ? Utilities.formatDate(row[0], Session.getScriptTimeZone(), 'dd MMM yyyy')
          : '',
        name: typeof row[4] === 'string' ? row[4].trim() : '',
        role: typeof row[5] === 'string' ? row[5].trim() : '',
      }))
      .reverse();

    return jsonOutput_(publicFeedback);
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
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  } else {
    const currentHeaders = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
    HEADERS.forEach((header, index) => {
      if (!currentHeaders[index]) sheet.getRange(1, index + 1).setValue(header);
    });
  }

  return sheet;
}

function jsonOutput_(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
