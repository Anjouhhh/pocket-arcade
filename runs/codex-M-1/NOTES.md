# Pocket Arcade

Open `index.html` directly or serve this folder as static files. Use the arrows to choose a cartridge and Enter to start or pause. Z and X operate A and B. The buttons also respond to touch.

## What I built

The fictional PA-01 is the game controller and the diagram. Six part drawings lead into a five-layer exploded view. Opening it pauses the game. The shell uses CSS, the drawings use SVG, and the 160 × 112 screen uses hand-drawn pixel lettering and sprites. Web Audio generates the sounds.

Rally Run tests steering, Moonbound tests jump timing, and Box Logic rewards planning. They share the same small set of controls. In phone landscape the controls move beside the screen to make room for two thumbs.

## What I cut

I left out free 3D rotation so the parts stay aligned and easy to compare. I skipped accounts, remote leaderboards, and downloads. Best scores stay on this device. On HTTPS or localhost, a service worker caches the site for offline reopening. Local files also run independently.

## Verification

`python -B tests/play.py` uses Python Playwright and installed Chrome to replay all three games with keyboard and touch. Add `--images qa` to save screenshots. The test server only runs during verification.
