const $=i=>document.getElementById(i),WA='https://wa.me/923189320247?text=';
if(self!==top)document.documentElement.hidden=true;   // nobody may put this website into his own page
if(location.pathname==='/index.html')history.replaceState(null,'','/'+location.search+location.hash);   // the clean address
document.documentElement.classList.add('js');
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
function pick(i,by){cur=i;C=make(i);$('sn').textContent=ST[i][0];$('sd').textContent=ST[i][1];[...$('pick').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));if(by){auto=false;}
 const s='Zentra, use '+ST[i][0];t0=performance.now();if(calm){$('ty').textContent=s;return draw(1);}cancelAnimationFrame(run);
 const f=t=>{if(!seen){t0+=t-(wait||t);wait=t;run=requestAnimationFrame(f);return;}wait=0;const a=t-t0;$('ty').textContent=s.slice(0,Math.floor(a/38));const p=Math.min(1,Math.max(0,(a-500)/3600)),e=p<1?1-Math.pow(1-p,1.5):1;draw(e);if(a<4200)run=requestAnimationFrame(f);else if(auto){if(a<8000)run=requestAnimationFrame(f);else pick((cur+1)%ST.length);}};run=requestAnimationFrame(f);}
if($('board')){ST.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s[0];b.onclick=()=>pick(i,1);$('pick').append(b);});
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe($('board'));addEventListener('resize',()=>{if(calm||!auto)draw(1);});pick(0);}

/* light follows the mouse over cards; a line shows how far the page is read */
{const p=document.createElement('i');p.className='rd';p.setAttribute('aria-hidden','true');document.querySelector('header').append(p);let w=0;const f=()=>{w=0;const h=document.documentElement;p.style.transform='scaleX('+Math.min(1,h.scrollTop/Math.max(1,h.scrollHeight-innerHeight))+')';document.querySelector('header').classList.toggle('low',h.scrollTop>30);};addEventListener('scroll',()=>{if(!w)w=requestAnimationFrame(f);},{passive:true});f();}
if(matchMedia('(hover:hover)').matches)document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.pl>div,.sg article,.lim>div,.talk,.sum,.box,.b');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px');},{passive:true});
/* prices count up once */
if(!calm)document.querySelectorAll('.pl b').forEach(b=>{const n=+b.textContent.slice(1);if(!n)return;new IntersectionObserver((L,o)=>{if(!L[0].isIntersecting)return;o.disconnect();const t0=performance.now(),f=t=>{const q=Math.min(1,(t-t0)/900);b.textContent='$'+Math.round(n*(1-(1-q)**3));if(q<1)requestAnimationFrame(f);};requestAnimationFrame(f);},{threshold:.6}).observe(b);});
/* things come in once, when they are reached */
document.querySelectorAll('.talk').forEach(t=>[...t.children].forEach((p,i)=>p.style.setProperty('--i',i)));
const io=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.lim>div,.pl>div,.st li,.sg article,.two>div:not(.talk),.end .w,.risk').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){const g=[...e.parentNode.children].indexOf(e);e.style.setProperty('--d',Math.min(g,5)*.08+'s');e.classList.add('rv');io.observe(e);}});
document.querySelectorAll('.talk').forEach(e=>io.observe(e));
/* a quick swipe never leaves an empty place: whatever is on the screen or above it is shown */
{let w=0;const f=()=>{w=0;const L=[...document.querySelectorAll('.rv:not(.in)')].filter(e=>e.getBoundingClientRect().top<innerHeight*1.12);L.forEach(e=>{e.classList.add('in');io.unobserve(e);});};addEventListener('scroll',()=>{if(!w)w=requestAnimationFrame(f);},{passive:true});addEventListener('resize',f);}
/* strategies page: each drawing runs once when it is seen, and again under the mouse */
if($('sg')){[...$('sg').children].forEach((a,i)=>{const c=a.firstElementChild;
 const K=make(i);let on=0;const go=()=>{if(on)return;if(calm)return paint(c,i,K,1);on=1;const t0=performance.now(),f=t=>{const q=Math.min(1,(t-t0)/2600);paint(c,i,K,Math.max(.01,1-Math.pow(1-q,1.6)));q<1?requestAnimationFrame(f):on=0;};requestAnimationFrame(f);};
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect();}},{threshold:.35}).observe(c);a.onmouseenter=go;addEventListener('resize',()=>{if(!on)paint(c,i,K,1);});});}

/* the names of the markets move only while they are on the screen */
document.querySelectorAll('.mq').forEach(m=>new IntersectionObserver(e=>m.classList.toggle('go',e[0].isIntersecting)).observe(m));
/* the next page is fetched when the finger or mouse comes near its link: it opens at once */
{const got=new Set([location.pathname]),near=e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.origin!==location.origin||a.target||got.has(a.pathname)||navigator.connection&&navigator.connection.saveData)return;got.add(a.pathname);const l=document.createElement('link');l.rel='prefetch';l.href=a.pathname+a.search;document.head.append(l);};document.addEventListener('pointerover',near,{passive:true});document.addEventListener('touchstart',near,{passive:true});}
