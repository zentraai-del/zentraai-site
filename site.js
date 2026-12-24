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

/* the next page is fetched when the finger or mouse comes near its link: it opens at once */
{const got=new Set([location.pathname]),near=e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.origin!==location.origin||a.target||got.has(a.pathname)||navigator.connection&&navigator.connection.saveData)return;got.add(a.pathname);const l=document.createElement('link');l.rel='prefetch';l.href=a.pathname+a.search;document.head.append(l);};document.addEventListener('pointerover',near,{passive:true});document.addEventListener('touchstart',near,{passive:true});}
/* a lesson: the YouTube player is loaded only on a click */
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a.yt");if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();var f=document.createElement("iframe");f.className="ytf";f.title=a.querySelector("b").textContent;f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";f.src="https://www.youtube-nocookie.com/embed/"+a.dataset.v+"?autoplay=1&rel=0";a.replaceWith(f);f.focus();});

/* the first chart is drawn once; a slow computer gets the finished picture at once */
if($('hc')){const c=$('hc'),K=make(1);if(calm)paint(c,1,K,1);else{let a=0,l=0,bad=0;const f=x=>{if(!a)a=l=x;if(x-l>60)bad++;l=x;const q=bad>3?1:Math.min(1,(x-a)/2400);paint(c,1,K,Math.max(.01,1-Math.pow(1-q,1.5)));if(q<1)requestAnimationFrame(f);};requestAnimationFrame(f);}addEventListener('resize',()=>paint(c,1,K,1));}

/* slim slider on top: a new line every 4 seconds, not under the mouse, and never after it was stopped */
if($('ab')){const B=$('ab'),L=[...B.querySelectorAll('.al a')];let n=0,t=0,own=calm,over=false;L[0].classList.add('on');
 const plan=()=>{clearTimeout(t);if(!own&&!over&&!document.hidden)t=setTimeout(()=>go(1),4000);},go=k=>{L[n].classList.remove('on');n=(n+k+L.length)%L.length;L[n].classList.add('on');plan();},mark=()=>{$('as').setAttribute('aria-label',own?'Move the lines again':'Stop the moving lines');$('as').querySelector('path').setAttribute('d',own?'M8 5l11 7-11 7z':'M9 6v12M15 6v12');};
 $('ap').onclick=()=>go(-1);$('an').onclick=()=>go(1);$('as').onclick=()=>{own=!own;mark();plan();};B.onmouseenter=()=>{over=true;plan();};B.onmouseleave=()=>{over=false;plan();};B.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){over=true;plan();}});B.addEventListener('focusout',()=>{over=false;plan();});document.addEventListener('visibilitychange',plan);mark();plan();}

/* message under the Get Zentra button: at once, and gone for this visit after the cross */
if(!/\/(buy|order|terms|404)/.test(location.pathname)){let no=0;try{no=sessionStorage.getItem('zentra_nudge');}catch(e){}
 if(!no)setTimeout(()=>{const d=document.createElement('div'),a=document.createElement('a'),s=document.createElement('span'),x=document.createElement('button');d.className='nd';d.setAttribute('role','note');a.href='buy.html';a.textContent=LAUNCH?'Launch sale: 20% off every plan':'Trade with rules, not with moods';s.textContent=LAUNCH?'Get Zentra from $39, until 31 January':'Get Zentra, click here';a.append(s);x.type='button';x.textContent='\u00d7';x.setAttribute('aria-label','Close this message');const off=()=>{try{sessionStorage.setItem('zentra_nudge','1');}catch(e){}};const R=document.documentElement;x.onclick=()=>{off();d.remove();R.classList.remove('ndg');};a.onclick=off;d.append(a,x);document.querySelector('header').append(d);R.classList.add('ndg');const fs=document.querySelector('main section');if(fs&&'IntersectionObserver'in window)new IntersectionObserver(e=>d.classList.toggle('away',!e[0].isIntersecting)).observe(fs);},300);}

/* parts below come in softly when they are reached. Everything is readable without it; a slow computer skips it */
if(!calm&&(navigator.hardwareConcurrency||4)>2&&'IntersectionObserver'in window){const o=new IntersectionObserver(E=>E.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);if(e.boundingClientRect.top<innerHeight*.5)return;const i=[...e.target.parentNode.children].indexOf(e.target)%4;e.target.animate([{transform:'translateY(26px)'},{transform:'none'}],{duration:550,delay:i*70,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'});}));
 document.querySelectorAll('main section:not(.sl):not(.head) h2,.pb article,.az article,.ft>div,.gc a,.cm>div,.s4 li,.pl>div,.lim>div').forEach(e=>o.observe(e));
 const c=new IntersectionObserver(E=>E.forEach(e=>{if(!e.isIntersecting)return;c.unobserve(e.target);const m=+e.target.dataset.n;if(m<2)return;let a=0;const f=x=>{if(!a)a=x;const q=Math.min(1,(x-a)/900);e.target.textContent=Math.round(m*(1-Math.pow(1-q,3)));if(q<1)requestAnimationFrame(f);};requestAnimationFrame(f);}));document.querySelectorAll('[data-n]').forEach(e=>c.observe(e));}

/* the big panel and the step cards draw themselves once when they are reached; the lesson row moves with its arrows */
if(!calm&&'IntersectionObserver'in window){const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);e.target.classList.add('seen');}}),{threshold:.18});document.querySelectorAll('.pv,.hw article,.tv').forEach(e=>{e.classList.add('an');o.observe(e);});}
if($('vt')){const v=$('vt'),m=k=>v.scrollBy({left:k*336*(innerWidth>1000?2:1),behavior:calm?'auto':'smooth'}),f=()=>{$('vl').disabled=v.scrollLeft<8;$('vr').disabled=v.scrollLeft>v.scrollWidth-v.clientWidth-8;};$('vl').onclick=()=>m(-1);$('vr').onclick=()=>m(1);v.addEventListener('scroll',f,{passive:true});f();}

/* one offer before a visitor leaves: once in a visit, easy to close, never while he writes */
if(LAUNCH&&!/\/(buy|order|terms|404)/.test(location.pathname)&&window.HTMLDialogElement){const K='zentra_offer',T0=Date.now();let seen=0;try{seen=sessionStorage.getItem(K);}catch(e){}
 const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;};
 const show=()=>{const f=document.activeElement;if(seen||Date.now()-T0<6000||document.querySelector('dialog[open],iframe.ytf')||f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName))return;seen=1;try{sessionStorage.setItem(K,'1');}catch(e){}
  const d=mk('dialog','ox'),h=mk('h2','','Before you go: 20% off'),x=mk('button','oxx','\u00d7'),g=mk('div','oxg'),z=mk('button','oxn','Not now');h.id='oxh';d.setAttribute('aria-labelledby','oxh');x.type=z.type='button';x.setAttribute('aria-label','Close');
  [['1 month',49,39],['6 months',249,199],['1 year',439,349]].forEach((p,i)=>{const a=mk('a',i===1?'on':'');a.href='buy.html?plan='+i;const l=mk('span','oxl',p[0]),r=mk('span','oxr');r.append(mk('s','','$'+p[1]),mk('b','','$'+p[2]),mk('em','','20% off'));a.append(l,r);g.append(a);});
  const R=mk('div','oxv'),rb=mk('button','b g','Write a review');rb.type='button';rb.dataset.review='1';R.append(mk('span','','Want 1% more? Write a review, get a code at once.'),rb);
  d.append(x,h,mk('p','','Launch prices for every plan, with every feature. From 1 February 2027 the regular prices apply.'),g,R,mk('p','oxs','Nothing renews by itself.'),z);x.onclick=z.onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close();};d.onclose=()=>d.remove();document.body.append(d);d.showModal();};
 if(!seen){if(matchMedia('(hover:hover)').matches)document.addEventListener('mouseout',e=>{if(!e.relatedTarget&&e.clientY<=0)show();});
  else{let y=scrollY,t=Date.now(),deep=0;addEventListener('scroll',()=>{const n=Date.now();deep=Math.max(deep,scrollY);if(n-t>=150){if(deep>innerHeight*2&&(y-scrollY)/(n-t)>2.2)show();y=scrollY;t=n;}},{passive:true});}
  let away=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)away=Date.now();else if(away&&Date.now()-away>8000)setTimeout(show,500);});}}

/* the circle of icons and the market line move only while they are on the screen, and only by the graphics part of the browser */
if(!calm&&(navigator.hardwareConcurrency||4)>2&&'IntersectionObserver'in window){const o=new IntersectionObserver(E=>E.forEach(e=>e.target.classList.toggle('go',e.isIntersecting)));document.querySelectorAll('.orb,.mq').forEach(e=>o.observe(e));}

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
if(LAUNCH&&document.querySelector('.al .lo')){const d=Math.ceil((18014220e5-Date.now())/864e5),y=new Date().getMonth()===11?'Christmas':'New Year';document.querySelector('.al .lo').textContent=y+' sale: 20% off, '+(d>1?d+' days left':'last day');}

/* plans page: one product, the time is chosen */
if($('bxp')){const X=$('bxp'),q=s=>X.querySelector(s),L=[...X.querySelectorAll('.seg button')];L.forEach(b=>b.onclick=()=>{L.forEach(e=>e.setAttribute('aria-pressed',e===b));const f=+b.dataset.f0,p=LAUNCH?+b.dataset.p:f,m=+b.dataset.m,t=b.querySelector('b').textContent;q('.bxa b').textContent='$'+p;q('.bxa span').textContent='for '+t+(m>1?', $'+(p/m).toFixed(2)+' a month':'');if(LAUNCH){q('.bxs s').textContent='$'+f;q('.bxv').textContent='You save $'+(f-p);}const a=q('.bxr>.b');a.href='buy.html?plan='+b.dataset.i;a.textContent='Buy '+b.querySelector('span').textContent;if(!calm)q('.bxa b').animate([{transform:'scale(.86)'},{transform:'none'}],{duration:260,easing:'cubic-bezier(.2,1.4,.4,1)'});});}

/* the Get Zentra button on top draws the eye: light runs around it, small stars blink. Not on the buy and order page; the stop button of the top line stops it too */
{const g=document.querySelector('.gz');if(g&&!calm&&!/\/(buy|order)/.test(location.pathname)){g.classList.add('go');document.addEventListener('visibilitychange',()=>g.classList.toggle('go',!document.hidden));if($('as'))$('as').addEventListener('click',()=>g.classList.toggle('still',$('as').getAttribute('aria-label')[0]==='M'));}}
