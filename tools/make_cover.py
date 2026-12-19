import re
s=open('app/index.html',encoding='utf-8').read()
js=s[s.index('const SIL='):s.index('let st=')]
man=re.search(r'<g id="mannequin"[^>]*>(.*?)</g>\s*<g id="dress"',s,re.S).group(1)
html='''<!DOCTYPE html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=Jost:wght@400&display=swap" rel=stylesheet>
<style>html,body{margin:0;background:#f7e6e3;overflow:hidden}svg{display:block}</style><svg id=c width=1600 height=720 viewBox="0 180 1600 720"></svg><script>
'''+js+'''
const man=`'''+man+'''`;
const A='M40 790V300A260 260 0 0 1 560 300V790Z';
const L=[[815,846,.62,{sil:'ball',neck:'off',color:'blush',sleeves:'none',veil:'none',train:60,lace:false,sash:false}],[1425,846,.62,{sil:'empire',neck:'vneck',color:'champagne',sleeves:'long',veil:'none',train:50,lace:true,sash:false}],[1120,860,.8,{sil:'aline',neck:'sweet',color:'ivory',sleeves:'none',veil:'chapel',train:50,lace:true,sash:false}]];
let o=`<defs><linearGradient id=G x2=1 y2=1><stop stop-color="#fdf9f8"/><stop offset=1 stop-color="#e3cdc9"/></linearGradient><linearGradient id=F x2=1 y2=1><stop stop-color="#e8cf98"/><stop offset=.5 stop-color="#b78a4c"/><stop offset=1 stop-color="#8a6431"/></linearGradient><clipPath id=K><path d="${A}"/></clipPath></defs><rect y=780 width=1600 height=120 fill="#ecd2cd"/>`;
L.forEach(([x,y,k,c],i)=>{o+=`<g transform="translate(${x-300*k} ${y-790*k}) scale(${k})"><path d="${A}" fill="url(#G)"/><g clip-path="url(#K)"><path d="M120 40L250 40L60 790L-70 790Z" fill="#fff" opacity=".35"/><ellipse cx=300 cy=704 rx=190 ry=16 opacity=".1"/><g transform="translate(300 232) scale(1.1)">${man}${dress(c,'q'+i)}</g></g><path d="${A}" fill=none stroke="url(#F)" stroke-width=14 /></g>`});
o+=`<g fill="#2a1b21"><text font-family="Cormorant Garamond" font-weight=600 font-size=94 letter-spacing=-2><tspan x=80 y=390>Bridal</tspan><tspan x=80 y=490>Fitting Room</tspan></text><text x=84 y=556 font-family=Jost font-size=30 fill="#6e5a61">Virtual wedding dress try-on</text></g>`;
document.getElementById('c').innerHTML=o;
</script>'''
open('cover.html','w',encoding='utf-8').write(html)
