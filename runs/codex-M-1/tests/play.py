"""Browser checks with real keys and touch contacts, including an offline cold tab."""
import argparse
from datetime import datetime, timedelta, timezone
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
ROOMS = ['RRRDRU', 'UULRDDLLUURRRRDRU', 'DRRDRULLLDLUURULURR']
DIRECTIONS = dict(L='left', R='right', U='up', D='down')
# Steering and jump timings in milliseconds. Negative numbers mean left.
RALLY = [(-400, 5504), (400, 1696), (-400, 1312), (400, 2720), (400, 2752), (-400, 3008)]
JUMPS = [416, -624, -416, 672, 560, -624, -592, 464, 656, -416, -640, 560]


def status(page):
    return page.locator('#lcd').get_attribute('aria-label')


def capture(page, name):
    if args.images:
        args.images.mkdir(exist_ok=True, parents=True)
        page.screenshot(path=args.images / (name + '.png'))


def observe(context, errors, origin):
    context.set_default_timeout(5000)
    context.on('request', lambda r: errors.append('unexpected request ' + r.url)
               if not r.url.startswith(origin) else None)
    context.on('page', lambda p: p.on('pageerror', lambda e: errors.append(str(e))))


def desktop(browser, errors):
    context = browser.new_context(viewport={'width': 1440, 'height': 900})
    observe(context, errors, ROOT.as_uri() + '/')
    page = context.new_page()
    at = datetime(2026, 1, 1, tzinfo=timezone.utc)
    page.clock.install(time=at)
    page.goto((ROOT / 'index.html').as_uri(), wait_until='networkidle')
    page.clock.pause_at(at + timedelta(seconds=5))
    step = page.clock.run_for
    press = page.keyboard.press

    def move(direction, ms):
        page.keyboard.down('Arrow' + direction)
        step(ms)
        page.keyboard.up('Arrow' + direction)

    step(128)
    assert 'Rally Run. Press Start' in status(page)
    for w, h in [(1440, 900), (1280, 720), (1024, 768), (768, 1024)]:
        page.set_viewport_size({'width': w, 'height': h})
        step(96)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        rect = page.locator('.unit').bounding_box()
        assert rect['height'] > 400 and rect['y'] + rect['height'] <= h
        capture(page, f'console-{w}')
    page.set_viewport_size({'width': 1366, 'height': 768})
    step(96)
    page.locator('#audio').click()
    assert page.locator('#audio').get_attribute('aria-pressed') == 'false'
    page.locator('#audio').click()
    page.locator('#power').click()
    assert 'Power off' in status(page)
    page.locator('#power').click()
    assert 'Press Start' in status(page)
    for i, layer in enumerate([1, 2, 2, 0, 2, 3]):
        part = page.locator('.callout').nth(i)
        part.click()
        assert page.locator('#panel-title').inner_text() == part.locator('strong').inner_text()
        page.locator('#locate').click()
        step(96)
        assert page.locator('.layer.selected').get_attribute('data-layer') == str(layer)
        press('Escape')
        step(96)
    page.locator('#inspect').click()
    capture(page, 'assembly')
    for layer in range(5):
        press('ArrowRight')
        assert page.locator('.layer-btn').nth(layer).get_attribute('aria-expanded') == 'true'
    page.locator('#back').click()
    print('PASS  local files, 4 layouts, power, mute, 6 component links, 5 layers')
    press('Enter')
    step(256)
    page.locator('#help').click()
    assert 'Steer' in page.locator('#sheet').inner_text()
    press('Escape')
    step(128)
    assert 'Paused' in status(page)
    press('Enter')
    step(16000)  # No steering. Three collisions should end the run.
    assert 'Game over' in status(page), status(page)
    press('Enter')
    for ms, wait in RALLY:
        move('Left' if ms < 0 else 'Right', abs(ms))
        step(wait)
    assert 'Complete!' in status(page), status(page)
    print('PASS  pause, crash, retry,', status(page))
    capture(page, 'rally-clear')
    press('Shift')
    press('ArrowRight')
    assert 'Moonbound. Press Start' in status(page)
    press('Enter')
    move('Right', 1216)
    assert 'Game over' in status(page), status(page)
    press('Enter')
    # Replays use only the input surface and a virtual clock, never game memory.
    for ms in JUMPS:
        press('z')
        move('Left' if ms < 0 else 'Right', abs(ms))
        step(1248 - abs(ms))
    assert 'Complete!' in status(page), status(page)
    print('PASS  fall, restart,', status(page))
    capture(page, 'moon-clear')
    page.locator('#cartridge').click()
    page.locator('.game-option').nth(2).click()
    press('Enter')
    assert 'Push every crate' in status(page), status(page)
    for route in ROOMS:
        for key in route:
            press('Arrow' + DIRECTIONS[key].title())
        step(800)
    assert 'Complete! 42 MOVES' in status(page), status(page)
    print('PASS  picker to keyboard,', status(page))
    capture(page, 'box-clear')
    context.close()


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def mobile(browser, errors):
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=ROOT))
    origin = f'http://127.0.0.1:{server.server_port}/'
    Thread(target=server.serve_forever, daemon=True).start()
    context = browser.new_context(has_touch=True, is_mobile=True,
                                  viewport={'width': 390, 'height': 844})
    observe(context, errors, origin)
    try:
        first = context.new_page()
        first.goto(origin, wait_until='networkidle')
        first.wait_for_function('navigator.serviceWorker.controller !== null')
        first.close()
    finally:
        server.shutdown()
        server.server_close()
    context.set_offline(True)
    page = context.new_page()
    at = datetime(2026, 1, 1, tzinfo=timezone.utc)
    page.clock.install(time=at)
    response = page.goto(origin, wait_until='networkidle')
    assert response.ok and response.from_service_worker
    response = page.reload(wait_until='networkidle')
    assert response.ok and response.from_service_worker
    assert 'Press Start' in status(page)
    page.clock.pause_at(at + timedelta(seconds=5))
    step = page.clock.run_for
    print('PASS  server stopped, offline new tab and reload via service worker')
    for w, h in [(320, 568), (390, 844), (568, 320), (844, 390)]:
        page.set_viewport_size({'width': w, 'height': h})
        step(160)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert page.evaluate("document.querySelector('nav').getBoundingClientRect().left - "
                             "document.querySelector('h1').getBoundingClientRect().right >= 8")
        for selector in ['.glass', '#direction', '.ab', '.system', '.picker .prev', '.picker .next']:
            rect = page.locator(selector).bounding_box()
            assert rect['x'] >= 0 and rect['x'] + rect['width'] <= w
            assert rect['y'] >= 0 and rect['y'] + rect['height'] <= h
        capture(page, f'touch-{w}')
    tap = page.tap
    client = context.new_cdp_session(page)

    def hold_touch(ms, jump=False):
        direction = 'left' if ms < 0 else 'right'
        selectors = ['#direction [data-action=' + direction + ']']
        if jump:
            selectors.append('.ab [data-action=a]')
        points = []
        for selector in selectors:
            r = page.locator(selector).bounding_box()
            points.append(dict(x=r['x'] + r['width']/2, y=r['y'] + r['height']/2, id=len(points)))
            client.send('Input.dispatchTouchEvent', dict(type='touchStart', touchPoints=points))
        assert page.locator('button.pressed').count() == len(selectors)
        step(abs(ms))
        client.send('Input.dispatchTouchEvent', dict(type='touchEnd', touchPoints=[]))
        assert page.locator('button.pressed').count() == 0

    tap('.system [data-action=start]')
    assert 'Pass 12' in status(page)
    tap('.system [data-action=start]')
    assert 'Paused' in status(page)
    tap('.system [data-action=start]')
    for ms, wait in RALLY:
        hold_touch(ms)
        step(wait)
    assert 'Complete!' in status(page), status(page)
    print('PASS  landscape steering,', status(page))
    capture(page, 'rally-touch')
    tap('.system [data-action=select]')
    tap('#direction [data-action=right]')
    page.set_viewport_size({'width': 390, 'height': 844})
    step(160)
    assert 'Moonbound. Press Start' in status(page)
    tap('.ab [data-action=a]')
    assert 'Climb' in status(page)
    for i, ms in enumerate(JUMPS):
        hold_touch(ms, jump=True)
        if i == 3:
            capture(page, 'jump')
        step(1248 - abs(ms))
    assert 'Complete!' in status(page), status(page)
    print('PASS  portrait two-finger jumps,', status(page))
    tap('.system [data-action=select]')
    tap('.picker .next')
    tap('#screen-touch [data-action=start]')
    assert 'Push every crate' in status(page)
    for route in ROOMS:
        for key in route:
            tap('#direction [data-action=' + DIRECTIONS[key] + ']')
        step(800)
    assert 'Complete! 42 MOVES' in status(page), status(page)
    print('PASS  4 mobile layouts, tap to push,', status(page))
    context.close()


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--images', type=Path, help='Optional output directory for rendered PNGs')
    ap.add_argument('--channel', default='chrome', help='Installed browser channel, default chrome')
    args = ap.parse_args()
    failures = []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True, channel=args.channel)
        try:
            desktop(browser, failures)
            mobile(browser, failures)
        finally:
            browser.close()
    assert not failures, failures
    print('PASS  no external requests or uncaught page errors')
