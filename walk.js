(()=>{
const T={"en":{"plan":"Plan a walk","onmap":"On the map","choose":"Choose your stops","my":"My walk","nchosen":"{n} stops chosen","nchosen1":"1 stop chosen","stops":"{n} stops","stop1":"1 stop","create":"Create my walk","about":"about","walk":"{t} walk","min":"min","h":"h","est":"Estimate, without visits. Google Maps shows the real route.","open":"Open in Google Maps","part":"Part {i}","startl":"Start:","start":"Start","change":"Change","leg":"{d} further","fromst":"{d} from the start","fromc":"{d} from the centre","far":"better as a separate trip","rest":"More places","pass":"You also pass","extra":"{d} extra","extra0":"hardly any extra walking","to":"at {v}","kinds":{"viewpoint":"the viewpoint","promenade":"the promenade","beach":"the beach","swimming":"the swimming spot","landing":"the landing stage","path":"the nearest path","cafe":"the café"},"add":"Add to my walk","inw":"In my walk","stopi":"Stop {i}","chg":"Change stops","startq":"Where does the walk start?","sauto":"Shortest walk","sautod":"starts at {stop}","shere":"Where I am now","shered":"Asks for your location once","spick":"Pick a point on the map","spicked":"Point on the map","rmpt":"Remove this point","sstop":"Or at a stop","legend":"Dashed line = order of the stops, not the path.","partsn":"Google Maps takes 10 stops at a time, so this walk is in {k} parts.","parth":"Part {i} · stops {a}–{b} · {d} · starts at stop {n}","empty":"Tick the places you want to see.","refused":"Location is off for this site, so the nearest stop cannot go first. Google Maps will still start from where you are.","noloc":"Your location could not be found, so the order stays as it was. Google Maps will still start from where you are.","faraway":"You are about {d} from {city}. The walk now starts at {stop}.","app":"Works best with the Google Maps app. A phone browser may show only some of the stops.","pickh":"Move the map or tap where you want to start.","pickok":"Start here","cancel":"Cancel","pickfar":"This point is about {d} from the nearest stop.","list":"List","spread":"The highlights here lie far apart. Tick the ones you want to combine.","err":"The other places could not be loaded. Try again."},"nl":{"plan":"Wandeling plannen","onmap":"Op de kaart","choose":"Kies je stops","my":"Mijn wandeling","nchosen":"{n} stops gekozen","nchosen1":"1 stop gekozen","stops":"{n} stops","stop1":"1 stop","create":"Maak mijn wandeling","about":"ca.","walk":"{t} lopen","min":"min","h":"u","est":"Schatting, zonder bezoektijd. Google Maps toont de echte route.","open":"Open in Google Maps","part":"Deel {i}","startl":"Start:","start":"Start","change":"Wijzig","leg":"{d} verder","fromst":"{d} vanaf de start","fromc":"{d} van het centrum","far":"beter als apart uitstapje","rest":"Meer plekken","pass":"Je komt ook langs","extra":"{d} extra","extra0":"bijna geen extra afstand","to":"bij {v}","kinds":{"viewpoint":"het uitzichtpunt","promenade":"de promenade","beach":"het strand","swimming":"de zwemplek","landing":"de steiger","path":"het dichtstbijzijnde pad","cafe":"het café"},"add":"Toevoegen aan wandeling","inw":"In mijn wandeling","stopi":"Stop {i}","chg":"Stops wijzigen","startq":"Waar begint de wandeling?","sauto":"Kortste wandeling","sautod":"begint bij {stop}","shere":"Waar ik nu ben","shered":"Vraagt één keer om je locatie","spick":"Kies een punt op de kaart","spicked":"Punt op de kaart","rmpt":"Dit punt verwijderen","sstop":"Of bij een stop","legend":"Stippellijn = volgorde van de stops, niet de route.","partsn":"Google Maps neemt 10 stops per keer, dus deze wandeling heeft {k} delen.","parth":"Deel {i} · stops {a}–{b} · {d} · begint bij stop {n}","empty":"Vink de plekken aan die je wilt zien.","refused":"Locatie staat uit voor deze site, dus de dichtstbijzijnde stop kan niet vooraan. Google Maps start wel vanaf waar je bent.","noloc":"Je locatie is niet gevonden, dus de volgorde blijft zoals die was. Google Maps start wel vanaf waar je bent.","faraway":"Je bent ca. {d} van {city}. De wandeling begint nu bij {stop}.","app":"Werkt het best met de Google Maps-app. Een browser op je telefoon toont soms maar een deel van de stops.","pickh":"Verschuif de kaart of tik waar je wilt beginnen.","pickok":"Hier beginnen","cancel":"Annuleren","pickfar":"Dit punt ligt ca. {d} van de dichtstbijzijnde stop.","list":"Lijst","spread":"De hoogtepunten liggen hier ver uit elkaar. Vink aan wat je wilt combineren.","err":"De andere plekken konden niet worden geladen. Probeer het opnieuw."},"de":{"plan":"Rundgang planen","onmap":"Auf der Karte","choose":"Stopps auswählen","my":"Mein Rundgang","nchosen":"{n} Stopps gewählt","nchosen1":"1 Stopp gewählt","stops":"{n} Stopps","stop1":"1 Stopp","create":"Rundgang erstellen","about":"ca.","walk":"{t} zu Fuß","min":"Min.","h":"Std.","est":"Schätzung ohne Besichtigungen. Google Maps zeigt den genauen Weg.","open":"In Google Maps öffnen","part":"Teil {i}","startl":"Start:","start":"Start","change":"Ändern","leg":"{d} weiter","fromst":"{d} vom Start","fromc":"{d} vom Zentrum","far":"besser als eigener Ausflug","rest":"Weitere Orte","pass":"Unterwegs liegen auch","extra":"{d} mehr","extra0":"kaum Umweg","to":"Ziel: {v}","kinds":{"viewpoint":"Aussichtspunkt","promenade":"Promenade","beach":"Strand","swimming":"Badestelle","landing":"Anleger","path":"nächster Weg","cafe":"Café"},"add":"Zum Rundgang hinzufügen","inw":"In meinem Rundgang","stopi":"Stopp {i}","chg":"Stopps ändern","startq":"Wo beginnt der Rundgang?","sauto":"Kürzester Weg","sautod":"beginnt bei {stop}","shere":"Mein Standort","shered":"Fragt einmal nach dem Standort","spick":"Punkt auf der Karte wählen","spicked":"Punkt auf der Karte","rmpt":"Diesen Punkt entfernen","sstop":"Oder an einem Stopp","legend":"Gestrichelte Linie = Reihenfolge, nicht der Weg.","partsn":"Google Maps nimmt 10 Stopps auf einmal, daher {k} Teile.","parth":"Teil {i} · Stopps {a}–{b} · {d} · beginnt bei Stopp {n}","empty":"Orte antippen, die dabei sein sollen.","refused":"Der Standort ist für diese Seite aus, daher kann der nächste Stopp nicht zuerst kommen. Google Maps startet trotzdem am Standort.","noloc":"Der Standort wurde nicht gefunden, die Reihenfolge bleibt wie sie war. Google Maps startet trotzdem am Standort.","faraway":"Du bist ca. {d} von {city} entfernt. Der Rundgang beginnt jetzt bei {stop}.","app":"Funktioniert am besten mit der Google-Maps-App. Ein Browser auf dem Handy zeigt eventuell nur einen Teil der Stopps.","pickh":"Karte verschieben oder antippen, wo es losgehen soll.","pickok":"Hier starten","cancel":"Abbrechen","pickfar":"Dieser Punkt liegt ca. {d} vom nächsten Stopp entfernt.","list":"Liste","spread":"Die Sehenswürdigkeiten liegen hier weit auseinander. Antippen, was zusammenpasst.","err":"Die anderen Orte konnten nicht geladen werden. Bitte noch einmal versuchen."},"fr":{"plan":"Créer une balade","onmap":"Sur la carte","choose":"Choisissez vos étapes","my":"Ma balade","nchosen":"{n} étapes choisies","nchosen1":"1 étape choisie","stops":"{n} étapes","stop1":"1 étape","create":"Créer ma balade","about":"env.","walk":"{t} à pied","min":"min","h":"h","est":"Estimation, hors visites. Google Maps affiche l'itinéraire réel.","open":"Ouvrir dans Google Maps","part":"Partie {i}","startl":"Départ :","start":"Départ","change":"Modifier","leg":"{d} plus loin","fromst":"à {d} du départ","fromc":"à {d} du centre","far":"plutôt une sortie à part","rest":"Autres lieux","pass":"Vous passez aussi près de","extra":"{d} de plus","extra0":"presque aucun détour","to":"arrivée : {v}","kinds":{"viewpoint":"point de vue","promenade":"promenade","beach":"plage","swimming":"baignade","landing":"embarcadère","path":"chemin le plus proche","cafe":"café"},"add":"Ajouter à ma balade","inw":"Dans ma balade","stopi":"Étape {i}","chg":"Modifier les étapes","startq":"Où commence la balade ?","sauto":"Balade la plus courte","sautod":"départ : {stop}","shere":"Ma position","shered":"Demande la position une fois","spick":"Choisir un point sur la carte","spicked":"Point sur la carte","rmpt":"Retirer ce point","sstop":"Ou à une étape","legend":"Pointillés = ordre des étapes, pas le chemin.","partsn":"Google Maps accepte 10 étapes à la fois : la balade est en {k} parties.","parth":"Partie {i} · étapes {a}–{b} · {d} · départ : étape {n}","empty":"Cochez les lieux à voir.","refused":"La position est désactivée pour ce site : l'étape la plus proche ne peut pas passer en premier. Google Maps partira quand même de votre position.","noloc":"Votre position est introuvable : l'ordre reste inchangé. Google Maps partira quand même de votre position.","faraway":"Vous êtes à env. {d} de {city}. La balade commence à {stop}.","app":"Fonctionne mieux avec l'appli Google Maps. Un navigateur mobile peut n'afficher qu'une partie des étapes.","pickh":"Déplacez la carte ou touchez le point de départ.","pickok":"Partir d'ici","cancel":"Annuler","pickfar":"Ce point est à env. {d} de l'étape la plus proche.","list":"Liste","spread":"Les lieux sont éloignés les uns des autres. Cochez ceux à combiner.","err":"Les autres lieux n'ont pas pu être chargés. Réessayez."},"es":{"plan":"Planear un paseo","onmap":"En el mapa","choose":"Elige tus paradas","my":"Mi paseo","nchosen":"{n} paradas elegidas","nchosen1":"1 parada elegida","stops":"{n} paradas","stop1":"1 parada","create":"Crear mi paseo","about":"aprox.","walk":"{t} a pie","min":"min","h":"h","est":"Estimación, sin visitas. Google Maps muestra la ruta real.","open":"Abrir en Google Maps","part":"Parte {i}","startl":"Inicio:","start":"Inicio","change":"Cambiar","leg":"{d} más","fromst":"a {d} del inicio","fromc":"a {d} del centro","far":"mejor como excursión aparte","rest":"Más lugares","pass":"También pasas cerca de","extra":"{d} más","extra0":"casi sin desvío","to":"llegada: {v}","kinds":{"viewpoint":"mirador","promenade":"paseo","beach":"playa","swimming":"zona de baño","landing":"embarcadero","path":"camino más cercano","cafe":"café"},"add":"Añadir a mi paseo","inw":"En mi paseo","stopi":"Parada {i}","chg":"Cambiar paradas","startq":"¿Dónde empieza el paseo?","sauto":"Paseo más corto","sautod":"empieza en {stop}","shere":"Mi ubicación","shered":"Pide la ubicación una vez","spick":"Elegir un punto en el mapa","spicked":"Punto en el mapa","rmpt":"Quitar este punto","sstop":"O en una parada","legend":"Línea discontinua = orden, no el camino.","partsn":"Google Maps admite 10 paradas cada vez: el paseo va en {k} partes.","parth":"Parte {i} · paradas {a}–{b} · {d} · empieza en la parada {n}","empty":"Marca los lugares que quieres ver.","refused":"La ubicación está desactivada para este sitio, así que la parada más cercana no puede ir primero. Google Maps saldrá igualmente desde donde estás.","noloc":"No se encontró tu ubicación, así que el orden queda como estaba. Google Maps saldrá igualmente desde donde estás.","faraway":"Estás a aprox. {d} de {city}. El paseo empieza ahora en {stop}.","app":"Funciona mejor con la app de Google Maps. Un navegador del móvil puede mostrar solo algunas paradas.","pickh":"Mueve el mapa o toca donde quieres empezar.","pickok":"Empezar aquí","cancel":"Cancelar","pickfar":"Este punto está a aprox. {d} de la parada más cercana.","list":"Lista","spread":"Los lugares están lejos unos de otros. Marca los que quieras combinar.","err":"No se pudieron cargar los otros lugares. Inténtalo de nuevo."},"it":{"plan":"Crea un percorso","onmap":"Sulla mappa","choose":"Scegli le tappe","my":"Il mio percorso","nchosen":"{n} tappe scelte","nchosen1":"1 tappa scelta","stops":"{n} tappe","stop1":"1 tappa","create":"Crea il mio percorso","about":"circa","walk":"{t} a piedi","min":"min","h":"h","est":"Stima, visite escluse. Google Maps mostra il percorso reale.","open":"Apri in Google Maps","part":"Parte {i}","startl":"Partenza:","start":"Partenza","change":"Cambia","leg":"{d} più avanti","fromst":"a {d} dalla partenza","fromc":"a {d} dal centro","far":"meglio come gita a parte","rest":"Altri luoghi","pass":"Passi anche vicino a","extra":"{d} in più","extra0":"quasi nessuna deviazione","to":"arrivo: {v}","kinds":{"viewpoint":"punto panoramico","promenade":"passeggiata","beach":"spiaggia","swimming":"area balneabile","landing":"imbarcadero","path":"sentiero più vicino","cafe":"bar"},"add":"Aggiungi al percorso","inw":"Nel mio percorso","stopi":"Tappa {i}","chg":"Cambia tappe","startq":"Dove inizia il percorso?","sauto":"Percorso più breve","sautod":"parte da {stop}","shere":"La mia posizione","shered":"Chiede la posizione una volta","spick":"Scegli un punto sulla mappa","spicked":"Punto sulla mappa","rmpt":"Togli questo punto","sstop":"O da una tappa","legend":"Linea tratteggiata = ordine, non il percorso.","partsn":"Google Maps accetta 10 tappe alla volta: il percorso è in {k} parti.","parth":"Parte {i} · tappe {a}–{b} · {d} · parte dalla tappa {n}","empty":"Seleziona i luoghi da vedere.","refused":"La posizione è disattivata per questo sito, quindi la tappa più vicina non può essere la prima. Google Maps partirà comunque da dove sei.","noloc":"La tua posizione non è stata trovata, quindi l'ordine resta com'era. Google Maps partirà comunque da dove sei.","faraway":"Sei a circa {d} da {city}. Il percorso parte ora da {stop}.","app":"Funziona meglio con l'app Google Maps. Un browser sul telefono può mostrare solo alcune tappe.","pickh":"Sposta la mappa o tocca il punto di partenza.","pickok":"Parti da qui","cancel":"Annulla","pickfar":"Questo punto è a circa {d} dalla tappa più vicina.","list":"Elenco","spread":"Qui i luoghi sono lontani tra loro. Seleziona quelli da combinare.","err":"Non è stato possibile caricare gli altri luoghi. Riprova."}},WF=1.3,MPM=75,NEAR=2000,PASS=100,PASSN=5,FARPT=10000,MAXP=10,rad=Math.PI/180,E=s=>WCCard.esc(s);
const IC={map:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5 9 4l6 2.5L20.5 4v13.5L15 20l-6-2.5L3.5 20zM9 4v13.5M15 6.5V20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
 flag:'<svg viewBox="0 0 30 34" width="30" height="34" aria-hidden="true"><path d="M6 3v30" stroke="#123333" stroke-width="3" stroke-linecap="round"/><path d="M7.5 4h19l-5.5 6.5 5.5 6.5h-19z" fill="#e2683c" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>',
 walk:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="13" cy="4.2" r="2.1" fill="currentColor"/><path d="M12.5 8.5 9 11v3.5M12.5 8.5l1 5 3 2.5V21M12.5 8.5l3.5 2 2.5.5M13.5 13.5 11 17l-3 3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
// metres in a straight line between two {lat, lon}
// where you arrive: a lake or wood has its own point (`visit`), every other place is its pin
const at=h=>h.visit||h;
const dist=(p,q)=>{const a=at(p),b=at(q);return 6371000*Math.hypot((b.lon-a.lon)*rad*Math.cos((a.lat+b.lat)/2*rad),(b.lat-a.lat)*rad)};
// metres from h to the straight line a-b
function off(h,a,b){h=at(h);a=at(a);b=at(b);const k=Math.cos(h.lat*rad)*rad*6371000,m=rad*6371000,ax=(a.lon-h.lon)*k,ay=(a.lat-h.lat)*m,dx=(b.lon-a.lon)*k,dy=(b.lat-a.lat)*m,l=dx*dx+dy*dy,
 t=l?Math.max(0,Math.min(1,-(ax*dx+ay*dy)/l)):0;return Math.hypot(ax+t*dx,ay+t*dy)}
const plen=(M,o)=>{let s=0;for(let i=1;i<o.length;i++)s+=M[o[i-1]][o[i]];return s};
function nnp(M,s){const n=M.length,u=new Array(n).fill(0),o=[s];u[s]=1;for(let c=s;o.length<n;){let b=-1;for(let j=0;j<n;j++)if(!u[j]&&(b<0||M[c][j]<M[c][b]))b=j;u[b]=1;o.push(c=b)}return o}
// 2-opt for an open path: turn o[i..j] around when that is shorter; f = 1 keeps o[0] in place
function opt2(M,o,f){const n=o.length;for(let go=1,g=0;go&&g<60;g++){go=0;for(let i=f;i<n-1;i++)for(let j=i+1;j<n;j++){
 const d=(i?M[o[i-1]][o[j]]-M[o[i-1]][o[i]]:0)+(j<n-1?M[o[i]][o[j+1]]-M[o[j]][o[j+1]]:0);
 if(d<-1e-6){for(let a=i,b=j;a<b;a++,b--){const t=o[a];o[a]=o[b];o[b]=t}go=1}}}return o}
// or-opt: move a run of 1-3 stops to a better place (either way round); the change in length is worked out from the
// four legs it touches (a missing neighbour at an end of the path counts as 0)
function oropt(M,o,f){const n=o.length,D=(a,b)=>a<0||b<0?0:M[a][b];for(let go=1,g=0;go&&g<30;g++){go=0;
 for(let s=1;s<=3&&s<n;s++)for(let i=f;i+s<=n;i++){const seg=o.slice(i,i+s),rest=o.slice(0,i).concat(o.slice(i+s)),A=seg[0],Z=seg[s-1],
   pv=i?o[i-1]:-1,nx=i+s<n?o[i+s]:-1,gain=D(pv,A)+D(Z,nx)-D(pv,nx);let bp=-1,br=0,bd=-1e-6;
  for(let p=f;p<=rest.length;p++){const a=p?rest[p-1]:-1,b=p<rest.length?rest[p]:-1,base=D(a,b);
   for(let r=0;r<(s>1?2:1);r++){const d=D(a,r?Z:A)+D(r?A:Z,b)-base-gain;if(d<bd){bd=d;bp=p;br=r}}}
  if(bp>=0){const c=rest.slice(0,bp).concat(br?seg.reverse():seg,rest.slice(bp));for(let k=0;k<n;k++)o[k]=c[k];go=1}}}return o}
// the order to walk P in: indexes of P. fix = P[0] is the start; else every stop is tried as start
function order(P,fix){const n=P.length;if(n<3)return P.map((_,i)=>i);const M=P.map(a=>P.map(b=>dist(a,b))),f=fix?1:0;let best=null,bl=Infinity;
 for(let s=0;s<(fix?1:n);s++){const o=opt2(M,nnp(M,s),f),l=plen(M,o);if(l<bl-1e-6){bl=l;best=o}}
 for(let g=0;g<6;g++){const l0=plen(M,best);oropt(M,best,f);opt2(M,best,f);if(plen(M,best)>l0-1e-6)break}
 return best}
// length (metres, straight) of plain nearest-next: from P[0] (fix) or the best of all starts. For the tests.
function nnLen(P,fix){const M=P.map(a=>P.map(b=>dist(a,b)));let b=Infinity;for(let s=0;s<(fix?1:P.length);s++)b=Math.min(b,plen(M,nnp(M,s)));return P.length?b:0}
const pathLen=(P,o)=>{let s=0;for(let i=1;i<o.length;i++)s+=dist(P[o[i-1]],P[o[i]]);return s};
// texts: rounded so they do not look exact (50 m steps, half kilometres, 5 minutes)
const num=(x,L)=>L==='en'?''+x:(''+x).replace('.',',');
function fd(m,L){if(m<975)return Math.max(50,Math.round(m/50)*50)+' m';const k=m<9750?Math.round(m/500)/2:Math.round(m/1000);return num(k,L)+' km'}
const ab=(m,L)=>T[L].about+' '+fd(m,L);
function ft(m,L){const t=T[L],x=Math.max(5,Math.round(m/MPM/5)*5),h=Math.floor(x/60),r=x%60;return h?h+' '+t.h+(r?' '+r+' '+t.min:''):x+' '+t.min}
const nm=(h,L)=>(h.names[L]||h.names.en||'').replace(/\s*\([^)]*\)$/,'');
const ll=q=>{const p=at(q);return(+p.lat).toFixed(5)+'%2C'+(+p.lon).toFixed(5)};
const goal=(h,L)=>h.visit?' · '+T[L].to.replace('{v}',h.visit.name||T[L].kinds[h.visit.kind]||nm(h,L)):'';
// Google Maps walking directions: org (or null = Google's "your location") → every stop of ss, the last is the destination
function gurl(org,ss){let u='https://www.google.com/maps/dir/?api=1&travelmode=walking';if(!ss.length)return u;if(org)u+='&origin='+ll(org);
 u+='&destination='+ll(ss[ss.length-1]);if(ss.length>1)u+='&waypoints='+ss.slice(0,-1).map(ll).join('%7C');return u}
// storage: per city; when the browser refuses (private mode) the walk lives in this page only
const MEM={},BAD={},HERE={};
function rd(c){if(BAD[c])return MEM[c]||null;try{return JSON.parse(localStorage.getItem('wc-walk-'+c))}catch(e){return MEM[c]||null}}
function wr(c,s){MEM[c]=s;try{localStorage.setItem('wc-walk-'+c,JSON.stringify(s));BAD[c]=0}catch(e){BAD[c]=1}}
function clean(s){if(!s||typeof s!=='object'||s.v!==1||!Array.isArray(s.ids))return null;
 const str=a=>Array.isArray(a)?[...new Set(a.filter(x=>typeof x==='string'&&x&&x.length<200))].slice(0,300):[],fin=x=>typeof x==='number'&&isFinite(x);
 let st=s.start;const k=st&&typeof st==='object'?st.k:'';
 st=k==='stop'&&typeof st.id==='string'?{k,id:st.id}:k==='pt'&&fin(st.lat)&&fin(st.lon)&&Math.abs(st.lat)<=90&&Math.abs(st.lon)<=180?{k,lat:st.lat,lon:st.lon}:k==='here'?{k}:{k:'auto'};
 return{ids:str(s.ids),made:!!s.made,start:st,ord:str(s.ord),op:Array.isArray(s.op)?s.op.filter(x=>Number.isInteger(x)&&x>=0&&x<50):[]}}
// the walk of one city. pts: places {id, lat, lon, top, names}; mid: [lat, lon] middle of the city's places;
// full: pts holds every place of the city (false on the start screen until the other places are loaded)
function open(cid,pts,mid,full){const by={},C={lat:mid[0],lon:mid[1]};let S,rt=null;
 const put=a=>a.forEach(h=>{if(h&&h.id&&isFinite(h.lat)&&isFinite(h.lon))by[h.id]=h});put(pts);
 const near=h=>dist(C,h)<=NEAR,def=()=>Object.values(by).filter(h=>h.top&&near(h)).map(h=>h.id);
 const picked=()=>S.ids.filter(id=>by[id]).sort().map(id=>by[id]),ids=r=>r.stops.map(h=>h.id);
 function load(){const s=clean(rd(cid));S=s||{ids:def(),made:false,start:{k:'auto'},ord:[],op:[]};W.saved=!!s;if(full)S.ids=S.ids.filter(id=>by[id]);
  if(!picked().length)S.made=false;rt=null}
 function store(){rt=null;if(S.start.k==='here')S.ord=ids(route());W.saved=true;wr(cid,{v:1,ids:S.ids,made:S.made?1:0,start:S.start,ord:S.start.k==='here'?S.ord:[],op:S.op})}
 const route=()=>rt||(rt=calc(picked()));
 function calc(P){const st=S.start,n=P.length;let o=null,sp=null,k=st.k;
  if(k==='stop'&&!P.some(h=>h.id===st.id))k='auto';
  if(k==='pt')sp={lat:st.lat,lon:st.lon};else if(k==='here'&&HERE[cid])sp=HERE[cid];
  // a picked point: the best order from that point. Where I am now: the nearest stop goes first, the rest follows from it
  if(k==='pt')o=order([sp].concat(P),1).slice(1).map(i=>P[i-1]);
  else{let f=k==='stop'?st.id:null;
   if(sp)f=n?P.reduce((a,h)=>dist(sp,h)<dist(sp,a)?h:a).id:null;
   else if(k==='here'){const q=S.ord.filter(id=>P.some(h=>h.id===id));if(q.length===n)o=q.map(id=>by[id]);else f=q[0]||null}
   if(!o){const a=f?P.filter(h=>h.id===f).concat(P.filter(h=>h.id!==f)):P;o=order(a,f?1:0).map(i=>a[i])}}
  const legs=o.map((h,i)=>WF*(i?dist(o[i-1],h):sp?dist(sp,h):0)),kk=Math.ceil(n/MAXP),parts=[];
  for(let p=0,a=0;p<kk;p++){const b=a+Math.floor(n/kk)+(p<n%kk?1:0),ss=o.slice(a,b),org=p?o[a-1]:k==='pt'?sp:k==='here'?null:n>1?ss.shift():null;
   parts.push({a,b,m:legs.slice(a,b).reduce((x,y)=>x+y,0),url:gurl(org,ss)});a=b}
  return{stops:o,legs,parts,total:legs.reduce((x,y)=>x+y,0),k,sp}}
 // places left out of the walk but at most PASS metres from its (straight) line: the closest PASSN, each with the metres it
 // adds to the walk (the walk with it, worked out as if it were added, minus the walk now)
 function passing(){const r=route();if(r.pass)return r.pass;const l=(r.sp?[r.sp]:[]).concat(r.stops),P=picked();if(l.length<2)return r.pass=[];
  return r.pass=Object.values(by).filter(h=>!S.ids.includes(h.id)).map(h=>{let m=Infinity;for(let i=1;i<l.length;i++)m=Math.min(m,off(h,l[i-1],l[i]));return{h,m}})
   .filter(x=>x.m<=PASS).sort((a,b)=>a.m-b.m).slice(0,PASSN).map(x=>({h:x.h,m:x.m,x:Math.max(0,calc(P.concat(x.h).sort((a,b)=>a.id<b.id?-1:1)).total-r.total)}))}
 const W={load,route,passing,near,saved:false,msg:'',
  get made(){return S.made},get start(){return S.start},
  has:id=>S.ids.includes(id)&&!!by[id],count:()=>picked().length,def,fromMid:h=>dist(C,h),
  missing:()=>!full&&S.ids.some(id=>!by[id]),
  add(a,f){put(a);if(f){full=true;S.ids=S.ids.filter(id=>by[id])}rt=null},
  // keep: the walk stays "created" (a stop added or left out in step 2); else it has to be created again
  toggle(id,keep){if(!by[id])return;const i=S.ids.indexOf(id);if(i<0)S.ids.push(id);else S.ids.splice(i,1);
   if(!keep||!picked().length)S.made=false;S.op=[];if(i>=0&&S.start.k==='stop'&&S.start.id===id)S.start={k:'auto'};store()},
  create(){S.made=picked().length>0;S.op=[];store();return S.made},
  setStart(st){const prev=ids(route());S.start=st;S.op=[];S.ord=prev;if(st.k!=='here')delete HERE[cid];store()},
  autoFirst(){const P=picked();return P.length?P[order(P,0)[0]]:null},
  opened(i){if(!S.op.includes(i)){S.op.push(i);const r=rt;store();rt=r}},isOpen:i=>S.op.includes(i),
  // "Where I am now": asks the browser once; cb('ok' | 'far', metres | 'refused' | 'noloc')
  locate(cb){const g=navigator.geolocation,no=c=>{delete HERE[cid];W.setStart({k:'here'});cb(c)};if(!g){no('noloc');return}
   g.getCurrentPosition(p=>{const me={lat:p.coords.latitude,lon:p.coords.longitude},P=picked(),d=P.length?Math.min(...P.map(h=>dist(me,h))):0;
    if(d>FARPT){W.setStart({k:'auto'});cb('far',d)}else{W.setStart({k:'here'});HERE[cid]=me;rt=null;store();cb('ok')}},
    e=>no(e&&e.code===1?'refused':'noloc'),{enableHighAccuracy:true,timeout:15000,maximumAge:60000})}};
 load();return W}
// shared pieces of both pages
function sum(W,L){const t=T[L],r=W.route(),n=r.stops.length;return(n===1?t.stop1:t.stops.replace('{n}',n))+(r.total>0?' · '+ab(r.total,L)+' · '+t.walk.replace('{t}',ft(r.total,L)):'')}
function chosen(W,L){const t=T[L],n=W.count();return n?`<b>${E(n===1?t.nchosen1:t.nchosen.replace('{n}',n))}</b>`:`<span>${E(t.empty)}</span>`}
function startName(W,L){const r=W.route(),t=T[L];return r.k==='pt'?t.spicked:r.k==='here'?t.shere:r.stops[0]?nm(r.stops[0],L):''}
function startLine(W,L){const t=T[L];return `<div class="wst"><span>${IC.flag} ${E(t.startl)} <b>${E(startName(W,L))}</b></span><button type="button" class="wlk wch">${E(t.change)}</button></div>`+(W.msg?`<p class="wmsg" role="status">${E(W.msg)}</p>`:'')}
// the Google Maps button, or one per part ("✓ Part 1" once opened)
function gm(W,L){const t=T[L],P=W.route().parts,g=WCCard.IC.gm;
 return P.map((p,i)=>{const one=P.length<2,d=!one&&W.isOpen(i),s=one?t.open:t.part.replace('{i}',i+1);
  return `<a class="wb wgm${d?' done':''}" data-p="${i}" href="${E(p.url)}" target="_blank" rel="noopener"${one?'':` aria-label="${E(s+': '+t.open)}"`}>${d?'<i>✓</i>':g}<span>${E(s)}</span></a>`}).join('')}
function gmBind(root,W){root.querySelectorAll('.wgm').forEach(a=>a.addEventListener('click',()=>{W.opened(+a.dataset.p);if(W.route().parts.length>1){a.classList.add('done');const s=a.querySelector('svg');if(s)s.outerHTML='<i>✓</i>'}}))}
function foot(W,L){const t=T[L],k=W.route().parts.length;return(k>1?`<p class="wapp">${E(t.partsn.replace('{k}',k))}</p>`:'')+`<p class="wapp">${E(t.app)}</p>`}
const extra=(x,L)=>x<25?T[L].extra0:T[L].extra.replace('{d}',ab(x,L));
const plus=(h,L)=>`<button type="button" class="wad" data-add="${E(h.id)}" aria-label="${E(T[L].add+': '+nm(h,L))}" title="${E(T[L].add)}"><i aria-hidden="true">+</i></button>`;
// the map's bar: "You also pass (3)", closed until tapped
function passBar(W,L,on){const a=W.passing();return a.length?`<details class="wpd"${on?' open':''}><summary>${E(T[L].pass)} (${a.length})</summary><ul>${a.map(p=>`<li><button type="button" class="wpn" data-id="${E(p.h.id)}"><b>${E(nm(p.h,L))}</b><small>${E(extra(p.x,L))}</small></button>${plus(p.h,L)}</li>`).join('')}</ul></details>`:''}
function partHead(W,L,p){const t=T[L],q=W.route().parts[p],s=t.parth.replace('{i}',p+1).replace('{a}',q.a+1).replace('{b}',q.b).replace('{d}',ab(q.m,L)).replace('{n}',q.a);return p?s:s.split(' · ').slice(0,3).join(' · ')}
function startHtml(W,L){const t=T[L],r=W.route(),k=r.k,af=W.autoFirst();
 const o=(key,on,b,s,x)=>`<button type="button" class="wopt" role="radio" aria-checked="${on}" data-k="${key}"${x||''}><i aria-hidden="true"></i><span><b>${E(b)}</b>${s?`<small>${E(s)}</small>`:''}</span></button>`;
 return `<div class="wopts" role="radiogroup" aria-label="${E(t.startq)}">`+o('auto',k==='auto',t.sauto,af?t.sautod.replace('{stop}',nm(af,L)):'')+o('here',k==='here',t.shere,t.shered)
  +o('pt',k==='pt',t.spick,k==='pt'?'✓ '+t.spicked:'')+(k==='pt'?`<div class="wend"><button type="button" class="wlk" data-k="rm">${E(t.rmpt)}</button></div>`:'')
  +(r.stops.length>1?`<div class="wsec">${E(t.sstop)}</div>`+r.stops.map(h=>o('stop',k==='stop'&&W.start.id===h.id,nm(h,L),'',` data-id="${E(h.id)}"`)).join(''):'')+'</div>'}
// o: {city, done() after a choice, pick() = go and pick a point on the map, redraw()}
function startBind(root,W,L,o){const t=T[L],g=root.querySelector('.wopts');
 g.onclick=e=>{const b=e.target.closest('[data-k]');if(!b||g.querySelector('[aria-busy]'))return;const k=b.dataset.k;W.msg='';
  if(k==='auto'||k==='stop'){W.setStart(k==='stop'?{k,id:b.dataset.id}:{k});o.done()}else if(k==='pt')o.pick();else if(k==='rm'){W.setStart({k:'auto'});o.redraw()}
  else{b.setAttribute('aria-busy','true');W.locate((res,d)=>{const f=W.route().stops[0];
   W.msg=res==='far'?t.faraway.replace('{d}',fd(d,L)).replace('{city}',o.city).replace('{stop}',f?nm(f,L):''):res==='ok'?'':t[res];o.done()})}};
 g.onkeydown=e=>{const d=e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0;if(!d)return;const a=[...g.querySelectorAll('.wopt')],i=a.indexOf(document.activeElement);if(i<0)return;e.preventDefault();a[(i+d+a.length)%a.length].focus()}}
// the views inside the start screen's sheet. A = wc_top.py's sheet: {D, H, tw, go, push, close, drag, pic, resync}
function panel(A){const D=A.D,L=D.lang,t=T[L],U=D.ui,V=A.tw,W=open(D.cid,A.H,D.mid,!D.nx);
 let X=[],fail=false,ex=null,snap=null,sc={},lastId=null,view='';
 const all=()=>A.H.concat(X),find=id=>all().find(h=>h.id===id),tx=h=>(h.texts&&(h.texts[L]||h.texts.en))||'',enc=encodeURIComponent,$=s=>V.querySelector(s);
 function others(){return ex||(ex=fetch(D.px,{credentials:'omit'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{Object.assign(D.cats,j.cats||{});X=(j.h||[]).sort((a,b)=>W.near(b)-W.near(a));W.add(X,true);fail=false}).catch(e=>{ex=null;fail=true;throw e}))}
 const cseq=()=>A.H.concat(X);
 // the other places come in after the view is drawn: only their part (.wlate) is replaced, so scroll and focus stay
 const late=()=>{const e=$('.wlate');if(e)e.outerHTML=view==='#walk'?rest():view==='#walk-my'?pass():''},need=()=>{if(D.nx&&!X.length&&!fail)others().then(late,late)};
 const rest=()=>!D.nx?'':X.length?`<li class="wsec wmr">${E(t.rest)}</li>${X.map(crow).join('')}`
  :fail?`<li class="wend wlate"><p class="wmsg" role="alert">${E(t.err)}</p><button type="button" class="wlk wmore">↻ ${E(t.rest)}</button></li>`:'<li class="wlate" aria-hidden="true"></li>';
 const pass=()=>{if(D.nx&&!X.length&&!fail)return'<li class="wlate" aria-hidden="true"></li>';const a=W.passing();return a.length?`<li class="wsec">${E(t.pass)}</li>`
  +a.map(p=>`<li class="wr"><button type="button" class="trow wpr" data-id="${E(p.h.id)}">${A.pic(p.h)}<span class="tw"><b>${E(nm(p.h,L))}</b><small>${E(extra(p.x,L))}</small></span></button>${plus(p.h,L)}</li>`).join(''):''};
 const cid=x=>{if(!/^#w[cm]-/.test(x))return null;try{return decodeURIComponent(x.slice(4))}catch(e){return x.slice(4)}};
 function mid(b,h,m){const on=W.has(h.id),i=m&&on&&W.made?W.route().stops.indexOf(h)+1:0;b.setAttribute('aria-pressed',on);b.classList.toggle('on',on);b.textContent=on?'✓ '+(i?t.stopi.replace('{i}',i):t.inw):'+ '+t.add}
 // what the sheet shows for fragment x: a promise (first the other places are needed), {card: …} or {view: 1} (drawn here)
 function at(x){W.load();const id=cid(x);
  if(D.nx&&!X.length&&!fail&&(W.missing()||(id&&!find(id))))return others().then(()=>0,()=>0);
  if(id){const h=find(id),m=x[2]==='m';
   if(h){let S;if(m){S=snap&&snap.includes(h)?snap:W.route().stops.slice();if(!S.includes(h))S.push(h);snap=S}else S=cseq()
    lastId=h.id;return{card:{S,i:S.indexOf(h),pre:m?'#wm-':'#wc-',back:m?'#walk-my':'#walk',lab:m?t.my:t.choose,mid:(b,h)=>mid(b,h,m),tap:h=>W.toggle(h.id,m)}}}
   x=m?'#walk-my':'#walk';history.replaceState(history.state,'',x)}
  if(x!=='#walk'&&!W.made){x='#walk';history.replaceState(history.state,'',x)}
  view=x;x==='#walk'?choose():x==='#walk-my'?my():startv();return{view:1}}
 const head=(title,back)=>`<div class="thd"><button type="button" class="tbk wbk" aria-label="${E(back)}" title="${E(back)}">‹</button><div><h2 id="twt" tabindex="-1">${E(title)}</h2><p>${E(D.city)}</p></div><button type="button" class="tx" aria-label="${E(U.close)}" title="${E(U.close)}">✕</button></div>`;
 function wire(back){$('.tx').onclick=A.close;$('.wbk').onclick=()=>A.go(back);A.drag($('.thd'));const r=$('.trows');r.scrollTop=sc[view]||0;delete sc[view]}
 const leave=()=>{sc[view]=$('.trows').scrollTop};
 function crow(h){const far=!W.near(h),n=E(nm(h,L)),id=E(h.id);
  return `<li class="wr${far?' far':''}"><button type="button" class="wck" aria-pressed="${W.has(h.id)}" data-id="${id}" aria-label="${n}"><i aria-hidden="true"></i></button><button type="button" class="trow wrow" data-id="${id}">${A.pic(h)}<span class="tw"><b>${n}</b><small>${E(far?t.fromc.replace('{d}',ab(W.fromMid(h)*WF,L))+' · '+t.far:tx(h))}</small></span><span class="ar" aria-hidden="true">›</span></button></li>`}
 function choose(){W.msg='';
  V.innerHTML=head(t.choose,U.label)+`<ul class="trows wrows">${W.def().length<2?`<li class="wnote">${E(t.spread)}</li>`:''}${A.H.map(crow).join('')}`
   +rest()
   +`</ul><div class="tft wft"><div class="wsum" aria-live="polite">${chosen(W,L)}</div><div class="wbt"><a class="wb2 wmap" href="${E(D.map)}#walk" aria-label="${E(t.onmap)}" title="${E(t.onmap)}">${IC.map}</a><button type="button" class="wb wgo"${W.count()?'':' disabled'}>${E(t.create)}</button></div></div>`;
  wire('#hl');
  $('.trows').onclick=e=>{const c=e.target.closest('.wck'),r=e.target.closest('.wrow');
   if(c){W.toggle(c.dataset.id);c.setAttribute('aria-pressed',W.has(c.dataset.id));$('.wsum').innerHTML=chosen(W,L);$('.wgo').disabled=!W.count()}
   else if(r){leave();A.push('#wc-'+enc(r.dataset.id))}
   else if(e.target.closest('.wmore')){fail=false;const n=A.H.length;others().then(()=>{late();const b=V.querySelectorAll('.wrow')[n];if(b)b.focus({preventScroll:true})},late)}};need();
  $('.wgo').onclick=()=>{if(W.create()){leave();A.push('#walk-my')}}}
 function my(){const r=W.route(),P=r.parts;let s='';
  r.stops.forEach((h,i)=>{const p=P.findIndex(q=>q.a===i);if(P.length>1&&p>=0)s+=`<li class="wpart">${E(partHead(W,L,p))}</li>`;
   s+=`<li><button type="button" class="trow wrow" data-id="${E(h.id)}"><span class="wnum">${i+1}</span>${A.pic(h)}<span class="tw"><b>${E(nm(h,L))}</b><small>${E(i||r.sp?(i?t.leg:t.fromst).replace('{d}',ab(r.legs[i],L)):t.start)+goal(h,L)}</small></span><span class="ar" aria-hidden="true">›</span></button></li>`});
  V.innerHTML=head(t.my,t.chg)+startLine(W,L)+`<ol class="trows wrows">${s}${pass()}<li class="wend"><button type="button" class="wlk wcs">${E(t.chg)}</button></li></ol>`
   +`<div class="tft wft"><div class="wsum" aria-live="polite"><b>${E(sum(W,L))}</b><span>${E(t.est)}</span></div><div class="wbt"><a class="wb2 wmap" href="${E(D.map)}#walk-my" aria-label="${E(t.onmap)}" title="${E(t.onmap)}">${IC.map}</a>${gm(W,L)}</div>${foot(W,L)}</div>`;
  wire('#walk');gmBind(V,W);$('.wcs').onclick=()=>A.go('#walk');$('.wch').onclick=()=>{leave();A.push('#walk-start')};
  $('.trows').onclick=e=>{const p=e.target.closest('.wad');
   if(p){W.toggle(p.dataset.add,true);leave();my();($('.wad')||$('#twt')).focus({preventScroll:true});return}
   const b=e.target.closest('.wrow,.wpr');if(b){leave();snap=r.stops.slice();A.push('#wm-'+enc(b.dataset.id))}};need()}
 function startv(){V.innerHTML=head(t.startq,t.my)+`<div class="trows wrows">${startHtml(W,L)}</div>`;wire('#walk-my');
  startBind(V,W,L,{city:D.city,redraw:startv,done:()=>{if(location.hash==='#walk-start')A.go('#walk-my');else A.resync()},
   pick:()=>A.go('#walk-my',()=>location.assign(D.map+'#walk-pick'))})}
 function focus(){const r=lastId&&[...V.querySelectorAll('.wrow,.wpr')].find(b=>b.dataset.id===lastId);lastId=null;(r||$('#twt')).focus({preventScroll:!!r})}
 return{at,focus}}
window.WCWalk={T,IC,at,dist,order,nnLen,pathLen,fd,ft,ab,nm,gurl,open,sum,chosen,startName,startLine,gm,gmBind,passBar,extra,foot,partHead,startHtml,startBind,panel,WF,FARPT};
})();
