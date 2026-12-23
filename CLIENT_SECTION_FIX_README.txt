REVRUN CLIENT SECTION HOMEPAGE FIX

This patch fixes the missing client section on the main REVRUN Group homepage.
The earlier full website ZIP defined ClientFocus and its logos but only rendered
it on the legacy LogisticsHomePage. This corrected src/App.jsx adds <ClientFocus />
to the main HomePage immediately after GroupCapabilityStrip.

Apply this patch to: Desktop\REVRUN WEBSITE GITHUB\src\App.jsx

Replace the existing App.jsx with the one in this ZIP, then run from the
REVRUN WEBSITE GITHUB folder:
  npm.cmd run build
  npm.cmd run dev -- --port 5175

The package assumes the client images already exist at public/client-logos/,
which the original REVRUN portfolio repository contains.
