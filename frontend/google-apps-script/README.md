# Website feedback: Google Sheets + Apps Script

The Home page's existing **Share Your Experience** form uses this flow:

```text
Website → Apps Script Web App → Google Sheet
Google Sheet → Apps Script Web App → Website (public feedback)
```

## 1. Create the Google Sheet

1. Sign in to the Google account that will own the feedback.
2. Create a new Google Sheet, for example **ARZIN AI Website Feedback**.
3. Copy the spreadsheet ID from its URL. It is the text between `/d/` and `/edit`.
4. The Apps Script creates a tab named `Feedback` and adds these headers on first use. If you already have the original four columns, it adds `Name` and `Role` to the header row:

   | Date/Time | Rating | Feedback | Approved | Name | Role |
   | --- | ---: | --- | --- | --- | --- |

   `Name` and `Role` are used for named reviews. The `Approved` column is retained for compatibility, but new submissions are published immediately and the public endpoint does not filter on this column. Because submissions appear without moderation, only deploy this behavior if you are comfortable with user-submitted text becoming public immediately. The Sheet itself remains private. Do not share edit access with website visitors.

## 2. Add the Apps Script

1. In the Sheet, choose **Extensions → Apps Script**.
2. Replace the editor contents with [`Code.gs`](./Code.gs).
3. At the top of `Code.gs`, replace `PASTE_YOUR_GOOGLE_SHEET_ID_HERE` with the spreadsheet ID copied above.
4. Save the project. The script uses the sheet named `Feedback` and creates the tab/headers if needed.

## 3. Deploy as a Web App

1. In Apps Script, choose **Deploy → New deployment**.
2. Select the gear icon and choose **Web app**.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone** so public website visitors can submit feedback and read published feedback. This does **not** give them access to edit or open the Sheet; the script accesses it as its owner.
5. Choose **Deploy** and authorize the requested Sheet access as the Sheet owner.
6. Copy the Web App URL ending in `/exec`.

If your organization's Google Workspace policy does not allow **Anyone**, an administrator must enable public Web App access or the website cannot use this public endpoint.

## 4. Configure the frontend

Open [`feedbackApi.js`](../src/lib/feedbackApi.js) and replace the single value near the top:

```js
export const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL';
```

with the deployed `/exec` URL, for example:

```js
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/DEPLOYMENT_ID/exec';
```

Do not put the Sheet ID or any credentials in the frontend.

## 5. Test submission and display

1. Open the deployed website and submit a name, rating, and review.
2. Confirm a row appears in the `Feedback` tab with the current time and `Approved` set to `YES`.
3. The new review should appear in the testimonials section immediately and on subsequent page loads. The public endpoint returns valid feedback regardless of the `Approved` cell.
4. For a direct read test, open the deployed `/exec` URL in a browser. It should return a JSON array, initially `[]` if there are no submissions.

You can also test POST from PowerShell after replacing the URL:

```powershell
$url = 'https://script.google.com/macros/s/DEPLOYMENT_ID/exec'
$body = '{"rating":5,"name":"Test visitor","role":"Tester","feedback":"Excellent website"}'
Invoke-RestMethod -Uri $url -Method Post -ContentType 'text/plain;charset=utf-8' -Body $body
```

## Updating the deployment

After changing `Code.gs`, choose **Deploy → Manage deployments**, edit the Web App deployment, select **New version**, and deploy it. The `/exec` URL usually remains the same; verify it in the deployment details.

## Troubleshooting

- **CORS or preflight error:** The frontend intentionally sends the JSON body as `text/plain;charset=utf-8`, a browser-simple request that avoids the `application/json` preflight. Use the deployed `/exec` URL, not the Apps Script editor URL or a `/dev` test URL. Do not change the request to `application/json`. Test the `/exec` GET URL directly in a browser.
- **Google sign-in or permission page:** Check the deployment's **Who has access** setting and ensure **Execute as** is **Me**. Re-deploy and authorize the script as the Sheet owner if prompted.
- **Script cannot open the Sheet:** Check that `SPREADSHEET_ID` is copied exactly, that the deploying Google account can edit the Sheet, and that the deployment was updated after the ID was entered.
- **Review submits but does not appear:** Confirm the latest Apps Script version is deployed and reload the website.
- **Old code still running:** Create a new deployment version using **Deploy → Manage deployments**. Saving the editor alone does not update an existing versioned deployment.
- **Website says it cannot load or submit:** Confirm the configured frontend URL ends with `/exec`, the deployment is public, and the browser has network access to Google Apps Script.
