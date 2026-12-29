const $=i=>document.getElementById(i),WA='https://wa.me/923189320247?text=';
if(self!==top)document.documentElement.hidden=true;   // nobody may put this website into his own page
if(location.pathname==='/index.html')history.replaceState(null,'','/'+location.search+location.hash);   // the clean address
document.documentElement.classList.add('js');
/* launch prices end on 1 February 2027, 00:00 in Pakistan: then the regular prices are shown by themselves */
const LAUNCH=Date.now()<18014220e5;
if(!LAUNCH){document.querySelectorAll('.lo').forEach(e=>e.remove());document.querySelectorAll('[data-f]').forEach(e=>e.textContent=e.dataset.f);}
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=WA+encodeURIComponent(a.dataset.wa);a.target='_blank';a.rel='noopener';});
if($('f'))$('f').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);window.open(WA+encodeURIComponent('Hello Zentra, I am '+d.get('n')+'. '+d.get('q')),'_blank','noopener');};
$('mb').onclick=()=>{const o=$('menu').classList.toggle('open');$('mb').setAttribute('aria-expanded',o);};
/* each strategy: name, what it does, price path (x 0-1, y 0-1), marks. Marks: b box, h level, e averages, v volume, g grid, o oscillator, s signal */
const ST=[
['London Breakout','Marks the high and low of the quiet hours, then waits for price to leave that range.',[[0,.42],[.08,.5],[.16,.38],[.24,.49],[.32,.39],[.4,.48],[.48,.42],[.56,.6],[.63,.55],[.8,.78],[1,.88]],[['b',0,.5,.35,.53,'Quiet range'],['s',.55]]],
['Order Block','Finds the last candle before a strong move and waits for price to come back to it.',[[0,.5],[.12,.42],[.22,.34],[.36,.7],[.46,.76],[.6,.52],[.7,.38],[.82,.6],[1,.84]],[['b',.17,.74,.3,.41,'Order block'],['s',.71]]],
['Liquidity Sweep','Looks for a quick push past an old low that fails and turns back.',[[0,.66],[.14,.4],[.28,.58],[.42,.41],[.54,.56],[.66,.26],[.72,.46],[.86,.64],[1,.8]],[['h',.38,'Old low'],['s',.72]]],
['Magic Levels','Draws boxes where price turned before and trades when a box is touched again.',[[0,.5],[.12,.76],[.26,.5],[.38,.28],[.52,.54],[.64,.75],[.78,.5],[.9,.3],[1,.44]],[['b',0,1,.71,.8,'Upper box'],['b',0,1,.23,.32,'Lower box'],['s',.9]]],
['EMA Trend','Follows the direction of moving averages and joins when the averages agree.',[[0,.6],[.15,.44],[.3,.36],[.45,.44],[.58,.56],[.66,.52],[.82,.74],[1,.88]],[['e'],['s',.55]]],
['CRT','Reads one large candle as a range, then trades the false break out of it.',[[0,.44],[.1,.36],[.22,.68],[.34,.6],[.46,.7],[.58,.84],[.66,.64],[.82,.46],[1,.3]],[['b',.08,.72,.34,.72,'Candle range'],['s',.66]]],
['Scalper','Takes short moves with a close target and leaves again quickly.',[[0,.4],[.12,.52],[.2,.44],[.34,.6],[.44,.5],[.58,.67],[.68,.57],[.84,.74],[1,.68]],[['s',.21],['s',.45],['s',.69]]],
['Strong Scalping','Scalps only when several checks point the same way, so it waits more.',[[0,.52],[.2,.45],[.4,.53],[.55,.44],[.66,.52],[.8,.72],[1,.82]],[['e'],['s',.66]]],
['High Frequency','Works on very small and fast moves, with many short trades in a session.',[[0,.42],[.09,.53],[.17,.43],[.26,.57],[.35,.47],[.44,.6],[.53,.5],[.62,.63],[.71,.53],[.8,.67],[.9,.57],[1,.7]],[['s',.18],['s',.36],['s',.54],['s',.72],['s',.91]]],
['Multi Grid','Places orders at equal steps and works through them as price moves up and down.',[[0,.5],[.13,.68],[.28,.37],[.43,.64],[.58,.33],[.73,.62],[.87,.4],[1,.58]],[['g'],['s',.29],['s',.59]]],
['Heat Map','Shows the prices where the most volume traded and acts around those hot zones.',[[0,.66],[.14,.52],[.28,.44],[.42,.54],[.54,.46],[.66,.55],[.8,.74],[1,.82]],[['v'],['s',.68]]],
['RSI + MACD','Looks for price making a new low while momentum no longer does.',[[0,.8],[.16,.54],[.28,.64],[.46,.42],[.56,.54],[.68,.36],[.8,.58],[1,.76]],[['o'],['s',.72]]]];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,N=52;let cur=0,C=[],t0=0,seen=true,auto=true,wait=0,run=0;
function make(i){let r=i*7919+17;const rnd=()=>(r=(r*16807)%2147483647)/2147483647,P=ST[i][2],at=x=>{let k=1;while(k<P.length-1&&P[k][0]<x)k++;const a=P[k-1],b=P[k],u=Math.min(1,Math.max(0,(x-a[0])/(b[0]-a[0])));return a[1]+(b[1]-a[1])*(u*u*(3-2*u));};
 let o=at(0);return Array.from({length:N},(_,k)=>{const c=at((k+1)/N)+(rnd()-.5)*.028,q={o,c,h:Math.max(o,c)+rnd()*.022,l:Math.min(o,c)-rnd()*.022};o=c;return q;});}
function draw(p){paint($('cv'),cur,C,p);}
function paint(e,cur,C,p){const ctx=e.getContext('2d'),d=Math.min(2,devicePixelRatio||1),W=e.clientWidth,H=e.clientHeight;if(e.width!==Math.round(W*d)||e.height!==Math.round(H*d)){e.width=Math.round(W*d);e.height=Math.round(H*d);}
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,W,H);const M=ST[cur][3],osc=M.some(m=>m[0]==='o'),L=20,R=W-20,T=26,B=H-46-(osc?74:0),X=k=>L+(R-L)*k,Y=v=>B-(B-T)*(v-.18)/.76,n=p*N,cw=(R-L)/N,A=Math.min(1,p*5);
 ctx.font='600 13px "Segoe UI",system-ui,sans-serif';ctx.lineWidth=1;ctx.strokeStyle='#1b1833';for(let i=0;i<5;i++){const y=T+(B-T)*i/4;ctx.beginPath();ctx.moveTo(L,y);ctx.lineTo(R,y);ctx.stroke();}
 for(const m of M){ctx.globalAlpha=A;
  if(m[0]==='b'){const x=X(m[1]),w=(X(m[2])-x)*Math.min(1,p*1.6),y=Y(m[4]),h=Y(m[3])-y;ctx.fillStyle='rgba(167,139,250,.15)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='rgba(167,139,250,.6)';ctx.strokeRect(x,y,w,h);ctx.fillStyle='#c4b5fd';ctx.fillText(m[5],x+8,m[4]>.68?y-8:y+h+17);}
  if(m[0]==='h'){ctx.setLineDash([6,5]);ctx.strokeStyle='#fbbf24';ctx.beginPath();ctx.moveTo(L,Y(m[1]));ctx.lineTo(R,Y(m[1]));ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#fbbf24';ctx.fillText(m[2],L+4,Y(m[1])+18);}
  if(m[0]==='g')for(let i=0;i<7;i++){const v=.29+i*.07;ctx.setLineDash([3,5]);ctx.strokeStyle=v>.5?'rgba(251,113,133,.5)':'rgba(74,222,128,.5)';ctx.beginPath();ctx.moveTo(L,Y(v));ctx.lineTo(R,Y(v));ctx.stroke();ctx.setLineDash([]);}
  if(m[0]==='v')for(let i=0;i<22;i++){const v=.36+i*.024,a=Math.exp(-Math.pow((v-.5)/.07,2));ctx.fillStyle=a>.6?'rgba(251,191,36,.42)':'rgba(124,58,237,.34)';const w=(R-L)*(.05+.3*a)*A;ctx.fillRect(R-w,Y(v)-(B-T)*.026/.76,w,(B-T)*.026/.76);}}
 ctx.globalAlpha=1;
 for(let k=0;k<Math.min(N,Math.ceil(n));k++){const q=C[k],f=Math.min(1,n-k),x=X((k+.5)/N),c=q.o+(q.c-q.o)*f,g=c>=q.o;ctx.strokeStyle=ctx.fillStyle=g?'#22d3ee':'#a78bfa';ctx.beginPath();ctx.moveTo(x,Y(q.o+(q.h-q.o)*f));ctx.lineTo(x,Y(q.o+(q.l-q.o)*f));ctx.stroke();const y=Math.min(Y(q.o),Y(c)),bw=Math.max(2,cw*.62);ctx.fillRect(x-bw/2,y,bw,Math.max(1.5,Math.abs(Y(q.o)-Y(c))));}
 if(M.some(m=>m[0]==='e'))for(const[l,c]of[[5,'#fbbf24'],[13,'#f1f1fd']]){let v=C[0].o;ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();for(let k=0;k<Math.min(N,n);k++){v+=(C[k].c-v)*2/(l+1);k?ctx.lineTo(X((k+.5)/N),Y(v)):ctx.moveTo(X(.5/N),Y(v));}ctx.stroke();ctx.lineWidth=1;}
 if(osc){const oy=B+24,oh=62,z=[[0,.6],[.16,.14],[.28,.52],[.46,.2],[.56,.5],[.68,.36],[.8,.72],[1,.86]];ctx.strokeStyle='#25213f';ctx.strokeRect(L,oy,R-L,oh);ctx.strokeStyle='#fbbf24';ctx.lineWidth=2;ctx.beginPath();for(let k=0;k<=p*100;k++){const x=k/100;let j=1;while(j<z.length-1&&z[j][0]<x)j++;const a=z[j-1],b=z[j],u=(x-a[0])/(b[0]-a[0]),v=a[1]+(b[1]-a[1])*u*u*(3-2*u),y=oy+oh-v*oh;k?ctx.lineTo(X(x),y):ctx.moveTo(X(x),y);}ctx.stroke();ctx.lineWidth=1;ctx.fillStyle='#fbbf24';ctx.fillText('Momentum',L+8,oy+17);}
 for(const m of M)if(m[0]==='s'&&p>m[1]){const k=Math.min(N-1,Math.floor(m[1]*N)),u=Math.min(1,(p-m[1])*9),x=X((k+.5)/N),y=Y(C[k].c),many=M.filter(q=>q[0]==='s').length>1;ctx.fillStyle='rgba(74,222,128,'+(.28*(1-u)+.12)+')';ctx.beginPath();ctx.arc(x,y,9+16*(1-u),0,7);ctx.fill();ctx.fillStyle='#4ade80';ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill();if(!many){ctx.globalAlpha=u;const s='Zentra acts here',w=ctx.measureText(s).width+20,bx=Math.min(R-w,x+16),by=Math.min(B-14,y+46);ctx.fillStyle='#0b2417';ctx.strokeStyle='#4ade80';ctx.beginPath();ctx.rect(bx,by-14,w,28);ctx.fill();ctx.stroke();ctx.fillStyle='#bbf7d0';ctx.fillText(s,bx+10,by+5);ctx.globalAlpha=1;}}
}
/* a drawing is complete at once and then costs nothing; only a click plays it, for less than a second, and a slow computer skips that */
function play(d,end){let t0=0,last=0,bad=0;const f=t=>{if(!t0)t0=last=t;if(t-last>45)bad++;last=t;const q=bad>1?1:Math.min(1,(t-t0)/900);d(Math.max(.01,1-Math.pow(1-q,1.6)));if(q<1)run=requestAnimationFrame(f);else if(end)end();};return requestAnimationFrame(f);}
function pick(i,by){cur=i;C=make(i);$('sn').textContent=ST[i][0];$('sd').textContent=ST[i][1];$('ty').textContent='Zentra, use '+ST[i][0];[...$('pick').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));cancelAnimationFrame(run);if(by&&!calm)run=play(draw);else draw(1);}
if($('board')){ST.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s[0];b.onclick=()=>pick(i,1);$('pick').append(b);});
addEventListener('resize',()=>draw(1));pick(0);}

/* a line shows how far the page is read */
{const p=document.createElement('i');p.className='rd';p.setAttribute('aria-hidden','true');document.querySelector('header').append(p);let w=0;const f=()=>{w=0;const h=document.documentElement;p.style.transform='scaleX('+Math.min(1,h.scrollTop/Math.max(1,h.scrollHeight-innerHeight))+')';document.querySelector('header').classList.toggle('low',h.scrollTop>30);};addEventListener('scroll',()=>{if(!w)w=requestAnimationFrame(f);},{passive:true});f();}
/* strategies page: each drawing runs once when it is seen, and again under the mouse */
if($('sg')){[...$('sg').children].forEach((a,i)=>{const c=a.firstElementChild;
 const K=make(i);new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){paint(c,i,K,1);o.disconnect();}},{rootMargin:'600px'}).observe(c);if(!calm)a.onmouseenter=()=>play(p=>paint(c,i,K,p));addEventListener('resize',()=>paint(c,i,K,1));});}

/* brokers page: the whole list comes when the page is quiet, the search runs in the browser */
if($('brq')){const U=$('brl'),C=+U.dataset.c,Rw=+U.dataset.r,Q=$('brq'),N=$('brn'),first=U.innerHTML,note=N.textContent,M=$('brm');let L=null,k='',A=[],s=48;
 const n=t=>t.toLowerCase().normalize('NFD').replace(/[^\p{L}\p{N}]/gu,'');
 const load=()=>L?Promise.resolve():(load.p=load.p||fetch('brokers.json').then(r=>{if(!r.ok)throw 0;return r.json();}).then(j=>{L=j.map(x=>[...x.slice(0,4),n(x[1]+(x[4]||''))]);}).catch(e=>{load.p=0;throw e;}));
 const row=x=>{const l=document.createElement('li'),i=document.createElement('i'),s=document.createElement('span'),b=document.createElement('b'),m=document.createElement('small');i.className='bl';if(x[3]>=0){const g=x[3]%64;i.style.backgroundImage='url(brokers-'+(x[3]>>6)+'.webp)';i.style.backgroundPosition=g%8*100/7+'% '+(g>>3)*100/7+'%';}else{i.classList.add('no');i.textContent=x[1][0].toUpperCase();}b.textContent=x[1];m.textContent=x[0]==='x'?'No MetaTrader 5':(x[0]==='f'?'Funded firm':'Broker')+(x[2]?', '+x[2]+(x[2]>1?' servers':' server'):'');s.append(b,m);l.append(i,s);return l;};
 const say=()=>{M.hidden=A.length<=s;N.textContent=A.length?A.length.toLocaleString('en')+(A.length>1?' names found':' name found')+(A.length>s?', the first '+s.toLocaleString('en')+' are shown.':'.'):'Not in the list. You can still write the server name of your broker yourself in Zentra.';},bad=()=>{N.textContent='The list could not be loaded. Please check your internet and try again.';};
 const run=()=>load().then(()=>{const q=n(Q.value);A=L.filter(x=>(!k||x[0]===k)&&x[4].includes(q));s=48;if(!q&&!k){U.innerHTML=first;N.textContent=note;M.hidden=false;return;}A.sort((a,b)=>b[4].startsWith(q)-a[4].startsWith(q));U.replaceChildren(...A.slice(0,s).map(row));say();}).catch(bad);
 M.onclick=()=>load().then(()=>{if(!A.length)A=L;U.append(...A.slice(s,s+120).map(row));s=Math.min(s+120,A.length);say();}).catch(bad);
 Q.oninput=run;Q.onfocus=()=>load().catch(()=>{});document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{k=b.dataset.k;document.querySelectorAll('[data-k]').forEach(x=>x.setAttribute('aria-pressed',x===b));run();});}

/* the next page is fetched when the finger or mouse comes near its link: it opens at once */
{const got=new Set([location.pathname]),near=e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.origin!==location.origin||a.target||got.has(a.pathname)||navigator.connection&&navigator.connection.saveData)return;got.add(a.pathname);const l=document.createElement('link');l.rel='prefetch';l.href=a.pathname+a.search;document.head.append(l);};document.addEventListener('pointerover',near,{passive:true});document.addEventListener('touchstart',near,{passive:true});}
/* a lesson: the YouTube player is loaded only on a click */
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a.yt");if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();var f=document.createElement("iframe");f.className="ytf";f.title=a.querySelector("b").textContent;f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";f.src="https://www.youtube-nocookie.com/embed/"+a.dataset.v+"?autoplay=1&rel=0";a.replaceWith(f);f.focus();});

/* the opening chart draws one strategy after the other while it is on the screen; a slow computer keeps the first finished picture */
if($('hc')){const c=$('hc'),O=[1,0,2,5,10],NM=['London Breakout','Order Block','Liquidity Sweep','Magic Levels','EMA Trend','CRT','Scalper','Strong Scalping','High Frequency','Multi Grid','Heat Map','RSI + MACD'];let k=0,i=O[0],K=make(i),vis=true,slow=false,busy=false,tm=0;const stop=()=>$('as')&&$('as').getAttribute('aria-label')[0]==='M';
 const draw=()=>{if(calm)return paint(c,i,K,1);busy=true;let a=0,l=0,bad=0;const f=x=>{if(!a)a=l=x;if(x-l>60)bad++;l=x;if(bad>3)slow=true;const q=slow?1:Math.min(1,(x-a)/2200);paint(c,i,K,Math.max(.01,1-Math.pow(1-q,1.5)));if(q<1)requestAnimationFrame(f);else{busy=false;plan();}};requestAnimationFrame(f);},
 plan=()=>{clearTimeout(tm);if(!calm&&!slow&&!busy&&vis&&!document.hidden)tm=setTimeout(()=>{if(stop())return plan();k=(k+1)%O.length;i=O[k];K=make(i);$('ht').textContent='Strategy: '+NM[i];c.setAttribute('aria-label','Drawing of the '+NM[i]+' strategy on a price chart');draw();},2600);};
 draw();addEventListener('resize',()=>{if(!busy)paint(c,i,K,1);});document.addEventListener('visibilitychange',plan);if('IntersectionObserver'in window)new IntersectionObserver(e=>{vis=e[0].isIntersecting;plan();}).observe(c);
 /* the opening picture leans a little towards the mouse */
 const o=document.querySelector('.orb'),w=o&&o.querySelector('.win');if(w&&!calm&&matchMedia('(hover:hover) and (min-width:901px)').matches){let r=0;o.addEventListener('mousemove',e=>{if(r)return;r=requestAnimationFrame(()=>{r=0;const b=o.getBoundingClientRect();w.style.transform='perspective(1100px) rotateY('+((e.clientX-b.left)/b.width-.5)*9+'deg) rotateX('+(.5-(e.clientY-b.top)/b.height)*7+'deg)';});},{passive:true});o.addEventListener('mouseleave',()=>w.style.transform='');}}

/* slim slider on top: a new line every 4 seconds, the free day first, and it waits under the mouse */
if($('ab')){const B=$('ab'),L=[...B.querySelectorAll('.al a')];let n=0,t=0,own=calm,over=false;L[0].classList.add('on');
 const plan=()=>{clearTimeout(t);if(!own&&!over&&!document.hidden)t=setTimeout(()=>go(1),n?4000:4500);},go=k=>{L[n].classList.remove('on');n=(n+k+L.length)%L.length;L[n].classList.add('on');plan();};
 $('ap').onclick=()=>go(-1);$('an').onclick=()=>go(1);B.onmouseenter=()=>{over=true;plan();};B.onmouseleave=()=>{over=false;plan();};B.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){over=true;plan();}});B.addEventListener('focusout',()=>{over=false;plan();});document.addEventListener('visibilitychange',plan);plan();}

/* a fast scroll shows the parts at once, without their entrance */
let rush=false;{let y=scrollY,t=performance.now();addEventListener('scroll',()=>{const n=performance.now();if(n-t<40)return;rush=Math.abs(scrollY-y)/(n-t)>1.2&&n-t<400;y=scrollY;t=n;},{passive:true});}
/* parts below come in softly when they are reached. Everything is readable without it; a slow computer skips it */
if(!calm&&(navigator.hardwareConcurrency||4)>2&&'IntersectionObserver'in window){const o=new IntersectionObserver(E=>E.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);if(rush||e.boundingClientRect.top<innerHeight*.5)return;const i=[...e.target.parentNode.children].indexOf(e.target)%4;e.target.animate([{transform:'translateY(18px)',opacity:0},{transform:'none',opacity:1}],{duration:420,delay:i*50,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'});}));
 document.querySelectorAll('main section:not(.sl):not(.head) h2,.gls>article').forEach(e=>o.observe(e));
 const c=new IntersectionObserver(E=>E.forEach(e=>{if(!e.isIntersecting)return;c.unobserve(e.target);const m=+e.target.dataset.n;if(m<2)return;let a=0;const f=x=>{if(!a)a=x;const q=Math.min(1,(x-a)/900);e.target.textContent=Math.round(m*(1-Math.pow(1-q,3)));if(q<1)requestAnimationFrame(f);};requestAnimationFrame(f);}));document.querySelectorAll('[data-n]').forEach(e=>c.observe(e));}

/* the big panel and the step cards draw themselves once when they are reached; the lesson row moves with its arrows */
if(!calm&&'IntersectionObserver'in window){const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);if(rush)e.target.classList.add('qk');e.target.classList.add('seen');}}),{threshold:.18});document.querySelectorAll('.pv,.hw article,.tv').forEach(e=>{e.classList.add('an');o.observe(e);});}
if($('vt')){const v=$('vt'),m=k=>v.scrollBy({left:k*336*(innerWidth>1000?2:1),behavior:calm?'auto':'smooth'}),f=()=>{$('vl').disabled=v.scrollLeft<8;$('vr').disabled=v.scrollLeft>v.scrollWidth-v.clientWidth-8;};$('vl').onclick=()=>m(-1);$('vr').onclick=()=>m(1);v.addEventListener('scroll',f,{passive:true});f();}

/* a new visitor, once in a visit: first a short line at the Get Zentra button, then the sale. On a phone the sale is a small card at the bottom, so the page stays readable. When he is about to leave: the three plans once more, in the middle of the screen */
if(!/\/(buy|order|open|admin|terms|privacy|404)/.test(location.pathname)){const K='zentra_offer2',L='zentra_bye',T0=Date.now(),mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;},got=k=>{try{return sessionStorage.getItem(k);}catch(e){return 1;}},put=k=>{try{sessionStorage.setItem(k,'1');}catch(e){}};
 const side=()=>{const g=document.querySelector('.dbd');if(g)g.classList.add('hi');if(document.querySelector('.sz'))return;const a=mk('a','sz'),t=mk('span','szt');a.href='buy.html';t.append(mk('b','','Get Zentra'),mk('small','',LAUNCH?'20% off, from $39':'From $49 a month'));if(LAUNCH){const p=mk('span','szp','20%');p.setAttribute('aria-hidden','true');a.append(p);}a.append(t);document.body.append(a);};
 const busy=()=>{const f=document.activeElement;return document.hidden||document.querySelector('dialog[open],iframe.ytf,div.cd:not([hidden])')||f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName);};
 const win=out=>{const small=!out&&innerWidth<700,d=mk('dialog','of'+(small?' sm':'')+(out?' out':'')),x=mk('button','oxx','\u00d7'),B=mk('div','ofb'),R=mk('div','ofr'),h=mk('h2','',out?'Before you go: your 20% is still here':'Welcome. Take 20% off Zentra'),T=mk('div','oft'),g=mk('div','ofg'),go=mk('a','b','Get Zentra from $39'),fr=mk('a','ofx','Or try it free for 24 hours'),z=mk('button','oxn',out?'No, thank you':'Not now');
  h.id='ofh';d.setAttribute('aria-labelledby','ofh');x.type=z.type='button';x.setAttribute('aria-label','Close');go.href='buy.html';fr.href='buy.html?plan=free';B.setAttribute('aria-hidden','true');B.innerHTML='<i class="o1"></i><i class="o2"></i><b>20%<span>off</span></b>';
  const C=['days','hours','min','sec'].map(n=>{const c=mk('span'),b=mk('b');c.append(b,mk('small','',n));T.append(c);return b;}),tick=()=>{let s=Math.max(0,Math.floor((18014220e5-Date.now())/1000));[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach((v,i)=>{C[i].textContent=i?String(v).padStart(2,'0'):v;});};tick();const iv=setInterval(tick,1000);
  T.setAttribute('role','img');T.setAttribute('aria-label','Until 31 January 2027');
  [['1 month',49,39],['6 months',249,199],['1 year',439,349]].forEach((p,i)=>{const a=mk('a',i===1?'on':'');a.href='buy.html?plan='+i;a.append(mk('span','',p[0]),mk('s','','$'+p[1]),mk('b','','$'+p[2]));if(out)a.append(mk('em','','20% off'));g.append(a);});
  R.append(h,mk('p','ofp',out?'Every plan has every feature. Pick the time that suits you.':'Launch prices end on 31 January 2027. From 1 February the regular prices apply.'),T,g,go,fr,z);d.append(x,B,R);
  const end=()=>{clearInterval(iv);d.remove();side();},off=()=>{if(calm)return end();d.animate([{opacity:1,transform:'none'},{opacity:0,transform:small?'translateY(60px)':'scale(.94)'}],{duration:180,easing:'ease-in'}).onfinish=end;};x.onclick=z.onclick=off;d.onclick=e=>{if(e.target===d)off();};d.oncancel=e=>{e.preventDefault();off();};document.body.append(d);
  if(small)d.setAttribute('open','');else{d.tabIndex=-1;d.showModal();d.focus();}};
 const sale=()=>{if(got(K))return side();if(busy())return setTimeout(sale,4000);put(K);win(false);};
 const first=()=>{const n=mk('div','nd'),a=mk('a','','24 hours free'),x=mk('button','','\u00d7');n.setAttribute('role','note');a.href='buy.html?plan=free';a.append(mk('span','','Try all of it, no payment'));x.type='button';x.setAttribute('aria-label','Close this message');n.append(a,x);document.querySelector('header').append(n);let t=0;const next=w=>{clearTimeout(t);n.remove();setTimeout(sale,w);};x.onclick=()=>next(150);a.onclick=()=>put(K);t=setTimeout(()=>next(0),5000);};
 if(LAUNCH&&window.HTMLDialogElement){if(got(K))setTimeout(side,900);else setTimeout(first,700);
  const bye=()=>{if(got(L)||!got(K)||Date.now()-T0<8000||busy())return;put(L);win(true);};
  if(matchMedia('(hover:hover)').matches)document.addEventListener('mouseout',e=>{if(!e.relatedTarget&&e.clientY<=0)bye();});
  let y=scrollY,t=Date.now(),deep=0;if(!matchMedia('(hover:hover)').matches)addEventListener('scroll',()=>{const n=Date.now();deep=Math.max(deep,scrollY);if(n-t>=150){if(deep>innerHeight*1.5&&(y-scrollY)/(n-t)>1.8)bye();y=scrollY;t=n;}},{passive:true});
  let w=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)w=Date.now();else if(w&&Date.now()-w>5000)setTimeout(bye,400);});}
 else setTimeout(side,900);}

/* the tour through the program: each screen plays once, then the next one comes, until the visitor chooses one himself */
if($('sfg')){const G=$('sfg'),B=[...G.querySelectorAll('[role=tab]')],P=[...G.querySelectorAll('.ztp')],M=G.querySelector('.zp'),U=G.querySelector('.zm u'),T=[6500,8500,8500,7000,5000];let n=0,own=calm,vis=false,t=0,A=null;
 /* the mouse arrow walks to what it presses, in parts of the picture */
 const to=(x,y)=>{const b=P[0].parentNode.getBoundingClientRect();return'translate('+Math.round(x*b.width)+'px,'+Math.round(y*b.height)+'px)';},walk=L=>{if(A)A.cancel();A=null;if(calm||innerWidth<700||!L)return;A=M.animate(L.map(([o,x,y,s])=>({offset:o,opacity:s===0?0:1,transform:to(x,y)+(s&&s!==1?' scale('+s+')':''),easing:'cubic-bezier(.4,0,.2,1)'})),{duration:T[n]-900,fill:'both'});},
 W=[null,null,[[0,.8,.9,0],[.07,.52,.36],[.1,.52,.36,.8],[.13,.52,.36],[.3,.7,.95,0],[1,.7,.95,0]],[[0,.3,.95,0],[.1,.45,.3],[.24,.62,.3],[.32,.9,.46],[.34,.9,.46,.8],[.36,.9,.46],[.46,.9,.6],[.48,.9,.6,.8],[.5,.9,.6],[.6,.9,.74],[.62,.9,.74,.8],[.64,.9,.74],[.8,.96,.98,0],[1,.96,.98,0]],null],
 plan=()=>{clearTimeout(t);if(!own&&vis&&!document.hidden)t=setTimeout(()=>go(n+1),T[n]);},go=k=>{n=(k+B.length)%B.length;B.forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1;});P.forEach((p,i)=>p.classList.toggle('on',i===n));U.style.transform='translateY('+n*52+'px)';walk(W[n]);plan();};
 B.forEach((b,i)=>{b.onclick=()=>{own=true;go(i);};b.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();own=true;go(n+d);B[n].focus();}};});
 if('IntersectionObserver'in window)new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v===vis)return;vis=v;if(v){G.classList.add('go');G.querySelector('img').loading='eager';go(n);}else plan();},{threshold:.3}).observe(G.querySelector('.sfs'));document.addEventListener('visibilitychange',plan);}

/* the circle of icons and the market line move only while they are on the screen, and only by the graphics part of the browser */
if(!calm&&(navigator.hardwareConcurrency||4)>2&&'IntersectionObserver'in window){const o=new IntersectionObserver(E=>E.forEach(e=>e.target.classList.toggle('go',e.isIntersecting)));document.querySelectorAll('.orb,.mq,.wy,.gls').forEach(e=>o.observe(e));}

/* the wheel: turns by itself while it is on the screen, stops for good as soon as the visitor takes over */
if($('whl')){const W=$('whl'),Q=s=>[...W.querySelectorAll(s)],T=Q('.wsl'),P=Q('.wpc'),N=Q('.wnd');let n=0,turn=0,own=calm,over=false,vis=false,A=null;
 const run=()=>{if(!A)return;own||over||!vis?A.pause():A.play();},bar=()=>{if(A)A.cancel();A=null;if(own)return;A=$('wbi').animate([{transform:'scaleX(0)'},{transform:'none'}],{duration:6500,fill:'both'});A.onfinish=()=>go(n+1);run();},
 go=k=>{k=(k+6)%6;let d=(k-n+6)%6;if(d>3)d-=6;turn+=d;n=k;W.style.setProperty('--t',turn);[T,P,N].forEach(L=>L.forEach((e,i)=>e.classList.toggle('on',i===k)));N.forEach((e,i)=>i===k?e.setAttribute('aria-current','step'):e.removeAttribute('aria-current'));bar();},
 mark=()=>{$('wa').setAttribute('aria-label',own?'Play the slides':'Stop the slides');$('wa').querySelector('path').setAttribute('d',own?'M8 5l11 7-11 7z':'M9 6v12M15 6v12');$('wss').setAttribute('aria-live',own?'polite':'off');},me=k=>{own=true;mark();go(k);};
 N.forEach((e,i)=>e.onclick=()=>me(i));$('wp').onclick=()=>me(n-1);$('wn').onclick=()=>me(n+1);$('wa').onclick=()=>{own=!own;mark();bar();};
 W.onmouseenter=()=>{over=matchMedia('(hover:hover)').matches;run();};W.onmouseleave=()=>{over=false;run();};
 let x=0,y=0;W.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY;},{passive:true});W.addEventListener('touchend',e=>{const c=e.changedTouches[0],a=c.clientX-x;if(Math.abs(a)>50&&Math.abs(a)>2*Math.abs(c.clientY-y))me(n+(a<0?1:-1));},{passive:true});
 if('IntersectionObserver'in window)new IntersectionObserver(e=>{vis=e[0].isIntersecting;W.classList.toggle('go',vis&&!calm);run();},{threshold:.25}).observe(W);
 mark();go(0);}

/* the next page is fetched as soon as the mouse or finger is on its link, so it opens at once */
{const had=new Set([location.pathname]),pre=e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.origin!==location.origin||had.has(a.pathname)||navigator.connection&&navigator.connection.saveData)return;had.add(a.pathname);const l=document.createElement('link');l.rel='prefetch';l.href=a.pathname+a.search;document.head.append(l);};document.addEventListener('mouseover',pre,{passive:true});document.addEventListener('touchstart',pre,{passive:true});}

/* the sale line says how many days are left until the real end of the launch prices */
if(LAUNCH&&document.querySelector('.al .lo span')){const d=Math.ceil((18014220e5-Date.now())/864e5);document.querySelector('.al .lo span').textContent=(new Date().getMonth()===11?'Christmas':'New Year')+' sale, '+(d>1?d+' days left':'last day');}

/* plans page: one product, the time is chosen */
if($('bxp')){const X=$('bxp'),q=s=>X.querySelector(s),L=[...X.querySelectorAll('.seg button')];L.forEach(b=>b.onclick=()=>{L.forEach(e=>e.setAttribute('aria-pressed',e===b));const f=+b.dataset.f0,p=LAUNCH?+b.dataset.p:f,m=+b.dataset.m,t=b.querySelector('b').textContent;q('.bxa b').textContent='$'+p;q('.bxa span').textContent='for '+t+(m>1?', $'+(p/m).toFixed(2)+' a month':'');if(LAUNCH){q('.bxs s').textContent='$'+f;q('.bxv').textContent='You save $'+(f-p);}const a=q('.bxr>.b');a.href='buy.html?plan='+b.dataset.i;a.textContent='Buy '+b.querySelector('span').textContent;if(!calm)q('.bxa b').animate([{transform:'scale(.86)'},{transform:'none'}],{duration:260,easing:'cubic-bezier(.2,1.4,.4,1)'});});}

/* the Get Zentra button on top draws the eye: light runs around it. Not on the buy and order page; the stop button of the top line stops it too */
{const g=document.querySelector('.gz');if(g&&!calm&&!/\/(buy|order)/.test(location.pathname)){g.classList.add('go');document.addEventListener('visibilitychange',()=>g.classList.toggle('go',!document.hidden));if($('as'))$('as').addEventListener('click',()=>g.classList.toggle('still',$('as').getAttribute('aria-label')[0]==='M'));}}

/* smooth scrolling on every computer: the endless small movements wait while the page is scrolled. Without a graphics card (class lite) there are fewer of them, no large shadows and no large colour gradients: they cost most there */
if(!calm){const H=document.documentElement;let w=0,on=false,lite=false,F=[];const hold=v=>{const O=document.querySelector('.orb');if(O)O.classList.toggle('hd',v);F.forEach(e=>e.style.animationPlayState=v?'paused':'');};F=[...document.querySelectorAll('.mq div')];
 addEventListener('scroll',()=>{if(!on){on=true;hold(true);}clearTimeout(w);w=setTimeout(()=>{on=false;hold(false);},180);},{passive:true});
 let g=null;try{g=document.createElement('canvas').getContext('webgl',{failIfMajorPerformanceCaveat:true});}catch(e){}if(g){const x=g.getExtension('WEBGL_lose_context');if(x)x.loseContext();}
 else{lite=true;H.classList.add('lite');F=[...document.querySelectorAll('.mq div,.hnd')];const Z=document.querySelector('.gz');let k=0;setInterval(()=>{if(document.hidden||on)return;k++;[Z,document.querySelector('.sz')].forEach(e=>e&&e.classList.toggle('tw',k%2));},1500);}}

/* pictures of parts far below are fetched and unpacked in a quiet moment, so the first visit does not stop there */
if(document.querySelector('.bkh'))addEventListener('load',()=>setTimeout(()=>(window.requestIdleCallback||setTimeout)(()=>{const i=new Image;i.src='brokers24.webp';if(i.decode)i.decode().catch(()=>{});}),900));

/* parts far below are prepared one by one while the computer has nothing else to do: nothing has to be built during scrolling */
if('requestIdleCallback'in window){const Q=[...document.querySelectorAll('main>section')].slice(1),go=()=>requestIdleCallback(d=>{while(Q.length&&d.timeRemaining()>18)Q.shift().style.contentVisibility='visible';if(Q.length)setTimeout(go,60);},{timeout:3000});addEventListener('load',()=>setTimeout(go,500));}
