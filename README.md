# Assignment Upload Portal

A simple Node.js & Express-based application that allows students to submit single or multiple assignments (up to 5 at once).

## Project Features
- **Single File Upload**: Upload an assignment file along with Name and Roll Number.
- **Multiple File Upload**: Upload up to 5 assignment files in a single submission.
- **All Submissions**: View a lists of all uploaded assignments.
- **Delete Submission**: Delete a submission, which automatically deletes the record and removes the file from disk.
- **Vercel Compatibility**: Configured to write and serve files from the system temporary directory (`os.tmpdir()`), overcoming the read-only filesystem limit of Vercel serverless functions.

## Technical Stack
- **Backend**: Node.js, Express.js
- **File Upload**: Multer
- **Database**: Local JSON database (`data.json`)
- **Frontend**: HTML5, Vanilla JavaScript

## Running Locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the local server:
   ```bash
   node server.js
   ```
3. Open the portal at: `http://localhost:3000`
