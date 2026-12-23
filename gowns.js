/* Gown drawings for the landing page. */
const SIL={
  ball:{n:'Ball gown',hw:170,hem:420,w:100,d:W=>`M-31 ${W}C-70 ${W+40} -150 300 -170 420Q0 448 170 420C150 300 70 ${W+40} 31 ${W}Z`},
  aline:{n:'A-line',hw:118,hem:420,w:100,d:W=>`M-31 ${W}C-50 ${W+60} -95 300 -118 420Q0 440 118 420C95 300 50 ${W+60} 31 ${W}Z`},
  mermaid:{n:'Mermaid',hw:142,hem:424,w:100,tr:18,d:W=>`M-31 ${W}C-46 ${W+70} -42 250 -26 300C-48 360 -110 405 -142 424Q0 446 142 424C110 405 48 360 26 300C42 250 46 ${W+70} 31 ${W}Z`},
  sheath:{n:'Sheath',hw:46,hem:420,w:100,d:W=>`M-31 ${W}C-44 ${W+80} -40 330 -46 420Q0 430 46 420C40 330 44 ${W+80} 31 ${W}Z`},
  empire:{n:'Empire',hw:96,hem:420,w:62,d:()=>`M-35 62C-52 170 -80 330 -96 420Q0 436 96 420C80 330 52 170 35 62Z`},
  tea:{n:'Tea length',hw:112,hem:330,w:100,d:W=>`M-31 ${W}C-62 ${W+50} -100 270 -112 330Q0 348 112 330C100 270 62 ${W+50} 31 ${W}Z`}
};
const NECK={sweet:'Sweetheart',vneck:'V-neck',off:'Off-shoulder',bateau:'Bateau'};
const COL={white:{n:'Optic white',h:'#fbfbfd'},ivory:{n:'Ivory',h:'#f5eedc'},champagne:{n:'Champagne',h:'#ead6b5'},blush:{n:'Blush',h:'#f1d2cd'},mist:{n:'Silver mist',h:'#dde1e8'},noir:{n:'Midnight',h:'#34303f'}};
const SLV={none:'None',cap:'Cap',long:'Long lace'};
const VEIL={none:'None',finger:'Fingertip',chapel:'Chapel',cath:'Cathedral'};
const VLEN={finger:210,chapel:430,cath:560};
const DEF={sil:'aline',neck:'sweet',color:'ivory',sleeves:'none',veil:'finger',train:40,lace:true,sash:false,x:300,y:232,s:1.1,r:0};

const mix=(h,t,f)=>'#'+[1,3,5].map(i=>{const a=parseInt(h.substr(i,2),16),b=parseInt(t.substr(i,2),16);return Math.round(a+(b-a)*f).toString(16).padStart(2,'0')}).join('');

function bodice(k,W,e){
  const m=(34+W)/2,mb=(3+W)/2,m2=(38+W)/2,v=Math.min(60,W-8);
  if(k==='vneck')return `M-41 2L-31 0L0 ${v}L31 0L41 2C43 ${mb} ${e+5} ${W-10} ${e} ${W}L${-e} ${W}C${-e-5} ${W-10} -43 ${mb} -41 2Z`;
  if(k==='off')return `M-60 16Q0 34 60 16L58 32Q47 33 38 38C41 ${m2} ${e+4} ${W-8} ${e} ${W}L${-e} ${W}C${-e-4} ${W-8} -41 ${m2} -38 38Q-47 33 -58 32Z`;
  if(k==='bateau')return `M-44 3Q0 18 44 3C45 ${mb} ${e+5} ${W-10} ${e} ${W}L${-e} ${W}C${-e-5} ${W-10} -45 ${mb} -44 3Z`;
  return `M-37 34Q-20 16 0 36Q20 16 37 34C41 ${m} ${e+4} ${W-8} ${e} ${W}L${-e} ${W}C${-e-4} ${W-8} -41 ${m} -37 34Z`;
}

function dress(c,p){
  const S=SIL[c.sil],W=S.w,e=W===62?35:31,base=COL[c.color].h,dark=c.color==='noir';
  const sh=mix(base,'#4a3a40',dark?.35:.16),hi=mix(base,'#ffffff',.6),line=mix(base,'#4a3a40',dark?.5:.3);
  const sk=S.d(W),bd=bodice(c.neck,W,e);
  let o=`<defs><linearGradient id="${p}g" x1="0" x2="1"><stop offset="0" stop-color="${sh}"/><stop offset=".38" stop-color="${base}"/><stop offset=".5" stop-color="${hi}"/><stop offset=".62" stop-color="${base}"/><stop offset="1" stop-color="${sh}"/></linearGradient>
  <pattern id="${p}l" width="14" height="14" patternUnits="userSpaceOnUse"><g fill="none" stroke="${line}" stroke-width=".7"><circle cx="7" cy="7" r="2.6"/><circle cx="0" cy="0" r="1.4"/><circle cx="14" cy="0" r="1.4"/><circle cx="0" cy="14" r="1.4"/><circle cx="14" cy="14" r="1.4"/><path d="M7 1.5V4M7 10V12.5M1.5 7H4M10 7H12.5"/></g></pattern></defs>`;
  if(c.veil!=='none'){const L=VLEN[c.veil],h=60+L*.22;o+=`<path d="M-16 -86C-62 -50 ${-h} ${L*.55} ${-h} ${L}Q0 ${L+24} ${h} ${L}C${h} ${L*.55} 62 -50 16 -86Z" fill="#fff" fill-opacity=".34" stroke="#fff" stroke-opacity=".8" stroke-width="1.2"/><ellipse cx="0" cy="-86" rx="14" ry="4" fill="${mix('#c9a46a','#ffffff',.3)}"/>`}
  if(c.train>0&&c.sil!=='tea'){const t=c.train,hw=S.hw,h=S.hem,up=S.tr||60;o+=`<path d="M${-hw*.7} ${h-up}Q${-hw*1.15-t*.3} ${h+t*.6} 0 ${h+t}Q${hw*1.15+t*.3} ${h+t*.6} ${hw*.7} ${h-up}Z" fill="${sh}"/>`}
  o+=`<path class="skirt" d="${sk}" fill="url(#${p}g)" stroke="${line}" stroke-width=".6"/>`;
  /* folds follow the skirt; the mermaid narrows at the knee, so it needs its own line */
  for(let i=-3;i<=3;i++)o+=`<path d="${c.sil==='mermaid'?`M${i*8} ${W+6}C${i*11} ${W+70} ${i*9} 250 ${i*7} 300C${i*13} 350 ${i*28} 400 ${i*40} 421`:`M${i*8} ${W+6}Q${i*S.hw*.18} ${(W+S.hem)/2} ${i*S.hw*.3} ${S.hem-3}`}" fill="none" stroke="${line}" stroke-opacity=".35" stroke-width="1.1"/>`;
  if(c.lace)o+=`<path d="${sk}" fill="url(#${p}l)" opacity=".55" style="clip-path:inset(0 0 45% 0)"/>`;
  o+=`<path d="${bd}" fill="url(#${p}g)" stroke="${line}" stroke-width=".9"/>`;
  if(c.lace)o+=`<path d="${bd}" fill="url(#${p}l)" opacity=".7"/>`;
  if(c.sleeves==='cap'){const s=`<path d="M38 2Q56 3 61 24L47 29Q46 12 38 2Z" fill="url(#${p}g)" stroke="${line}" stroke-width=".8"/>`;o+=s+`<g transform="scale(-1 1)">${s}</g>`}
  if(c.sleeves==='long'){const s=`<path d="M40 2Q57 6 58 30L62 150Q64 185 60 210L45 210L43 150L42 40Z" fill="${base}" fill-opacity=".42" stroke="${line}" stroke-opacity=".6"/><path d="M40 2Q57 6 58 30L62 150Q64 185 60 210L45 210L43 150L42 40Z" fill="url(#${p}l)"/>`;o+=s+`<g transform="scale(-1 1)">${s}</g>`}
  if(c.sash)o+=`<path d="M${-e-1} ${W-7}Q0 ${W-3} ${e+1} ${W-7}L${e+1} ${W+5}Q0 ${W+9} ${-e-1} ${W+5}Z" fill="#c9a46a"/><path d="M8 ${W+2}L18 ${W+44}L10 ${W+40}L4 ${W+46}Z" fill="#b8924f"/>`;
  return o;
}
const MANNEQUIN=`<g fill="none" stroke="#d8c0b4" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path d="M44 8L56 110L52 200"/><path d="M-44 8L-56 110L-52 200"/></g>
            <path d="M-10 -36H10L11 -10Q30 -6 46 3L44 32L34 100H-34L-44 32L-46 3Q-30 -6 -11 -10Z" fill="#e2ccc1"/>
            <ellipse cx="0" cy="-62" rx="22" ry="27" fill="#e2ccc1"/>
            <path d="M-23 -64Q-24 -92 0 -92Q24 -92 23 -64Q20 -80 0 -80Q-20 -80 -23 -64Z" fill="#6b4a3e"/>
            <ellipse cx="0" cy="-94" rx="11" ry="8" fill="#6b4a3e"/>`;
