"""Executar amb VITE_FEEDBACK_FORM_ID=abc123 npm run build i preview local.
Cap avís de prova no surt a Internet (intercepció completa de l'endpoint).
"""
from playwright.sync_api import sync_playwright
import json,os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 c=b.new_context(viewport={'width':390,'height':844},service_workers='allow')
 p=c.new_page();received=[]
 def report(r):
  received.append(json.loads(r.request.post_data));r.fulfill(status=200,content_type='application/json',body='{}',headers={'Access-Control-Allow-Origin':'*'})
 c.route('https://formspree.io/f/**',report)
 p.goto('http://127.0.0.1:4180/');p.get_by_role('heading',name='Quina expressió hi veus?').wait_for()
 p.get_by_role('button',name='Avisa d’un problema').click();p.get_by_text('És massa difícil per al nivell',exact=True).click()
 p.get_by_label('Comentari (opcional)').fill('Prova sintètica')
 assert not received
 p.screenshot(path='/tmp/desxifra-feedback.png',full_page=True)
 p.get_by_role('button',name='Envia l’avís').click();p.get_by_text('Gràcies! Hem rebut el teu avís.').wait_for()
 assert len(received)==1 and received[0]=={'repte':'demo-1','revisio':1,'nivell':1,'data_publicacio':None,'motiu':'És massa difícil per al nivell','comentari':'Prova sintètica'}
 p.get_by_role('button',name='Canvia el mode de color').click()
 assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
 p.get_by_role('button',name='Tanca el formulari').click()
 p.get_by_role('textbox',name='La teva resposta').fill('de cap a peus')
 p.get_by_role('button',name='Comprova').click();p.get_by_text('Molt bé!').wait_for()
 p.get_by_role('button',name='Arxiu').click();p.get_by_role('button',name='Obre').nth(1).click()
 p.get_by_role('heading',name='Què tens aquí?').wait_for()
 p.evaluate('navigator.serviceWorker.ready')
 p.wait_for_function('navigator.serviceWorker.controller !== null')
 c.set_offline(True);p.reload();p.get_by_role('heading',name='Quina expressió hi veus?').wait_for()
 p.get_by_text('Molt bé!').wait_for()
 c.close();b.close()
 print('OK: formulari mòbil, enviament simulat explícit, resposta i arxiu, mode fosc i recàrrega sense connexió.')
