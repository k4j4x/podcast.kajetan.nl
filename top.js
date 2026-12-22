(()=>{
const IC={spk:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 9.2v5.6h3.8l5 4.2V5l-5 4.2z" fill="currentColor"/><path d="M15.6 8.6a4.8 4.8 0 0 1 0 6.8M18.2 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 stop:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>',
 hp:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 15v-3a8 8 0 0 1 16 0v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="3" y="13.5" width="5" height="7" rx="2" fill="currentColor"/><rect x="16" y="13.5" width="5" height="7" rx="2" fill="currentColor"/></svg>',
 wiki:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#000" d="M12.09 13.119c-.936 1.932-2.217 4.548-2.853 5.728-.616 1.074-1.127.931-1.532.029-1.406-3.321-4.293-9.144-5.651-12.409-.251-.601-.441-.987-.619-1.139-.181-.15-.554-.24-1.122-.271C.103 5.033 0 4.982 0 4.898v-.455l.052-.045c.924-.005 5.401 0 5.401 0l.051.045v.434c0 .119-.075.176-.225.176l-.564.031c-.485.029-.727.164-.727.436 0 .135.053.33.166.601 1.082 2.646 4.818 10.521 4.818 10.521l.136.046 2.411-4.81-.482-1.067-1.658-3.264s-.318-.654-.428-.872c-.728-1.443-.712-1.518-1.447-1.617-.207-.023-.313-.05-.313-.149v-.468l.06-.045h4.292l.113.037v.451c0 .105-.076.15-.227.15l-.308.047c-.792.061-.661.381-.136 1.422l1.582 3.252 1.758-3.504c.293-.64.233-.801.111-.947-.07-.084-.305-.22-.812-.24l-.201-.021c-.052 0-.098-.015-.145-.051-.045-.031-.067-.076-.067-.129v-.427l.061-.045c1.247-.008 4.043 0 4.043 0l.059.045v.436c0 .121-.059.178-.193.178-.646.03-.782.095-1.023.439-.12.186-.375.589-.646 1.039l-2.301 4.273-.065.135 2.792 5.712.17.048 4.396-10.438c.154-.422.129-.722-.064-.895-.197-.172-.346-.273-.857-.295l-.42-.016c-.061 0-.105-.014-.152-.045-.043-.029-.072-.075-.072-.119v-.436l.059-.045h4.961l.041.045v.437c0 .119-.074.18-.209.18-.648.03-1.127.18-1.443.421-.314.255-.557.616-.736 1.067 0 0-4.043 9.258-5.426 12.339-.525 1.007-1.053.917-1.503-.031-.571-1.171-1.773-3.786-2.646-5.71l.053-.036z"/></svg>',
 gm:'<svg viewBox="0 0 92.3 132.3" aria-hidden="true"><path fill="#1a73e8" d="M60.2 2.2C55.8.8 51 0 46.1 0 32 0 19.3 6.4 10.8 16.5l21.8 18.3L60.2 2.2z"/><path fill="#ea4335" d="M10.8 16.5C4.1 24.5 0 34.9 0 46.1c0 8.7 1.7 15.7 4.6 22l28-33.3-21.8-18.3z"/><path fill="#4285f4" d="M46.2 28.5c9.8 0 17.7 7.9 17.7 17.7 0 4.3-1.6 8.3-4.2 11.4 0 0 13.9-16.6 27.5-32.7-5.6-10.8-15.3-19-27-22.7L32.6 34.8c3.3-3.8 8.1-6.3 13.6-6.3"/><path fill="#fbbc04" d="M46.2 63.8c-9.8 0-17.7-7.9-17.7-17.7 0-4.3 1.5-8.3 4.1-11.3l-28 33.3c4.8 10.6 12.8 19.2 21 29.9l34.1-40.5c-3.3 3.9-8.1 6.3-13.5 6.3"/><path fill="#34a853" d="M59.1 109.2c15.4-24.1 33.3-35 33.3-63 0-7.7-1.9-14.9-5.2-21.3L25.6 98c2.6 3.4 5.3 7.3 7.9 11.3 9.4 14.5 6.8 23.1 12.8 23.1s3.4-8.7 12.8-23.2"/></svg>',
 osm:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#7EBC6F" d="M2.672 23.969c-.352-.089-.534-.234-1.471-1.168C.085 21.688.014 21.579.018 20.999c0-.645-.196-.414 3.368-3.986 3.6-3.608 3.415-3.451 4.064-3.449.302 0 .378.016.62.14l.277.14 1.744-1.744-.218-.343c-.425-.662-.825-1.629-1.006-2.429a7.657 7.657 0 0 1 1.479-6.44c2.49-3.12 6.959-3.812 10.26-1.588 1.812 1.218 2.99 3.099 3.328 5.314.07.467.07 1.579 0 2.074a7.554 7.554 0 0 1-2.205 4.402 6.712 6.712 0 0 1-1.943 1.401c-.959.483-1.775.71-2.881.803-1.573.131-3.32-.305-4.656-1.163l-.343-.218-1.744 1.744.14.28c.125.241.14.316.14.617.003.651.156.467-3.426 4.049-2.761 2.756-3.186 3.164-3.398 3.261-.271.125-.69.171-.945.106zM17.485 13.95a6.425 6.425 0 0 0 4.603-3.51c1.391-2.899.455-6.306-2.227-8.108-.638-.43-1.529-.794-2.367-.962-.581-.117-1.809-.104-2.414.025a6.593 6.593 0 0 0-2.452 1.064c-.444.315-1.177 1.048-1.487 1.487a6.384 6.384 0 0 0 .38 7.907 6.406 6.406 0 0 0 3.901 2.136c.509.078 1.542.058 2.065-.037zm-3.738 7.376a80.97 80.97 0 0 1-2.196-.651c-.025-.028 1.207-4.396 1.257-4.449.023-.026 4.242 1.152 4.414 1.236.062.026-.003.288-.525 2.102a398.513 398.513 0 0 0-.635 2.236c-.025.087-.069.156-.097.156-.028-.003-1.028-.287-2.219-.631zm2.912.524c0-.053 1.227-4.333 1.246-4.347.047-.034 4.324-1.23 4.341-1.211.019.019-1.199 4.337-1.23 4.36-.02.019-4.126 1.191-4.259 1.218-.054.011-.098 0-.098-.019zm-7.105-1.911c.846-.852 1.599-1.627 1.674-1.728.171-.218.405-.732.472-1.015.026-.118.053-.352.058-.522l.011-.307.182-.051c.103-.028.193-.044.202-.034.023.025-1.207 4.321-1.246 4.36-.02.016-.677.213-1.464.436l-1.425.405 1.537-1.542zm8.289-3.06a1.371 1.371 0 0 1-.059-.187l-.044-.156.156-.028c1.339-.227 2.776-.856 3.908-1.713.16-.125.252-.171.265-.134.054.165.272.95.265.959-.034.034-4.48 1.282-4.492 1.261zm-15.083-1.3c-.05-.039-1.179-3.866-1.264-4.29-.016-.084.146-.044 2.174.536 2.121.604 2.192.629 2.222.74.028.098.011.129-.125.223-.084.059-.769.724-1.523 1.479a63.877 63.877 0 0 1-1.39 1.367c-.016 0-.056-.025-.093-.054zm.821-4.378c-1.188-.343-2.164-.623-2.167-.626-.016-.012 1.261-4.433 1.285-4.46.022-.022 4.422 1.211 4.469 1.252.009.009-.269 1.017-.618 2.239-.576 2.02-.643 2.224-.723 2.22-.05-.003-1.059-.285-2.247-.626zm2.959.538c.012-.031.212-.723.444-1.534l.42-1.476.056.321c.093.556.265 1.188.464 1.741.106.296.187.539.181.545-.008.006-.332.101-.719.212-.389.109-.741.21-.786.224-.058.016-.075.006-.059-.034zM4.905 6.112c-1.187-.339-2.167-.635-2.18-.654-.04-.062-1.246-4.321-1.23-4.338.026-.025 4.31 1.204 4.351 1.246.047.051 1.28 4.379 1.246 4.376L4.91 6.113zm2.148-1.713l-.519-1.806-.078-.28 1.693-.483c.934-.265 1.724-.495 1.76-.508.034-.016-.083.14-.26.336A8.729 8.729 0 0 0 7.69 5.23a4.348 4.348 0 0 0-.132.561c0 .293-.115-.025-.505-1.39z"/></svg>',
 spot:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1DB954" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>',
 pin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.5s-6.5-6.6-6.5-11.2a6.5 6.5 0 0 1 13 0c0 4.6-6.5 11.2-6.5 11.2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="10.2" r="2.3" fill="currentColor"/></svg>'};
const esc=s=>(s==null?'':''+s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const url=s=>/^(https?:\/\/|\/)/.test(s||'')?esc(s):'#';
const lab=t=>` title="${esc(t)}" aria-label="${esc(t)}"`;
let ON=null;  // the Read aloud that is speaking: {b: button, u: texts, ut: utterance}
function rd(b,on,u){const t=on?u.stop:u.read;b.innerHTML=(on?IC.stop:IC.spk)+`<span class="rl">${esc(t)}</span>`;b.title=t;b.setAttribute('aria-label',t)}
function stop(){if('speechSynthesis'in window)speechSynthesis.cancel();if(ON){const o=ON;ON=null;if(o.b.isConnected)rd(o.b,0,o.u)}}
function speak(text,b,o){if(!('speechSynthesis'in window)){alert(o.u.noaudio);return}
 if(ON||speechSynthesis.speaking){stop();return}
 const ut=new SpeechSynthesisUtterance(text);ut.lang=o.speech;const v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').startsWith(o.L));if(v)ut.voice=v;
 ut.onend=ut.onerror=()=>{if(ON&&ON.ut===ut){ON=null;if(b.isConnected)rd(b,0,o.u)}};ON={b,u:o.u,ut};rd(b,1,o.u);speechSynthesis.speak(ut)}
const nm=(h,L)=>h.names[L]||h.names.en||'',tx=(h,L)=>(h.texts&&(h.texts[L]||h.texts.en))||'';
// o: {L, u (texts), cats, speech, spotify ({lang: url} or url), listen (episode page), pin (text of a "show on map" button, map page only)}
function html(h,o){const L=o.L,u=o.u,c=o.cats[h.category]||o.cats.landmark,name=nm(h,L),ep=!!(h.episode&&h.episode[L]);
 let s='';if(h.image)s+=`<img src="${url(h.image.local)}" alt="${esc(name)}"><div class="credit">${esc(u.photo)}: ${esc(h.image.author)}, <a href="${url(h.image.license_url||h.image.source)}">${esc(h.image.license)}</a>, <a href="${url(h.image.source)}">Wikimedia Commons</a></div>`;
 if(h.mini&&h.mini_source)s+=`<div class="credit">${esc(u.drawing)}: ${esc(h.mini_source.author)}, <a href="${url(h.mini_source.license_url||h.mini_source.source)}">${esc(h.mini_source.license)}</a>, <a href="${url(h.mini_source.source)}">Wikimedia Commons</a></div>`;
 s+=`<h2 tabindex="-1">${esc(name)}</h2><div class="badges"><span class="chip">${esc(c[2][L]||c[2].en)}</span> <span class="chip">${ep?'🎧 '+esc(u.ep):esc(u.also)}</span>${h.top?` <span class="chip">⭐ ${esc(u.topchip)}</span>`:''}</div>`;
 const st=h.status&&(h.status[L]||h.status.en);if(st)s+=`<div class="status">${esc(st)}</div>`;
 s+=`<p>${esc(tx(h,L))}</p><div class="row"><button type="button" class="ib rd"${lab(u.read)}>${IC.spk}<span class="rl">${esc(u.read)}</span></button>`;
 if(o.pin)s+=`<button type="button" class="ib pn"${lab(o.pin)}>${IC.pin}</button>`;
 const w=h.wikipedia&&(h.wikipedia[L]||h.wikipedia.en||h.wikipedia.nl);if(w)s+=`<a class="ib" href="${url(w)}" target="_blank" rel="noopener"${lab(u.wiki)}>${IC.wiki}</a>`;
 s+=`<a class="ib" href="https://www.google.com/maps/search/?api=1&amp;query=${+h.lat}%2C${+h.lon}" target="_blank" rel="noopener"${lab(u.gmaps)}>${IC.gm}</a>`;
 s+=`<a class="ib" href="https://www.openstreetmap.org/?mlat=${+h.lat}&amp;mlon=${+h.lon}#map=18/${+h.lat}/${+h.lon}" target="_blank" rel="noopener"${lab(u.osm)}>${IC.osm}</a>`;
 if(ep){const sp=o.spotify&&(typeof o.spotify==='string'?o.spotify:o.spotify[L]);s+=sp?`<a class="ib" href="${url(sp)}" target="_blank" rel="noopener"${lab(u.spot)}>${IC.spot}</a>`:`<a class="ib" href="${url(o.listen)}"${lab(u.listen)}>${IC.hp}</a>`}
 return s+'</div>'}
function bind(root,h,o){const b=root.querySelector('.rd');if(b)b.onclick=()=>speak(nm(h,o.L)+'. '+tx(h,o.L),b,o)}
window.WCCard={html,bind,stop,esc,IC};
})();
(()=>{
const de=document.getElementById('topd'),tile=document.getElementById('toptile');if(!de||!tile||!window.WCCard||!history.pushState)return;
let D;try{D=JSON.parse(de.textContent)}catch(e){return}
const H=D.h,U=D.ui,L=D.lang,esc=WCCard.esc,O={L,u:U,cats:D.cats,speech:D.speech,spotify:D.spotify,listen:D.pod};
const sn=h=>(h.names[L]||h.names.en||'').replace(/\s*\([^)]*\)$/,''),tx=h=>(h.texts&&(h.texts[L]||h.texts.en))||'';
const TOPC={S:H,pre:'#hl-',back:'#hl',lab:U.label};let C=TOPC,WP=null,TW,DR,after=null;
const frag=i=>C.pre+encodeURIComponent(C.S[i].id),ours=()=>/^#(hl|walk|w[cm]-)/.test(location.hash),hs=()=>history.state||{},q=s=>R.querySelector(s);
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
let R=null,sh,rows,cc,cw,pre=null,mv=null,open=false,cur=-1,last=-1,ltop=null,closing=false,inert=[],tm=0,seen=null;
const pic=h=>{const c=D.cats[h.category]||D.cats.landmark;return h.mini?`<img src="${esc(h.mini)}" alt="" width="56" height="56" loading="lazy">`:`<i style="background:${esc(c[0])}">${esc(c[1])}</i>`};
function build(){R=document.createElement('div');R.className='tops';R.id='tsheet';R.hidden=true;
 R.innerHTML=`<div class="tbd"></div><div class="tsh" role="dialog" aria-modal="true" aria-labelledby="tst" tabindex="-1"><div class="tgr" aria-hidden="true"></div>
<div class="tv tl"><div class="thd"><div><h2 id="tst" tabindex="-1">${esc(U.label)}</h2><p>${esc(D.city)}</p></div><button type="button" class="tx" aria-label="${esc(U.close)}" title="${esc(U.close)}">✕</button></div>
<ol class="trows">${H.map((h,i)=>`<li><button type="button" class="trow" data-i="${i}"><span class="tn">${i+1}</span>${pic(h)}<span class="tw"><b>${esc(sn(h))}</b><small>${esc(tx(h))}</small></span><span class="ar" aria-hidden="true">›</span></button></li>`).join('')}</ol>
<div class="tft"><a class="tbtn" href="${esc(D.map)}#hl">${esc(U.onmap)}</a><button type="button" class="tbtn tpl">${esc(U.plan)}</button></div></div>
<div class="tv twv" hidden></div>
<div class="tv tc" hidden><div class="thd"><button type="button" class="tbk">‹ ${esc(U.label)}</button><span class="tof" aria-live="polite"></span><button type="button" class="tx" aria-label="${esc(U.close)}" title="${esc(U.close)}">✕</button></div>
<div class="tcw"><div class="tcc hc"></div></div>
<div class="tft"><button type="button" class="tnv tpv" aria-label="${esc(U.prev)}" title="${esc(U.prev)}">‹</button><a class="tbtn tom" href="${esc(D.map)}">${esc(U.tomap)}</a><button type="button" class="twk" hidden></button><button type="button" class="tnv tnx" aria-label="${esc(U.next)}" title="${esc(U.next)}">›</button></div></div></div>`;
 document.body.appendChild(R);sh=q('.tsh');rows=q('.trows');cc=q('.tcc');cw=q('.tcw');TW=q('.twv');
 q('.tbd').onclick=close;R.querySelectorAll('.tx').forEach(b=>b.onclick=close);q('.tc .tbk').onclick=()=>go(C.back);q('.twk').onclick=()=>{C.tap(C.S[cur]);C.mid(q('.twk'),C.S[cur])};
 q('.tpl').onclick=()=>{ltop=rows.scrollTop;push('#walk',1);try{if(JSON.parse(localStorage.getItem('wc-walk-'+D.cid)).made)push('#walk-my',1)}catch(e){}sync(1)};
 q('.tom').addEventListener('click',()=>{if(mv)finish()});q('.tpv').onclick=()=>slide(-1);q('.tnx').onclick=()=>slide(1);
 rows.onclick=e=>{const b=e.target.closest('.trow');if(!b)return;ltop=rows.scrollTop;C=TOPC;history.pushState({wcTop:(hs().wcTop||0)+1,wcList:1,wcPrev:'#hl'},'',frag(+b.dataset.i));sync(1)};
 R.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close()}
  else if(cur>=0&&(e.key==='ArrowLeft'||e.key==='ArrowRight')&&!e.target.closest('input,textarea,select')){slide(e.key==='ArrowLeft'?-1:1)}
  else if(e.key==='Tab'){const f=[...sh.querySelectorAll('button,a[href]')].filter(x=>!x.disabled&&x.offsetParent);if(!f.length)return;const a=document.activeElement,i=f.indexOf(a);
   if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&(i<0||i===f.length-1)){e.preventDefault();f[0].focus()}}});
 // drag the top of the sheet down to close; swipe the card sideways for previous/next
 let y0=null,dy=0;const drag=DR=el=>{el.addEventListener('touchstart',e=>{if(e.touches.length===1&&!e.target.closest('button')){y0=e.touches[0].clientY;dy=0;sh.style.transition='none'}},{passive:true});
  el.addEventListener('touchmove',e=>{if(y0==null)return;dy=Math.max(0,e.touches[0].clientY-y0);sh.style.transform=`translateY(${dy}px)`},{passive:true});
  const end=()=>{if(y0==null)return;y0=null;sh.style.transition='';if(dy>90)close();else sh.style.transform=''};el.addEventListener('touchend',end);el.addEventListener('touchcancel',end)};
 drag(q('.tgr'));R.querySelectorAll('.thd').forEach(drag);
 // swipe: the card follows the finger with its neighbour next to it (carousel, Kaj 2026-12-22); first/last card only give a little
 let sx=null,sy=0,x0=0,t0=0,ax=0;
 cw.addEventListener('touchstart',e=>{if(e.touches.length!==1){if(ax===1&&mv)settle(0);sx=null;ax=0;return}if(mv)finish();sx=x0=e.touches[0].clientX;sy=e.touches[0].clientY;t0=e.timeStamp;ax=0},{passive:true});
 cw.addEventListener('touchmove',e=>{if(sx==null)return;const t=e.touches[0],dx=t.clientX-sx,dy=t.clientY-sy;
  if(!ax){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;ax=Math.abs(dx)>Math.abs(dy)*1.2?1:2;if(ax===1){sx=t.clientX;mv={k:0,el:null,x:0};return}}
  if(ax===1&&mv)place(t.clientX-sx)},{passive:true});
 const up=e=>{if(sx==null)return;const c=e.changedTouches[0],v=(c.clientX-x0)/Math.max(1,e.timeStamp-t0),a=ax;sx=null;ax=0;if(a!==1||!mv)return;
  const x=mv.x,go=e.type==='touchend'&&mv.el&&(Math.abs(x)>cw.clientWidth*.3||(Math.abs(x)>30&&Math.abs(v)>.4&&v*x>0));settle(go?mv.k:0)};
 cw.addEventListener('touchend',up);cw.addEventListener('touchcancel',up)}
function pane(i){const d=document.createElement('div');d.className='tcc hc';d.innerHTML=WCCard.html(C.S[i],O);WCCard.bind(d,C.S[i],O);return d}
const shift=(el,x)=>{if(el)el.style.transform=x?`translateX(${x}px)`:''};
// x = how far the card is dragged; brings in the neighbour on that side
function place(x){const W=cw.clientWidth,k=x<0?1:x>0?-1:mv.k,i=cur+k;
 if(k!==mv.k){if(mv.el)mv.el.remove();mv.el=null;mv.k=k;if(k&&i>=0&&i<C.S.length){mv.el=pane(i);mv.el.inert=true;cw.appendChild(mv.el)}}
 mv.x=x=mv.el?Math.max(-W,Math.min(W,x)):x*.25;shift(cc,x);shift(mv.el,x+mv.k*W)}
// slide on to the neighbour (k = ±1) or back (0), then make it the card
function settle(k){const W=cw.clientWidth,m=mv;m.go=k;if(still()){finish();return}if(k)bar(cur+k);
 for(const el of[cc,m.el])if(el)el.style.transition='transform .22s ease-out';cw.getBoundingClientRect();shift(cc,-k*W);shift(m.el,(m.k-k)*W);m.t=setTimeout(finish,240)}
function finish(){const m=mv;if(!m)return;mv=null;clearTimeout(m.t);cc.style.transition=cc.style.transform='';
 if(m.go&&m.el){const old=cc;m.el.style.transition=m.el.style.transform='';m.el.inert=false;pre=cc=m.el;old.remove();step(m.go);pre=null}else if(m.el)m.el.remove()}
function slide(k){if(mv)finish();if(cur<0||cur+k<0||cur+k>=C.S.length)return;if(still()){step(k);return}mv={k:0,el:null,x:0};place(-k);shift(cc,0);shift(mv.el,k*cw.clientWidth);settle(k)}
function want(){const m=location.hash.match(/^#hl(?:-(.+))?$/);if(!m)return null;if(!m[1])return -1;let id=m[1];try{id=decodeURIComponent(id)}catch(e){}return H.findIndex(h=>h.id===id)}
function drop(){if(mv){if(mv.go&&C===TOPC)last=cur+mv.go;mv.go=0;finish()}}
function showList(){drop();cur=-1;q('.tc').hidden=TW.hidden=true;q('.tl').hidden=false;R.classList.remove('card');sh.setAttribute('aria-labelledby','tst');
 rows.querySelectorAll('.trow').forEach((b,i)=>b.classList.toggle('cur',i===last));const r=last>=0&&rows.children[last];
 rows.scrollTop=ltop!=null?ltop:r?Math.max(0,r.offsetTop-(rows.clientHeight-r.offsetHeight)/2):0}
function bar(i){const n=C.S.length,a=q('.tom'),m=q('.twk');q('.tof').textContent=U.of.replace('{i}',i+1).replace('{n}',n);q('.tpv').disabled=i===0;q('.tnx').disabled=i===n-1;
 a.hidden=!!C.mid;m.hidden=!C.mid;if(C.mid)C.mid(m,C.S[i]);else a.href=D.map+frag(i)}
function showCard(i){const h=C.S[i];if(!pre)drop();cur=i;if(C===TOPC)last=i;q('.tl').hidden=TW.hidden=true;q('.tc').hidden=false;R.classList.add('card');q('.tc .tbk').textContent='‹ '+C.lab;
 if(!pre){cc.innerHTML=WCCard.html(h,O);WCCard.bind(cc,h,O)}cc.scrollTop=0;cc.querySelector('h2').id='tch';sh.setAttribute('aria-labelledby','tch');
 bar(i);
 for(const j of[i+1,i-1])if(C.S[j]&&C.S[j].image)new Image().src=C.S[j].image.local}   // neighbours' photos ready for the swipe
// the walk's views (wc_walk.py → /walk.js + /walk.css), fetched at the first use
function showWalk(){drop();cur=-1;q('.tl').hidden=q('.tc').hidden=true;TW.hidden=false;R.classList.remove('card');sh.setAttribute('aria-labelledby','twt')}
function lw(){if(lw.p)return;lw.p=1;let n=2;const ok=()=>{if(!--n){seen=null;sync(1)}},no=()=>{lw.p=0;if(ours()&&!/^#hl/.test(location.hash)){history.replaceState(history.state,'','#hl');sync(1)}};
 const l=document.createElement('link');l.rel='stylesheet';l.href=D.wcss;l.onload=l.onerror=ok;const s=document.createElement('script');s.src=D.wjs;s.onload=ok;s.onerror=no;document.head.append(l,s)}
const push=(f,quiet)=>{history.pushState({wcTop:(hs().wcTop||0)+1,wcPrev:location.hash},'',f);if(!quiet)sync(1)};
// to a layer below: one step back when that is what lies under this one, else in place
function go(f,then){if(hs().wcPrev===f||(f==='#hl'&&hs().wcList)){after=then;history.back()}else{history.replaceState(history.state,'',f);sync(1);if(then)then()}}
function focusIn(){const a=document.activeElement;if(cur<0&&TW&&!TW.hidden){WP.focus();return}if(cur<0){const r=last>=0&&rows.querySelector('.cur');(r||q('#tst')).focus({preventScroll:!!r&&ltop!=null})}
 else if(!(a&&a.classList.contains('tnv')&&!a.disabled&&sh.contains(a)))cc.querySelector('h2').focus({preventScroll:true})}
function sync(anim){const wk=D.cid&&/^#(walk(-my|-start)?$|w[cm]-.)/.test(location.hash);let w=wk?-2:want();const key=w==null?null:location.hash;if(key===seen&&open===(w!=null))return;
 if(wk){if(!window.WCWalk){lw();return}if(!R)build();if(!WP)WP=WCWalk.panel({D,H,tw:TW,go,push,close,drag:DR,pic,resync:()=>{seen=null;sync(0)}});
  const r=WP.at(location.hash);if(r.then){r.then(()=>{seen=null;sync(anim)});return}if(r.card){C=r.card;w=C.i}seen=location.hash}else{seen=key;if(w!=null)C=TOPC}
 WCCard.stop();
 if(w==null){if(!open)return;open=false;drop();sh.style.transform='';R.classList.remove('on');
  const done=()=>{R.hidden=true;inert.forEach(el=>el.inert=false);inert=[];document.documentElement.style.overflow=document.documentElement.style.overscrollBehavior='';document.body.style.paddingRight='';ltop=null;tile.focus({preventScroll:true})};
  if(anim&&!still())tm=setTimeout(done,260);else done();return}
 clearTimeout(tm);if(!R)build();if(w===-2)showWalk();else if(w<0)showList();else showCard(w);
 if(!open){open=true;R.hidden=false;const sw=innerWidth-document.documentElement.clientWidth;
  for(const el of document.body.children)if(el!==R&&!el.inert&&el.tagName!=='SCRIPT'){el.inert=true;inert.push(el)}
  document.documentElement.style.overflow='hidden';document.documentElement.style.overscrollBehavior='none';if(sw>0)document.body.style.paddingRight=sw+'px';
  if(w===-1)showList();   // scroll place needs the sheet laid out
  if(anim&&!still()){sh.getBoundingClientRect();requestAnimationFrame(()=>R.classList.add('on'))}else R.classList.add('on')}
 focusIn()}
function close(){const d=hs().wcTop||0;if(d>0){closing=true;history.go(-d)}else{history.replaceState(null,'',location.pathname+location.search);sync(1)}}
function step(k){const i=cur+k;if(cur<0||i<0||i>=C.S.length)return;history.replaceState(history.state,'',frag(i));sync(1)}
tile.setAttribute('aria-haspopup','dialog');
tile.addEventListener('click',e=>{if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();ltop=null;last=-1;history.pushState({wcTop:1},'','#hl');sync(1)});
addEventListener('popstate',()=>{if(closing){closing=false;if(ours())history.replaceState(null,'',location.pathname+location.search)}sync(1);if(after){const f=after;after=null;f()}});
addEventListener('hashchange',()=>sync(1));addEventListener('pageshow',e=>{if(e.persisted){if(WP)seen=null;sync(0)}});
addEventListener('storage',e=>{if(WP&&open&&e.key==='wc-walk-'+D.cid){seen=null;sync(0)}});addEventListener('pagehide',()=>WCCard.stop());
sync(0);
})();
