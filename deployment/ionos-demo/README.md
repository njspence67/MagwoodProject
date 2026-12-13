# Static demo deployment

Upload the contents of this directory to the IONOS webspace folder `demo/` (alongside existing site folders, never over the landing page). Then the demo URL should be `https://herd.thesimplehomestead.com/demo/`.

The public landing-page source is not in this repository. Once the site owner provides it or edit access, update the Explore demo buttons from `#demo` to `/demo/`, preserving the existing landing page content and layout.

This is a static prototype with illustrative records. It has no authentication, production database, or backend connection.

The client approved public access to the reviewed vaccination and tag-history records. The current GitHub Pages demo is published at https://njspence67.github.io/MagwoodProject/ from `prototype/`. Keep unreviewed roster data, credentials, and other private client records out of public artifacts.

New demo events save only in the visitor's browser local storage and can be removed with the **Reset demo** button. They are not shared with the ranch or other devices and are not backed up.

The event form captures type-specific details for actual and expected births, weights (lb/kg), treatments (product and dose as entered), tag changes, paddock moves, and grass/feed length observations. Expected dates are entered manually and can be marked approximate; the demo does not calculate due dates. Length observations retain the entered unit and location, appear on the Grazing view, and are stored only in that browser. They do not calculate target lengths or provide grazing advice.
