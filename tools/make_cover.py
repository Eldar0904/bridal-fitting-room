"""Build cover.html, which frames the real landing page and app.

Run from the project folder:
    python tools/make_cover.py
    python -m http.server 8765
Then screenshot http://localhost:8765/cover.html at 1600 x 720 and save it as cover.png.
Use a private window, so a saved gown or language does not show up in the picture.
"""
html = '''<!DOCTYPE html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Prata&display=swap" rel=stylesheet>
<style>html,body{margin:0;overflow:hidden}#c{position:relative;width:1600px;height:720px;background:#faf9f5;overflow:hidden;color:#222327}
.w{position:absolute;overflow:hidden}iframe{border:0;display:block}
.brand{position:absolute;left:72px;top:214px;width:470px}.brand svg{color:#304bb3;display:block;margin-bottom:22px}
h1{font:400 92px/1 Georgia,serif;letter-spacing:-3px;margin:0}p{font:27px/1.4 "Segoe UI",sans-serif;color:#64656b;margin:24px 0 0}
.studio{left:530px;top:0;width:1070px;height:720px}.studio iframe{width:1700px;height:1000px;position:absolute;left:-748px;top:-80px;transform-origin:748px 80px;transform:scale(1.15)}
.phone{left:1262px;top:44px;width:292px;height:632px;border-radius:44px;box-shadow:0 0 0 9px #14040b,0 24px 60px rgba(40,20,30,.45)}.phone iframe{width:375px;height:812px;transform-origin:0 0;transform:scale(.7787)}</style>
<div id=c><div class="w studio"><iframe src="index.html?lang=en"></iframe></div>
<div class=brand><svg width=92 height=98 viewBox="0 0 40 42" fill=none stroke=currentColor stroke-width=1.4><path d="M20 38C-5 24 0 4 20 27C40 4 45 24 20 38ZM20 37C-2 3 11-6 20 22C29-6 42 3 20 37Z"/></svg><h1>Bridal<br><i>Atelier</i></h1><p>Virtual wedding dress try-on</p></div>
<div class="w phone"><iframe src="app/?lang=en"></iframe></div></div>
<script>
const [a,b]=document.querySelectorAll('iframe');
a.onload=()=>{const s=a.contentDocument.createElement('style');s.textContent='header,.look{visibility:hidden!important}.stage{display:block!important;padding:37px 50px!important}.try{width:max-content;height:550px!important;translate:-150px}';a.contentDocument.head.append(s)};
b.onload=()=>setTimeout(()=>{const d=b.contentDocument;const s=d.createElement('style');s.textContent='.langs{display:none!important}';d.head.append(s)},300)</script>
'''
open('cover.html', 'w', encoding='utf-8', newline='\n').write(html)
