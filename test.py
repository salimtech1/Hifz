from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
import os
os.chdir(Path(__file__).parent)
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
  args=['--no-sandbox']
  executable=os.environ.get('HIFZ_CHROME')
  browser=p.chromium.launch(headless=True,args=args,**({'executable_path':executable} if executable else {}))
  page=browser.new_page(viewport={'width':1440,'height':1080},device_scale_factor=1)
  errors=[]
  page.on('pageerror',lambda e: errors.append(str(e)))
  page.goto(url)
  page.wait_for_function("!document.querySelector('#cover').disabled")
  assert page.locator('.surah-row').count()==114
  assert page.locator('#position').inner_text()=='Ayah 1 of 4'
  page.locator('#search').fill('2')
  assert page.locator('.surah-row').count()==1
  page.locator('.surah-row').click()
  page.locator('#jump').fill('255')
  page.locator('#jumpForm button').click()
  assert page.locator('#verseKey').inner_text()=='2:255'
  page.locator('#bookmark').click()
  page.locator('#cover').click()
  assert not page.locator('#arabic').is_visible()
  page.locator('#reveal').click()
  assert page.locator('#arabic').is_visible()
  page.locator('#good').click()
  page.reload()
  page.wait_for_function("!document.querySelector('#cover').disabled")
  assert page.locator('#verseKey').inner_text()=='2:255'
  assert page.locator('#bookmark').inner_text()=='★ Saved'
  assert page.locator('#learned').inner_text()=='1'
  page.locator('#savedTab').click()
  assert page.locator('#savedList .row').count()==1
  page.locator('#reviewTab').click()
  page.locator('#allReviewFilter').click()
  assert page.locator('#reviewList .row').count()==1
  page.locator('#reviewList .row button').click()
  assert page.locator('#conceal').is_visible()
  page.locator('#reveal').click()
  page.locator('#restart').click()
  page.locator('#theme').click()
  assert page.locator('html').get_attribute('data-theme')=='dark'
  page.locator('#theme').click()
  page.locator('#checker summary').click()
  assert page.locator('#remoteCheck').is_disabled()
  page.locator('#remoteConsent').check()
  assert page.locator('#remoteCheck').is_enabled()
  page.locator('#remoteConsent').uncheck()
  assert page.locator('#remoteCheck').is_disabled()
  page.locator('#checker summary').click()
  page.set_viewport_size({'width':390,'height':844})
  assert page.evaluate("document.documentElement.scrollWidth===innerWidth")
  page.locator('#toggleSurahs').click()
  assert page.locator('#surahBody').is_visible()
  assert not errors,errors
  browser.close()
server.shutdown()
print('PASS: full navigation, local persistence, bookmarks, review, theme, consent gate, narrow-screen layout.')
