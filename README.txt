BLACKJACK 21 — iPhone web app

QUICK INSTALL (on a Mac or PC)
1. Unzip Blackjack21.zip. Keep all files together.
2. Go to https://app.netlify.com/drop and sign in if asked.
3. Drag the unzipped blackjack21 folder (the folder containing index.html)
   onto the deployment area. A static HTTPS website URL will be created.
4. Open that URL in Safari on your iPhone.
5. Tap Share > Add to Home Screen. If offered, enable Open as Web App.
6. Tap Add. Launch the app from your home screen while online once.
   In Settings, look for “Offline cache ready.”

ALTERNATIVE: GitHub Pages (public repository)
Upload all the website files into a repository root, then enable Pages
from the main branch root in repository Settings > Pages. Open its HTTPS URL.

LOCAL TEST (optional): run `python3 -m http.server 8000` from this folder and
open http://localhost:8000 on the same computer. Opening index.html directly
works for ordinary play in many desktop browsers but not offline installation.

FEATURES
- Six decks, virtual $1,000 bankroll, 3:2 blackjack, double after splitting.
- Hit/stand on soft 17 setting, up to four split hands, no resplit of split aces.
- No insurance or surrender. Split 21 pays 1:1, not 3:2.
- Hints, training, free play; separate untimed strategy drills.
- On-device saved session, bankroll chart, and recent decisions.
- Offline service worker and home-screen icons. No external scripts or analytics.

NOTES
This is an educational simulation. It does not connect to money or gambling
services. Stats are local to the browser installation; clearing site data may
remove them. A host may require a free account or impose usage limits. Core
rules were tested in Node; iPhone installation and offline behavior were not
verified on a physical device. No live website has been deployed.
