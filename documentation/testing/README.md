# Testing evidence

The Postman collection was executed against `http://localhost:3000` with Newman on 12 December 2026. Its captured CLI output is in `newman-run.txt`: 9 requests, 18 assertions, and 0 failures. Additional Node.js `fetch` checks verified the page, its CSS/JS/logo assets, and valid and invalid contact submissions.

No Postman UI screenshots are included. To capture genuine screenshots manually:

1. Start the API with `cd "Osumare backend"` followed by `npm start`.
2. Import `../../postman/Task-Management-API.postman_collection.json` into Postman.
3. Run the requests in the collection order. The create request saves the returned task ID for the following requests.
4. Capture the Postman response pane showing the request URL, status, and JSON body for create, retrieve, update, delete, validation, and invalid-ID cases.
5. Save only screenshots of responses you actually ran, using descriptive filenames in this directory.

The collection was run with Newman (Postman's CLI runner). To capture screenshots, run it in the Postman desktop app and save the real response panes in this directory.
