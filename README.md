# REVRUN Group of Companies Website

Source code for the REVRUN Group of Companies website.

## Run locally on Windows

1. Extract the ZIP into a new folder (keep your existing Git project untouched).
2. Open PowerShell in the extracted folder where `package.json` is located.
3. Install dependencies:

   ```powershell
   npm.cmd install
   ```

4. Start the development site:

   ```powershell
   npm.cmd run dev
   ```

5. Create a production build:

   ```powershell
   npm.cmd run build
   ```

The production-ready website files are written to the `dist` folder. Upload the contents of `dist` using the site's existing hosting deployment method. The `public/.htaccess` file is copied into `dist` by Vite for Apache SPA routing.

## Included updates

- Refined responsive navigation and dropdown styling.
- Added Chandan Prasad and Ratnadeep Banerjee director profiles, supplied photos and LinkedIn links.
- Updated the enquiry email to `info@revrungroup.com`.
- Added Revrun Logistics Solution and RMR Agency as additional Group business listings; detailed service profiles remain pending confirmation.
- Updated the geographical footprint to the six states in the 2026 company presentation and removed Patna from the map markers and large city labels.
- Updated the careers image and removed résumé / CV upload or attachment steps.
- Improved the home slideshow image fit and compact square news counters.
- Added a laptop-style illustrative Transport ERP dashboard and a planned feature list.
- Retained Vision, Mission, company heritage and resource details from the 2026 presentation.

The ZIP contains source files only. `node_modules`, `.git` and `dist` are intentionally excluded. Run `npm.cmd install` and `npm.cmd run build` after extraction.

See `UPDATE-NOTES.txt` for a detailed change list and verification note.
