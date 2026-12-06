# Pocket Week setup

Google Calendar stays the source. The public page contains sample events only. Live mode requires your own Google Apps Script deployment. Use your personal Google account only.

1. Open [Apps Script](https://script.google.com/home/projects/create). Paste [Code.gs](Code.gs) into the editor. In Project settings enable showing appsscript.json. Replace that file with the manifest below and save.
2. In Pocket Week choose Connect and Generate key. Copy the key to your password manager. In Apps Script → Project settings → Script properties add KEY with that value. Optionally add WORK with the calendar ID of the calendar shared with your personal account. Only add it if permitted by your employer. Never put either value in GitHub or the Notion URL.
3. Deploy → New deployment → Web app. Execute as Me, access Anyone. This exposes a callable endpoint. The script checks your key before reading events. Authorize only your reviewed personal script with read-only calendar access. If your organization blocks deployment, stop. Copy the /exec URL.
4. In the widget inside Notion enter your own deployment URL and key. Confirm a known event and work availability before relying on it. The widget requests fresh data every two minutes while visible, on return and on refresh. Network or cross-origin restrictions may prevent connection.

The key and endpoint together grant read access to primary titles and times and optional work busy intervals within roughly three months of today. Anyone with both can read them. The key stays in widget memory until Lock or reload and travels to your script over HTTPS. Trust the code and whoever can update the hosting repository. To revoke access delete KEY or archive the deployment. Lock before sharing your screen. Google processes requests and anonymous callers can consume script quota. No invitations, descriptions, locations or write access are needed.

```json
{"timeZone":"Asia/Seoul","runtimeVersion":"V8","dependencies":{"enabledAdvancedServices":[{"userSymbol":"Calendar","serviceId":"calendar","version":"v3"}]},"oauthScopes":["https://www.googleapis.com/auth/calendar.readonly"]}
```