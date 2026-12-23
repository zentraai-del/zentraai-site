/* visits are counted with Google Analytics and the Meta Pixel. Never on the order page, never names, emails, numbers or payment details.
   They load only after the page itself is ready, so they cannot slow it down. */
(()=>{const GA='G-DJWW08CSBV',PX='1164366839723318',D=document,L=location,KEY='zentra_stats';let st='';try{st=localStorage.getItem(KEY)||'';}catch(e){}
const save=v=>{try{localStorage.setItem(KEY,v);}catch(e){}};
const tz=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'';}catch(e){return'';}})(),ask=/^(Europe\/|Atlantic\/(Azores|Canary|Faroe|Faeroe|Madeira|Reykjavik)|Asia\/Nicosia|Asia\/Famagusta)/.test(tz)||!tz;
const buy=L.pathname.includes('buy');let on=0;const wait=[];
/* only the part of the address that says where a visitor came from */
const adr=()=>{const q=new URLSearchParams(L.search),k=new URLSearchParams();q.forEach((v,n)=>{if(/^(utm_\w+|gclid|gbraid|wbraid|fbclid)$/.test(n))k.set(n,v.slice(0,300));});const s=k.toString();return L.origin+L.pathname+(s?'?'+s:'');};
const ck=n=>(D.cookie.match('(?:^|; )'+n+'=([^;]*)')||[])[1]||'';
const add=u=>{const s=D.createElement('script');s.async=true;s.src=u;D.head.append(s);};
/* the page with the details form gets no script of Meta, only a small picture request */
const px=(e,p,id)=>{if(!PX)return;if(!buy){fbq('track',e,p||{},{eventID:id});return;}const q=new URLSearchParams({id:PX,ev:e,dl:adr(),rl:'',if:'false',ts:Date.now(),eid:id});for(const k in p||{})q.set('cd['+k+']',p[k]);for(const k of['fbp','fbc']){const v=ck('_'+k);if(v)q.set(k,v);}new Image().src='https://www.facebook.com/tr/?'+q;};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,9);
const EV={pay:['InitiateCheckout','begin_checkout'],order:['Lead','generate_lead'],talk:['Contact','contact']};
const send=(n,v)=>{const m=EV[n],p=v?{value:v,currency:'USD'}:{};gtag('event',m[1],{...p,transport_type:'beacon'});px(m[0],p,uid());};
window.zstat=(n,v)=>{if(on)send(n,v);else if(wait.length<5)wait.push([n,v]);};
function go(){if(on)return;on=1;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('set',{page_location:adr(),page_referrer:D.referrer.split(/[?#]/)[0]});gtag('config',GA,{page_location:adr(),allow_google_signals:false,allow_ad_personalization_signals:false});add('https://www.googletagmanager.com/gtag/js?id='+GA);
 if(PX){if(!buy){const n=window.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments);};window._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];n.disablePushState=true;fbq('set','autoConfig',false,PX);fbq('init',PX);add('https://connect.facebook.net/en_US/fbevents.js');}px('PageView',null,uid());}
 wait.splice(0).forEach(x=>send(...x));}
const calmly=f=>{const r=()=>window.requestIdleCallback?requestIdleCallback(f,{timeout:2500}):setTimeout(f,900);D.readyState==='complete'?r():addEventListener('load',r,{once:true});};
D.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href*="wa.me/"],a[href^="mailto:"]');if(a)zstat('talk');});
const no=st==='no'||navigator.globalPrivacyControl===true;
if(!no&&(st==='yes'||!ask))calmly(go);
else if(!no){const b=D.createElement('div');b.className='ck';b.setAttribute('role','region');b.setAttribute('aria-label','Visit statistics');b.innerHTML='<p>May we count this visit with Google Analytics and the Meta Pixel? <a href="terms.html#privacy">Privacy</a></p><button class="b g" data-v="no">No</button><button class="b" data-v="yes">Yes</button>';b.onclick=e=>{const v=e.target.dataset.v;if(!v)return;save(v);b.remove();if(v==='yes')go();};calmly(()=>D.body.append(b));}
const o=D.getElementById('stoff');if(o){const t=()=>{let s='';try{s=localStorage.getItem(KEY)||'';}catch(e){}const off=s==='no'||navigator.globalPrivacyControl===true||(ask&&s!=='yes');o.textContent=off?'Statistics are off in this browser. Turn them on':'Turn statistics off in this browser';o.onclick=()=>{save(off?'yes':'no');['_fbp','_fbc','_ga','_ga_'+GA.slice(2)].forEach(n=>['','; domain=.zentraai.site'].forEach(d=>D.cookie=n+'=; Max-Age=0; path=/'+d));L.reload();};};t();}
})();