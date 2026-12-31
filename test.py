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
  b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
  page=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1)
  errors=[]
  page.on('pageerror',lambda e: errors.append(str(e)))
  page.goto(url)
  page.locator('#cover').wait_for(state='visible')
  page.wait_for_function("!document.querySelector('#cover').disabled")
  assert page.locator('#position').inner_text()=='Ayah 1 / 4'
  assert page.locator('#arabic').inner_text().startswith('قُلْ')
  assert page.locator('#preface').inner_text().startswith('بِسْمِ')
  page.locator('#cover').click()
  assert not page.locator('#arabic').is_visible()
  page.locator('#reveal').click(); assert page.locator('#arabic').is_visible()
  page.locator('#good').click()
  assert page.locator('#feedback').inner_text().startswith('Saved')
  page.reload(); page.wait_for_function("!document.querySelector('#cover').disabled")
  assert page.locator('#known').inner_text()=='1'
  page.locator('#next').click(); assert page.locator('#position').inner_text()=='Ayah 2 / 4'
  page.locator('#surah').select_option('1'); assert page.locator('#position').inner_text()=='Ayah 1 / 7'
  assert page.locator('#arabic').inner_text().startswith('بِسْمِ')
  assert not page.locator('#preface').is_visible()
  page.evaluate("()=>{let v=JSON.parse(localStorage.getItem('hifz.practice.v1'));v.progress['112:1'].due=Date.now()-1000;localStorage.setItem('hifz.practice.v1',JSON.stringify(v))}")
  page.reload(); page.wait_for_function("!document.querySelector('#cover').disabled")
  page.locator('#reviewTab').click(); assert page.locator('#queue li').count()==1
  page.locator('#queue button').click(); assert not page.locator('#arabic').is_visible()
  assert page.locator('#position').inner_text()=='Ayah 1 / 4'
  page.locator('#reveal').click();page.locator('#again').click()
  page.locator('#reviewTab').click(); assert page.locator('#queue li').count()==0
  page.locator('#learnTab').click(); page.locator('#surah').select_option('114')
  assert page.evaluate("document.documentElement.scrollWidth===innerWidth")
  page.screenshot(path='mobile-preview.png')
  page.set_viewport_size({'width':1280,'height':900})
  page.screenshot(path='desktop-preview.png')
  assert not errors,errors
  b.close()
server.shutdown()
print('PASS: mobile and desktop layout, Quran text/preface, cover/reveal, persistence, review scheduling and navigation.')
