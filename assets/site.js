{
const S=window.SITE,$=i=>document.getElementById(i),esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fill=(i,f)=>{if($(i))$(i).innerHTML=f()};
const rs=n=>'₹'+Math.round(n).toLocaleString('en-IN');
// Calculators. fields: id, label, min, max, step, starting value
const M={
 sip:{name:'SIP',cap:y=>`Value after ${y} years`,keys:['You invest','Estimated growth'],fine:'Assumes the same return every year and a payment at the start of each month. Real returns go up and down and can be negative.',
  f:[['amt','Monthly investment (₹)',500,100000,500,5000],['rate','Yearly return you assume (%)',1,20,.5,10],['yrs','Years',1,30,1,15]],
  run(a,r,y){const i=r/1200,g=[];for(let k=1;k<=y;k++){const n=k*12,v=a*((1+i)**n-1)/i*(1+i);g.push([a*n,v-a*n])}const e=g.at(-1);return{big:e[0]+e[1],tot:e,g}}},
 fd:{name:'Fixed deposit',cap:y=>`Value after ${y} years`,keys:['You deposit','Interest'],fine:'Assumes interest is compounded every quarter and left in the deposit. Tax is not included.',
  f:[['amt','Deposit (₹)',5000,2000000,5000,100000],['rate','Yearly interest (%)',1,12,.1,7],['yrs','Years',1,10,1,5]],
  run(a,r,y){const g=[];for(let k=1;k<=y;k++)g.push([a,a*(1+r/400)**(4*k)-a]);const e=g.at(-1);return{big:e[0]+e[1],tot:e,g}}},
 emi:{name:'Loan EMI',cap:()=>'You pay each month',keys:['Principal','Interest'],fine:'Stacks show what you pay each year. Assumes a fixed rate, with no fees or early repayment.',
  f:[['amt','Loan amount (₹)',50000,10000000,50000,1000000],['rate','Yearly interest (%)',1,24,.1,9],['yrs','Years',1,30,1,10]],
  run(a,r,y){const i=r/1200,n=y*12,e=a*i/(1-(1+i)**-n),g=[];let b=a;for(let k=0;k<y;k++){let p=0,t=0;for(let m=0;m<12;m++){const x=b*i;t+=x;p+=e-x;b-=e-x}g.push([p,t])}return{big:e,tot:[a,e*n-a],g}}}
};
let mode='sip',cat='All',res;
const vals={};for(const k in M)vals[k]=M[k].f.map(x=>x[5]);
const draw=()=>{const v=$('chart'),W=v.clientWidth;if(!W)return;const H=v.clientHeight,b=H-26,n=res.g.length,cw=W/n,w=Math.min(64,cw*.8),mx=Math.max(...res.g.map(x=>x[0]+x[1])),u=9;let h='';
 v.setAttribute('viewBox',`0 0 ${W} ${H}`);
 res.g.forEach((x,i)=>{const X=cw*i+(cw-w)/2,all=Math.max(1,Math.round((x[0]+x[1])/mx*(b-4)/u)),a=Math.round(all*x[0]/(x[0]+x[1]));
  for(let k=0;k<all;k++)h+=`<rect x="${X+(k*7%3-1)*Math.min(1.5,w*.04)}" y="${b-(k+1)*u}" width="${w}" height="${u-2}" rx="3" fill="${k<a?'#fff':'#5cc8ff'}"/>`;
  const gap=Math.ceil(34/cw);if(i%gap==0||n==1)h+=`<text x="${cw*(i+.5)}" y="${H-4}" text-anchor="middle" font-size="13" fill="#dcd8ff">${i?i+1:n<8?'Year 1':1}</text>`});
 v.innerHTML=h};
const calc=()=>{const m=M[mode],a=vals[mode];res=m.run(...a);$('cap').textContent=m.cap(a[2]).replace(/\b1 years/,'1 year');$('big').textContent=rs(res.big);$('key').innerHTML=m.keys.map((k,i)=>`<span>${k} <b>${rs(res.tot[i])}</b></span>`).join('');$('fine').textContent=m.fine;draw()};
const show=()=>{$('modes').innerHTML=Object.keys(M).map(k=>`<button data-m="${k}" aria-pressed="${k==mode}">${M[k].name}</button>`).join('');
 $('fields').innerHTML=M[mode].f.map((x,i)=>{const at=`data-i="${i}" min="${x[2]}" max="${x[3]}" step="${x[4]}" value="${vals[mode][i]}"`;return`<div class="field"><label for="${x[0]}">${x[1]}</label><input type="number" inputmode="decimal" id="${x[0]}" ${at}><input type="range" id="${x[0]}-slide" aria-label="${x[1]} slider" ${at}></div>`}).join('');calc()};
if($('modes')){$('modes').addEventListener('click',e=>{const m=e.target.dataset.m;if(m){mode=m;show();document.querySelector(`[data-m=${m}]`).focus()}});
$('fields').addEventListener('input',e=>{const i=+e.target.dataset.i,x=M[mode].f[i],n=parseFloat(e.target.value);if(!isFinite(n))return;let v=Math.min(x[3],Math.max(x[2],n));if(i==2)v=Math.round(v);vals[mode][i]=v;e.target.parentNode.querySelectorAll('input').forEach(o=>{if(o!==e.target)o.value=v});calc()});
$('fields').addEventListener('change',e=>{e.target.value=vals[mode][+e.target.dataset.i]});}
// Lists from content.js
fill('subs',()=>S.subjects.map(s=>`<article class="sub panel"><h2>${esc(s.big+s.rest)}</h2><p>${esc(s.line)}</p><ul>${s.guides.map(g=>`<li><a href="${esc(g.link)}">${esc(g.title)}<span>Read the PDF</span></a></li>`).join('')}</ul></article>`).join(''));
fill('team',()=>S.team.map(p=>`<li><img src="${esc(p.photo)}" alt="Portrait of ${esc(p.name)}" width="640" height="909" loading="lazy" decoding="async"><div><h3>${esc(p.name)}</h3><p>${esc(p.role)}</p>${p.quote?`<blockquote>“${esc(p.quote)}”</blockquote>`:''}</div></li>`).join(''));
fill('shots',()=>S.screenshots.map(x=>`<figure><img src="${esc(x.file)}" alt="${esc(x.text)}"><figcaption>${esc(x.text)}</figcaption></figure>`).join(''));
if($('city')&&S.screenshots.length)$('city').remove();
document.querySelectorAll('[data-link]').forEach(a=>{a.href=S[a.dataset.link]});
if($('mail')){$('mail').href='mailto:'+S.email;$('mail').textContent=S.email}
const terms=()=>{const q=$('q').value.trim().toLowerCase(),l=S.glossary.filter(g=>(cat=='All'||g.subject==cat)&&(g.term+' '+g.meaning).toLowerCase().includes(q)).sort((a,b)=>a.term.localeCompare(b.term));
 $('cats').innerHTML=['All',...S.subjects.map(s=>s.name)].map(c=>`<button data-c="${esc(c)}" aria-pressed="${c==cat}">${esc(c)}</button>`).join('');
 $('terms').innerHTML=l.map(g=>`<div><dt>${esc(g.term)}</dt><dd>${esc(g.meaning)}</dd></div>`).join('');$('none').textContent=l.length?'':'No matching term yet. Try another word or choose All.'};
if($('q')){$('q').addEventListener('input',terms);$('cats').addEventListener('click',e=>{if(e.target.dataset.c){cat=e.target.dataset.c;terms();[...$('cats').children].find(b=>b.dataset.c==cat).focus()}});}
// City illustration
const candle=(x,y,h,w=46,f='url(#t)')=>`<path d="M${x+w/2} ${y-34}V${y+h+20}" stroke="#fff" stroke-width="5"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${f}"/>`+Array.from({length:Math.floor((h-20)/26)},(_,i)=>`<path d="M${x+11} ${y+20+i*26}h9M${x+w-20} ${y+20+i*26}h9" stroke="#1a05a8" stroke-width="10"/>`).join('');
const coins=(x,n,w=74)=>Array.from({length:n},(_,i)=>{const y=372-i*17;return`<path d="M${x} ${y-13}v13a${w/2} 11 0 0 0 ${w} 0v-13z" fill="url(#c)"/><ellipse cx="${x+w/2}" cy="${y-13}" rx="${w/2}" ry="11" fill="#c4edff" stroke="#36a9ea" stroke-width="2"/>`}).join('');
const bars=(x,a)=>a.map((h,i)=>`<rect x="${x+i*38}" y="${372-h}" width="32" height="${h}" rx="3" fill="${i%2?'#8f84ff':'#b9b1ff'}"/>`).join('');
if($('mid'))$('mid').innerHTML=bars(30,[70,105,140,185])+candle(245,190,160)+coins(325,7)+candle(440,150,200,52)+candle(525,80,270,60,'url(#c)')+candle(612,120,230,54)+coins(690,9)+bars(795,[90,130,115,170])+candle(970,175,180)+bars(1040,[120,165,210,150]);
// Mobile menu
const more=$('more'),mb=$('morebtn'),set=o=>{more.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};
mb.addEventListener('click',e=>{e.stopPropagation();set(!more.classList.contains('open'))});
document.addEventListener('click',()=>set(false));document.addEventListener('keydown',e=>{if(e.key=='Escape')set(false)});
if($('copy'))$('copy').addEventListener('click',async()=>{const b=$('copy');try{await navigator.clipboard.writeText(S.email);b.textContent='Copied'}catch{b.textContent='Select the address above'}setTimeout(()=>b.textContent='Copy email',2000)});
const start=d=>{if(d&&M[d.mode]){mode=d.mode;for(const k in M)if(d.vals?.[k]?.length==3)vals[k]=d.vals[k];cat=d.cat||'All';if($('q'))$('q').value=d.q||''}if($('modes'))show();if($('q'))terms()};
start();
if($('chart')){const ro=new ResizeObserver(()=>res&&$('chart').clientWidth&&draw());ro.observe($('chart'))}
}
