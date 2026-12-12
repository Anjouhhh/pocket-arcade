# Pocket Arcade: notes

## What I built

A single page that is the drawing set for an invented handheld, the PA-1. The page has four sheets.

1. **Outline**: an orthographic front view and side view, dimensioned in mm. They plot themselves in like a pen plotter on load. The numbered balloons describe each part and link to the exploded view.
2. **Exploded**: nine CSS-3D layers that separate as you scroll. You can drag to turn the stack. A bill of materials is cross-linked to the layers: pick a row or a balloon and that part lights up.
3. **Board**: the main PCB, with a real-looking route from every button pad to the microcontroller. It is live: press a key and that signal's trace lights up on its way to U1.
4. **Play**: the console itself.
   - Slide the power switch or press any button. It boots, and you choose a cartridge from the rack or the menu; the cartridge visibly seats in the slot.
   - A test bench beside it shows the 8-bit input register, frame time, and an oscilloscope on the speaker output.

Everything comes from one geometry file in millimetres (`js/geometry.js`), so the drawing, the exploded layers, the board and the playable console all agree on where every part sits. That consistency is what makes it read as one engineered object rather than four illustrations.

**The console** (`js/engine.js`):
- A 160×144 four-tone frame buffer with a fixed 60 Hz update.
- An original 3×5 bitmap font.
- One input register fed by keyboard, multi-touch and gamepad.
- WebAudio with two pulse channels and one noise channel.
- High scores in localStorage.

**The three games** are deliberately different kinds of play:
- **Circuit** (puzzle, turn-based): rotate trace tiles until current reaches every LED. Each board is a random spanning tree, so it always has exactly one solution and a known par.
- **Spark** (reflex runner): jump gaps, capacitors and patrolling resistor bugs. It uses variable jump height, coyote time and a jump buffer.
- **Descent** (physics lander): rotate and thrust onto a pad, with limited fuel and wind from level 3. B auto-levels the probe. The small ×3 pad trades safety for score.

Controls: arrows/WASD, Z/J/Space = A, X/K = B, Enter = Start (pause), Shift = Select, or tap the console. "Play full screen" gives the console the whole viewport on phones.

It's a static site: no build step, no dependencies, no network requests. Classic scripts rather than modules, so `index.html` also works when opened straight from disk. Fonts are a system stack (Bahnschrift / DIN Alternate) so nothing is fetched.

## How it was checked

- Rendered at 1440×900, 1280×800, 1024×768, tablet (768×1024) and phone (375×812).
- Played each game in the browser with scripted input through a test hook (`PA.step(n)` advances the console n frames).
  - **Circuit**: a solver cleared boards with real button presses.
  - **Spark**: an autopilot played thousands of frames to find unfair deaths.
  - **Descent**: an autopilot landed on both pads.
- Real clicks on the D-pad, including diagonals, and on A.

### Real-time suite (`tests/e2e.py`)

21 checks in headless Chromium, using real time, real keys and real touch. Run it with `python tests/e2e.py`. It needs Python Playwright and reuses any Chromium build already on the machine. Screenshots go to `tests/out/`.

What it covers:
- the plotter animation, and the stack exploding as you scroll
- the balloon link gliding to its part
- live board traces
- power-on and boot
- the speaker producing signal
- Spark holding 60 fps
- auto-pause when scrolled away, and the pause menu
- all three games starting
- arrow keys still scrolling the page outside the game
- reduced motion, and loading from disk
- no horizontal overflow at five sizes, and the console keeping its shape
- on an emulated phone: tapping balloons and buttons, two thumbs at once, full-screen mode
- that no request ever leaves the page

Headless Chromium paints in software, so its frame rates are a worst case. The same pages measured with the laptop's GPU ran at the display's full 160 Hz everywhere.

## Fixes made from testing

- **Spark**: the first autopilot runs died mostly on capacitors placed in landing zones. Hazards now keep a jump's length clear before and after them, and ledges forgive a few pixels. Median survival roughly doubled, and deaths are now spread across all four causes.
- **Descent**: the ×3 pad was sometimes narrower than the probe's legs, so the bot couldn't land on it. It now has a 14 px minimum. Crash messages list every cause ("TOO FAST, OFF THE PAD"), not just the first one. A soft ceiling keeps the probe out from under the instrument bar.
- **Circuit**: boards are capped at 9×7 because 10×8 tiles became unreadable at 160 px.
- **Input**:
  - A tap shorter than one frame used to be lost. Presses now latch for at least one frame.
  - Two presses landing between the same pair of frames used to merge into one. Now any fresh press counts.
  - Enter (Start) used to fire whatever page button still had focus from an earlier click, scrolling the page away mid-game. While you play, only the Play sheet's own buttons keep Enter/Space, so keyboard users can still tab to Mute or Full screen.
- **Speed**: the console's drop shadow was a CSS filter, so the browser re-blurred the whole console every time the screen changed. Under software rendering that meant 17 fps. It's now a static shadow behind the body, and the game holds 60 fps.
- **Touch targets**: the drawing's numbered balloons were about 12 px across on a phone. Each now has an invisible 29 px hit circle.
- **Full screen on phones**: the close button sat on top of the cartridge. Also, the console box didn't keep the artwork's shape on phones, so the shadow showed as a dark rim and the game screen sat a few pixels off its bezel. The console is now sized by width everywhere.
- **Layout**:
  - The title block overlapped the drawings, so it moved.
  - The console could fall off the bottom of short screens, so it's height-clamped.
  - Full-screen mode was painted over by the footer (a stacking bug).
  - "In view" checks now watch the console itself, not its tall section.

## What I cut, and why

- **Music.** Sound is limited to effects and the boot chime. A tracker and songs would have been a second project, and none of the three games needs one to be fun.
- **A fourth game** (a two-player duel). Three different genres meet the brief. A fourth would have been the weakest of the set and taken time from polish.
- **A top view and section views** on the outline sheet. The exploded view already shows depth better than a section would.
- **The real Fullscreen API.** It is inconsistent on iOS and leaves the page in odd states. A CSS full-screen mode works everywhere and is reversible with Esc.
- **Save states and settings menus** on the console. Only high scores, volume and mute persist. The rest felt like scope creep for a demo object.

## Known limits

- The exploded view is a CSS-3D stack of flat layers, not a 3D model. Turning the stack too far shows them as planes.
- On a machine without graphics acceleration, the exploded view scrolls at about 13 fps in a large window (60 at phone size). It composites 18 transformed layers, which a GPU does for free. I kept the effect rather than flatten the sheet for that case.
- Audio starts only after the first click or key press (browser autoplay rules).
- `.claude/launch.json` holds a one-line local server config (python http.server on port 8765) for previewing. The site itself doesn't need it.
