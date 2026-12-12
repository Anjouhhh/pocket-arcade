"""Real-time end-to-end checks for Pocket Arcade, in headless Chromium.

Run from anywhere:  python tests/e2e.py
Screenshots go to tests/out/. The browser's throwaway profile goes to TEMP; to keep even that
inside the project, run (PowerShell):
    $env:TEMP = "$PWD\\.tools\\tmp"; $env:TMP = $env:TEMP; mkdir -Force $env:TEMP; python tests/e2e.py
Needs Python Playwright. If its own Chromium build is missing it reuses any build another
Playwright left in %LOCALAPPDATA%\\ms-playwright, or the one named by PA_CHROMIUM.
"""
import functools
import http.server
import json
import pathlib
import statistics
import sys
import threading
import time

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "tests" / "out"
OUT.mkdir(parents=True, exist_ok=True)

results = []


def check(name):
    """Decorator that runs the check immediately and records the outcome."""
    def run(fn):
        t0 = time.time()
        try:
            results.append((name, True, fn()))
        except Exception as e:  # keep going, report at the end
            results.append((name, False, f"{type(e).__name__}: {e}"))
        print(f"[{'ok' if results[-1][1] else 'FAIL'}] {name} ({time.time() - t0:.1f}s) {results[-1][2]}", flush=True)
        return fn
    return run


def expect(cond, msg):
    if not cond:
        raise AssertionError(msg)


# ---------- static server for the project folder ----------
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
threading.Thread(target=httpd.serve_forever, daemon=True).start()
BASE = f"http://127.0.0.1:{httpd.server_address[1]}"
URL = BASE + "/index.html"

# in-page helpers
SVG_POINT = """([x, y]) => { const svg = document.querySelector('.console-svg'); const m = svg.getScreenCTM();
  const p = new DOMPoint(x, y).matrixTransform(m); return [p.x, p.y]; }"""
FRAME_STATS = """async (ms) => { const t = []; const end = performance.now() + ms;
  await new Promise(res => { const f = (ts) => { t.push(ts); if (ts < end) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
  const d = t.slice(1).map((v, i) => v - t[i]).sort((a, b) => a - b);
  return { n: d.length, median: d[d.length >> 1], p95: d[Math.floor(d.length * 0.95)], max: d[d.length - 1], engineMs: PA.sys.frameMs }; }"""
AUDIO_PEAK = """async (ms) => { const an = PA.audio.analyser; if (!an) return -1; const buf = new Uint8Array(an.fftSize);
  let peak = 0; const end = performance.now() + ms;
  while (performance.now() < end) { an.getByteTimeDomainData(buf); for (const v of buf) peak = Math.max(peak, Math.abs(v - 128));
    await new Promise(r => setTimeout(r, 15)); }
  return peak; }"""


def wire(page, log):
    page.on("console", lambda m: m.type == "error" and log["errors"].append(m.text))
    page.on("pageerror", lambda e: log["errors"].append(str(e)))
    page.on("request", lambda r: log["requests"].append(r.url))


def to_console(page):
    page.evaluate("document.querySelector('#console').scrollIntoView({block: 'center', behavior: 'instant'})")
    page.wait_for_timeout(400)


def overflow(page):
    return page.evaluate("document.documentElement.scrollWidth - innerWidth")


def find_browser():
    """Use Playwright's own build if present, else any Chromium another Playwright left on this machine."""
    import os
    if os.environ.get("PA_CHROMIUM"):
        return os.environ["PA_CHROMIUM"]
    base = pathlib.Path(os.environ.get("LOCALAPPDATA", "")) / "ms-playwright"
    for d in sorted(base.glob("chromium_headless_shell-*"), reverse=True):
        exe = d / "chrome-headless-shell-win64" / "chrome-headless-shell.exe"
        if exe.exists():
            return str(exe)
    return None


with sync_playwright() as p:
    try:
        browser = p.chromium.launch(headless=True)
    except Exception:
        browser = p.chromium.launch(headless=True, executable_path=find_browser())
    print("browser", browser.version, flush=True)

    # ======================= desktop, real time =======================
    log = {"errors": [], "requests": []}
    ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    wire(page, log)
    page.goto(URL)
    page.wait_for_load_state("networkidle")

    @check("hero plots itself in, then settles")
    def _():
        expect(page.locator("#sheet-1.plotting").count() == 1, "no .plotting class at load")
        page.wait_for_timeout(1200)
        page.screenshot(path=str(OUT / "desktop-hero-plotting.png"))
        page.wait_for_selector("#sheet-1.plotted", timeout=6000)
        page.wait_for_timeout(600)
        page.screenshot(path=str(OUT / "desktop-hero.png"))
        return "plotting -> plotted"

    @check("scrolling explodes the stack and the title block follows")
    def _():
        top = page.evaluate("document.querySelector('#sheet-2').offsetTop")
        page.evaluate(f"scrollTo({{top: {top}, behavior: 'instant'}})")
        page.mouse.move(400, 450)
        seps, cur = [], None
        for i in range(14):
            page.mouse.wheel(0, 180)
            page.wait_for_timeout(120)
            seps.append(float(page.locator("#xp-sep").inner_text().split()[0]))
            if i == 7:
                cur = page.locator(".tb-sheets a[aria-current='true']").get_attribute("data-sheet")
        page.screenshot(path=str(OUT / "desktop-exploded.png"))
        expect(seps[-1] > seps[0] + 40, f"separation barely moved: {seps}")
        expect(all(b >= a - 0.5 for a, b in zip(seps, seps[1:])), f"separation not monotonic: {seps}")
        expect(cur == "2", f"title block says sheet {cur}")
        return f"separation {seps[0]:.0f} -> {seps[-1]:.0f} mm, title block on sheet {cur}"

    @check("balloon link glides to the part in the exploded view")
    def _():
        page.evaluate("scrollTo({top: 0, behavior: 'instant'})")
        page.wait_for_timeout(200)
        page.locator(".balloon[data-part='4'] .b-ring").click()
        page.locator("#ga-detail [data-goto]").click()
        page.wait_for_timeout(1800)
        y = page.evaluate("scrollY")
        s2 = page.evaluate("[document.querySelector('#sheet-2').offsetTop, document.querySelector('#sheet-2').offsetHeight]")
        detail = page.locator("#xp-detail").inner_text()
        expect(s2[0] <= y <= s2[0] + s2[1], f"scrollY {y} not inside sheet 2 {s2}")
        expect(detail.startswith("4."), f"detail shows {detail[:30]!r}")
        return f"scrollY {y:.0f} inside sheet 2, detail '{detail[:28]}'"

    @check("arrow keys scroll the page when the console is not in view")
    def _():
        page.evaluate("scrollTo({top: 0, behavior: 'instant'})")
        page.wait_for_timeout(200)
        page.keyboard.press("ArrowDown")
        page.wait_for_timeout(400)
        y = page.evaluate("scrollY")
        expect(y > 0, "ArrowDown did not scroll")
        return f"scrollY after ArrowDown {y:.0f}"

    @check("board traces light from the keyboard")
    def _():
        page.evaluate("document.querySelector('#board-fig').scrollIntoView({block: 'center', behavior: 'instant'})")
        page.wait_for_timeout(300)
        page.keyboard.down("ArrowLeft")
        page.keyboard.down("x")
        page.wait_for_timeout(100)
        live = page.evaluate("[...document.querySelectorAll('.route.live')].map(r => r.dataset.btn)")
        page.screenshot(path=str(OUT / "desktop-board-live.png"))
        page.keyboard.up("ArrowLeft")
        page.keyboard.up("x")
        page.wait_for_timeout(100)
        after = page.locator(".route.live").count()
        expect("left" in live and "b" in live, f"live routes {live}")
        expect(after == 0, f"{after} routes still lit after release")
        return f"lit {sorted(set(live))}, cleared on release"

    @check("console powers on from a key and boots to the menu in real time")
    def _():
        to_console(page)
        expect(page.evaluate("PA.sys.state") == "off", "console was already on")
        page.keyboard.press("z")
        page.wait_for_function("PA.sys.state === 'menu'", timeout=8000)
        page.wait_for_timeout(600)
        status = page.locator("#b-status").inner_text()
        expect("menu" in status.lower(), f"bench status {status!r}")
        page.screenshot(path=str(OUT / "desktop-menu.png"))
        return f"bench: {status!r}"

    @check("audio context runs and the speaker carries sound")
    def _():
        state = page.evaluate("PA.audio.ctx && PA.audio.ctx.state")
        page.keyboard.press("ArrowDown")
        peak = page.evaluate(AUDIO_PEAK, 400)
        expect(state == "running", f"AudioContext {state}")
        expect(peak > 2, f"analyser peak {peak}")
        return f"context {state}, analyser peak {peak}/128"

    @check("Spark plays in real time at a steady 60 fps")
    def _():
        page.keyboard.press("z")  # spark is selected (one down from circuit)
        page.wait_for_function("PA.sys.state === 'game' && PA.sys.game.id === 'spark'", timeout=4000)
        page.keyboard.press("z")  # start the run
        page.evaluate("window.__frames = 0; PA.sys.on('frame', () => window.__frames++)")
        t0 = time.time()
        stats = None
        for i in range(6):
            page.keyboard.down("z"); page.wait_for_timeout(180); page.keyboard.up("z")
            if i == 2:
                stats = page.evaluate(FRAME_STATS, 1500)
            else:
                page.wait_for_timeout(350)
        secs = time.time() - t0
        frames = page.evaluate("window.__frames")
        page.screenshot(path=str(OUT / "desktop-spark.png"))
        g = page.evaluate("({sys: PA.sys.state, state: PA.sys.game.state, dist: PA.sys.game.dist|0})")
        status = page.locator("#b-status").inner_text()
        expect(g["sys"] == "game", f"console left the game: {g}")
        expect(frames / secs > 50, f"only {frames} frames in {secs:.1f}s")
        expect(stats["median"] < 20, f"frame pacing {stats}")
        return (f"{frames / secs:.0f} frames/s, rAF median {stats['median']:.1f} ms, p95 {stats['p95']:.1f}, "
                f"engine {stats['engineMs']:.2f} ms/frame; {g}; bench {status!r}")

    @check("game pauses itself when scrolled out of view")
    def _():
        if page.evaluate("PA.sys.game.state") == "dead":
            page.wait_for_timeout(900); page.keyboard.press("z")
        page.wait_for_function("PA.sys.game.state === 'run'", timeout=3000)
        page.evaluate("scrollTo({top: 0, behavior: 'instant'})")
        page.wait_for_timeout(400)
        st = page.evaluate("PA.sys.state")
        expect(st == "pause", f"state {st}")
        return "state 'pause' after scrolling away"

    @check("pause menu works from real keys: resume, then back to menu")
    def _():
        S = ("(() => { const a = document.activeElement; return `${PA.sys.state}/${PA.sys.game ? PA.sys.game.state : '-'}/p${PA.sys.pauseIndex}"
             " y${scrollY | 0} focus=${a.tagName}${a.id ? '#' + a.id : ''}.${a.getAttribute('class') || ''}${a.matches(':focus-visible') ? ':fv' : ''}`; })()")
        trail = []
        to_console(page)
        trail.append(("back in view", page.evaluate(S)))
        for key, label, wait in [("z", "A = resume", 200), ("Enter", "Start = pause", 150),
                                 ("ArrowDown", "down", 100), ("ArrowDown", "down", 100), ("z", "A = back to menu", 300)]:
            page.keyboard.press(key)
            page.wait_for_timeout(wait)
            trail.append((label, page.evaluate(S)))
        expect(trail[1][1].startswith("game/"), f"resume failed: {trail}")
        expect(trail[-1][1].startswith("menu/"), f"did not reach the menu: {trail}")
        return " -> ".join(f"{a}: {b}" for a, b in trail)

    @check("Descent and Circuit start from the menu in real time")
    def _():
        for _ in range(3):  # the menu remembers the last game; step until Descent is selected
            if page.evaluate("PA.sys.games[PA.sys.menuIndex].id") == "descent":
                break
            page.keyboard.press("ArrowDown"); page.wait_for_timeout(120)
        page.keyboard.press("z")
        page.wait_for_function("PA.sys.state === 'game' && PA.sys.game.id === 'descent'", timeout=4000)
        page.keyboard.press("z")
        page.keyboard.down("z"); page.wait_for_timeout(700); page.keyboard.up("z")
        page.screenshot(path=str(OUT / "desktop-descent.png"))
        d = page.evaluate("({state: PA.sys.game.state, fuel: PA.sys.game.s.fuel|0})")
        page.locator(".cart-card[data-id='circuit']").click()
        page.wait_for_function("PA.sys.state === 'game' && PA.sys.game.id === 'circuit'", timeout=6000)
        page.keyboard.press("z")
        page.wait_for_timeout(300)
        page.screenshot(path=str(OUT / "desktop-circuit.png"))
        expect(d["fuel"] < 100, f"engine never fired: {d}")
        return f"descent {d}, circuit inserted from the rack"

    @check("keyboard users can still press the play sheet's own buttons")
    def _():
        to_console(page)
        page.locator("#btn-mute").focus()
        before = page.locator("#btn-mute").get_attribute("aria-pressed")
        state = page.evaluate("PA.sys.state")
        page.keyboard.press("Enter")
        page.wait_for_timeout(150)
        after = page.locator("#btn-mute").get_attribute("aria-pressed")
        state2 = page.evaluate("PA.sys.state")
        page.keyboard.press("Enter")  # unmute again
        expect(before != after, f"mute stayed {after}")
        expect(state == state2, f"Enter also drove the console: {state} -> {state2}")
        return f"Enter on Mute: aria-pressed {before} -> {after}, console stayed '{state2}'"

    @check("no requests leave the page and no errors on desktop")
    def _():
        foreign = [u for u in log["requests"] if not u.startswith(BASE)]
        expect(not foreign, f"foreign requests {foreign}")
        expect(not log["errors"], f"errors {log['errors']}")
        return f"{len(log['requests'])} requests, all to the local origin"

    ctx.close()

    # ======================= reduced motion =======================
    @check("reduced motion: drawing appears at once, no smooth scrolling")
    def _():
        c = browser.new_context(viewport={"width": 1280, "height": 800}, reduced_motion="reduce")
        pg = c.new_page()
        pg.goto(URL)
        plotted = pg.locator("#sheet-1.plotted").count()
        sb = pg.evaluate("getComputedStyle(document.documentElement).scrollBehavior")
        c.close()
        expect(plotted == 1 and sb == "auto", f"plotted={plotted} scroll-behavior={sb}")
        return "plotted at load, scroll-behavior auto"

    # ======================= opened straight from disk =======================
    @check("works opened from disk (file://)")
    def _():
        c = browser.new_context(viewport={"width": 1280, "height": 800})
        pg = c.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto((ROOT / "index.html").as_uri())
        ok = pg.evaluate("!!(window.PA && PA.sys && PA.sys.games.length === 3 && document.querySelector('#xp-world').children.length)")
        c.close()
        expect(ok and not errs, f"ok={ok} errors={errs}")
        return "engine, 3 games and exploded layers present"

    # ======================= sizes =======================
    @check("no horizontal overflow at five sizes")
    def _():
        out = {}
        for w, h in [(375, 812), (768, 1024), (1024, 768), (1280, 800), (1920, 1080)]:
            c = browser.new_context(viewport={"width": w, "height": h})
            pg = c.new_page()
            pg.goto(URL)
            pg.wait_for_load_state("networkidle")
            pg.evaluate("document.querySelector('#sheet-1').classList.add('plotted')")
            out[f"{w}x{h}"] = overflow(pg)
            ratio = pg.evaluate("(() => { const b = document.querySelector('#console').getBoundingClientRect(); return b.width / b.height; })()")
            if abs(ratio - 104 / 172) > 0.006:
                out[f"{w}x{h} console shape"] = round(ratio, 4)
            for sid in ["sheet-1", "sheet-3", "sheet-4"]:
                pg.evaluate(f"document.querySelector('#{sid}').scrollIntoView({{behavior: 'instant'}})")
                pg.wait_for_timeout(250)
                pg.screenshot(path=str(OUT / f"size-{w}x{h}-{sid}.png"))
            c.close()
        bad = {k: v for k, v in out.items() if v > 0}
        expect(not bad, f"overflow px {bad}")
        return "none"

    # ======================= phone, real touch =======================
    phone = dict(p.devices["iPhone 13"])
    phone.pop("default_browser_type", None)
    log = {"errors": [], "requests": []}
    ctx = browser.new_context(**phone)
    page = ctx.new_page()
    wire(page, log)
    page.goto(URL)
    page.wait_for_load_state("networkidle")
    cdp = ctx.new_cdp_session(page)

    def touch(kind, pts):
        cdp.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [{"x": x, "y": y, "id": i} for i, (x, y) in enumerate(pts)]})

    @check("phone: drawing balloons are big enough to tap")
    def _():
        page.evaluate("document.querySelector('#sheet-1').classList.add('plotted')")
        page.evaluate("document.querySelector(\".balloon[data-part='3']\").scrollIntoView({block: 'center', behavior: 'instant'})")
        page.wait_for_timeout(200)
        box = page.locator(".balloon[data-part='3'] .b-hit").bounding_box()
        ring = page.locator(".balloon[data-part='3'] .b-ring").bounding_box()
        # tap just outside the visible ring, inside the hit circle
        page.touchscreen.tap(ring["x"] + ring["width"] / 2 + box["width"] * 0.38, ring["y"] + ring["height"] / 2)
        page.wait_for_timeout(150)
        txt = page.locator("#ga-detail").inner_text()
        expect(box["width"] >= 22, f"hit target only {box['width']:.0f}px")
        expect(txt.startswith("3"), f"detail shows {txt[:30]!r}")
        return f"ring {ring['width']:.0f}px, hit target {box['width']:.0f}px; tap beside the ring opened item 3"

    @check("phone: tapping A powers on, tapping again picks a game")
    def _():
        to_console(page)
        a = page.evaluate(SVG_POINT, [73, 97])
        page.touchscreen.tap(*a)
        page.wait_for_function("PA.sys.state === 'menu'", timeout=8000)
        page.wait_for_timeout(300)
        page.touchscreen.tap(*page.evaluate(SVG_POINT, [24, 111]))  # D-pad down: select Spark
        page.wait_for_timeout(150)
        page.touchscreen.tap(*page.evaluate(SVG_POINT, [73, 97]))
        page.wait_for_function("PA.sys.state === 'game' && PA.sys.game.id === 'spark'", timeout=4000)
        return "off -> menu -> Spark by taps"

    @check("phone: two thumbs at once (hold right + press A) register together")
    def _():
        page.touchscreen.tap(*page.evaluate(SVG_POINT, [73, 97]))  # start the run
        page.wait_for_timeout(200)
        right = page.evaluate(SVG_POINT, [33, 102])
        a = page.evaluate(SVG_POINT, [73, 97])
        touch("touchStart", [right])
        page.wait_for_timeout(120)
        touch("touchStart", [right, a])
        page.wait_for_timeout(120)
        held = page.evaluate("({right: PA.input.isHeld('right'), a: PA.input.isHeld('a'), reg: PA.input.reg})")
        page.screenshot(path=str(OUT / "phone-two-thumbs.png"))
        touch("touchEnd", [])
        page.wait_for_timeout(120)
        released = page.evaluate("!PA.input.isHeld('right') && !PA.input.isHeld('a')")
        expect(held["right"] and held["a"], f"held {held}")
        expect(released, "buttons stuck after touchEnd")
        return f"register {held['reg']:08b} while both held, released cleanly"

    @check("phone: full-screen play fits the screen and closes")
    def _():
        page.locator("#btn-focus").tap()
        page.wait_for_timeout(300)
        r = page.evaluate("(() => { const b = document.querySelector('#console').getBoundingClientRect(); return {top: b.top, bottom: b.bottom, left: b.left, right: b.right, vw: innerWidth, vh: innerHeight}; })()")
        covered = page.evaluate("(() => { const b = document.querySelector('#console').getBoundingClientRect(); const el = document.elementFromPoint(b.left + b.width / 2, b.top + b.height * 0.8); return !!el.closest('#console'); })()")
        gap = page.evaluate("document.querySelector('#console').getBoundingClientRect().top - document.querySelector('#focus-exit').getBoundingClientRect().bottom")
        expect(gap >= 0, f"close button overlaps the console by {-gap:.0f}px")
        shape = (r["right"] - r["left"]) / (r["bottom"] - r["top"])
        expect(abs(shape - 104 / 172) < 0.006, f"console box {shape:.4f}, artwork {104 / 172:.4f}")
        page.screenshot(path=str(OUT / "phone-fullscreen.png"))
        page.locator("#focus-exit").tap()
        page.wait_for_timeout(200)
        off = page.evaluate("!document.body.classList.contains('focus-mode')")
        expect(r["top"] >= -1 and r["bottom"] <= r["vh"] + 1 and r["left"] >= -1 and r["right"] <= r["vw"] + 1, f"console box {r}")
        expect(covered, "something paints over the console in full screen")
        expect(off, "full screen did not close")
        return f"console {r['right'] - r['left']:.0f}x{r['bottom'] - r['top']:.0f} in {r['vw']}x{r['vh']}"

    @check("phone: no requests leave the page, no errors")
    def _():
        foreign = [u for u in log["requests"] if not u.startswith(BASE)]
        expect(not foreign and not log["errors"], f"foreign={foreign} errors={log['errors']}")
        return "clean"

    ctx.close()
    browser.close()

httpd.shutdown()
failed = [r for r in results if not r[1]]
print(json.dumps({"passed": len(results) - len(failed), "failed": len(failed)}))
sys.exit(1 if failed else 0)
