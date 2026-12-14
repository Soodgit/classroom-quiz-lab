"""Optional browser test: Python Playwright + local Chromium. No network required."""
from pathlib import Path
import os, tempfile, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
OUT=Path(os.environ.get('QUIZ_SCREENSHOT_DIR', tempfile.mkdtemp(prefix='quiz-shots-')))
OUT.mkdir(parents=True,exist_ok=True)
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{server.server_port}/index.html'
RENDER_ONLY=os.environ.get('QUIZ_RENDER_ONLY')=='1'
HTML=(ROOT/'index.html').read_text()
def open_app(page):
    if RENDER_ONLY:
        page.evaluate("""() => { if (!window.__demoStorage) { const data=new Map(); window.__demoStorage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v))}; Object.defineProperty(window,'localStorage',{configurable:true,value:window.__demoStorage}); } }""")
        page.set_content(HTML,wait_until='load')
    else:
        page.goto(URL)
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1280,'height':900},accept_downloads=True)
    errors=[]; requests=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:requests.append(r.url))
    open_app(page)
    page.get_by_role('heading',name='Make every answer a learning moment.').wait_for()
    page.screenshot(path=str(OUT/'01-home.png'),full_page=True)
    page.locator('[data-topic=science]').click()
    assert page.locator('#next').is_disabled()
    page.locator('[data-answer="0"]').click()
    assert 'Not quite' in page.locator('.feedback').inner_text()
    assert page.locator('svg[role=img]').count()==1
    assert page.locator('.answer.correct').count()==1
    assert page.locator('[data-answer="0"]').is_disabled()
    page.screenshot(path=str(OUT/'02-visual-feedback.png'),full_page=True)
    page.locator('#next').click()
    for choice in [0,2,1,3,0]:
        page.locator(f'[data-answer="{choice}"]').click()
        page.locator('#next').click()
    assert '83%' in page.locator('.ring').inner_text()
    assert page.locator('.review-item').count()==1
    page.screenshot(path=str(OUT/'03-results.png'),full_page=True)
    page.locator('#missed').click()
    assert 'Question 1 of 1' in page.locator('.muted').first.inner_text()
    page.locator('[data-answer="3"]').click();page.locator('#next').click()
    assert '100%' in page.locator('.ring').inner_text()
    page.locator('#teacher').click()
    assert page.locator('.metric strong').first.inner_text()=='2'
    page.locator('#seed').click()
    assert page.locator('.metric strong').first.inner_text()=='14'
    page.locator('#seed').click()
    assert page.locator('.metric strong').first.inner_text()=='14'
    page.locator('#filter').select_option('science')
    assert page.locator('.metric strong').first.inner_text()=='6'
    if RENDER_ONLY:
        page.evaluate("""() => { const original=URL.createObjectURL; URL.createObjectURL=b=>{window.__csvBlob=b;return original(b)}; }""")
        page.locator('#csv').click()
        assert len(page.evaluate('async () => await window.__csvBlob.text()').splitlines())==7
    else:
        with page.expect_download() as download:
            page.locator('#csv').click()
        assert len(Path(download.value.path()).read_text().splitlines())==7
    page.locator('#filter').select_option('all')
    page.screenshot(path=str(OUT/'04-dashboard.png'),full_page=True)
    if RENDER_ONLY: open_app(page)
    else: page.reload()
    page.locator('#nav-teacher').click()
    assert page.locator('.metric strong').first.inner_text()=='14'
    page.once('dialog',lambda d:d.accept());page.locator('#clear').click()
    assert page.locator('.metric strong').first.inner_text()=='0'
    assert not errors,errors
    assert all(u.startswith(f'http://127.0.0.1:{server.server_port}/') for u in requests),requests
    mobile=browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    mobile.on('pageerror',lambda e:errors.append(str(e)))
    open_app(mobile)
    assert mobile.evaluate('document.documentElement.scrollWidth <= innerWidth')
    mobile.locator('[data-topic=math]').click();mobile.locator('[data-answer="2"]').click()
    assert 'Correct!' in mobile.locator('.feedback').inner_text()
    assert mobile.evaluate('document.documentElement.scrollWidth <= innerWidth')
    mobile.screenshot(path=str(OUT/'05-mobile.png'),full_page=True)
    # Walk every diagram type and verify a visible SVG + explanation after every answer.
    mobile.locator('#next').click()
    for choice in [1,3,0,2,1]:
        mobile.locator(f'[data-answer="{choice}"]').click()
        assert mobile.locator('svg[role=img]').count()==1
        mobile.locator('#next').click()
    assert '100%' in mobile.locator('.ring').inner_text()
    mobile.locator('#home').click();mobile.locator('[data-topic=ai]').click()
    for choice in [2,1,3,0,2,1]:
        mobile.locator(f'[data-answer="{choice}"]').click()
        assert mobile.locator('svg[role=img]').count()==1
        mobile.locator('#next').click()
    assert '100%' in mobile.locator('.ring').inner_text()
    assert not errors,errors
    browser.close()
print('PASS: Chromium desktop and mobile; all 18 questions; visual feedback, scoring, retry, analytics, filter, CSV, demo deduplication, reset and layout overflow. '+('Direct HTML rendering; storage mocked; CSV blob checked; native reload/download not verified.' if RENDER_ONLY else 'Native reload persistence, CSV download and local-only requests checked.'))
