// The track, the robot that follows it, the timeline in the header, torn edges and photos.
{const $=i=>document.getElementById(i),m=$('m'),sv=$('track'),car=$('car'),map=$('map'),links=[...map.querySelectorAll('a')],dot=map.querySelector('i'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const blocks=[...document.querySelectorAll('[data-lane]')];let path,len,ys,s=0,v=0,rot=0,small,cw,H=0,W0=0;
// every block names its lane: l left, r right, b beside the game band
function build(){const W=W0=m.clientWidth;H=m.offsetHeight;small=W<=760;cw=small?58:Math.max(105,Math.min(185,W*.125));car.style.width=cw+'px';sv.setAttribute('viewBox',`0 0 ${W} ${H}`);sv.style.height=H+'px';
 const T=small?9:Math.max(13,W*.0125),lane={l:W*.15,r:W*.84,b:W*.085},bs=blocks.map(e=>({e,y:e.offsetTop,h:e.offsetHeight,x:small?38:lane[e.dataset.lane],d:e.dataset.d,yr:e.querySelector('.yr')}));
 const end=H-(small?70:cw*.8),x0=bs[0].x;let d=`M${x0} ${small?84:-20}`,band=bs.find(b=>b.e.id==='play'),next=bs.find(b=>b.e.id==='next');
 bs.forEach((b,i)=>{if(!i)return;const p=bs[i-1],bot=b.y-(b.e.id==='play'?0:small?64:W*.03);
  if(small){d+=`V${bot-46}c30 0 30 30 0 30s-30 30 0 30`;return}
  if(b.x===p.x)return;const top=i===1?p.y+p.h-W*.012:p.y+p.h+(p.e.id==='play'?0:12),h=bot-top,mid=top+h*(b.yr?.36:.5),dir=b.x>p.x?1:-1,r=Math.min(h*.36,120);
  if(Math.abs(b.x-p.x)<r*2.2){d+=`V${top}C${p.x} ${top+h*.6} ${b.x} ${top+h*.4} ${b.x} ${bot}`;return}
  d+=`V${top}Q${p.x} ${mid} ${p.x+dir*r} ${mid}`;
  if(b.d==='zig'){const z=W*.026,a=p.x+dir*W*.25;d+=`H${a}l${dir*z/2} ${-z*.8}`;for(let q=0;q<5;q++)d+=`l${dir*z} ${q%2?-z*1.6:z*1.6}`;d+=`L${a+dir*z*6} ${mid}`}
  if(b.d==='coil'){const z=W*.048,a=p.x+dir*W*.2;d+=`H${a}`;for(let q=0;q<5;q++)d+=`a${z/2} ${z/2} 0 0 ${dir>0?1:0} ${dir*z} 0`}
  d+=`H${b.x-dir*r}Q${b.x} ${mid} ${b.x} ${bot}`});d+=`V${end}`;
 const cut=next.y-(small?150:W*.2),bw=small?66:cw*1.45,bh=small?100:cw*1.3,ex=small?38:lane.r,ln=(c,k,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${T}" stroke-linejoin="round" clip-path="url(#${k})"${o}/>`;
 sv.innerHTML=`<defs><clipPath id="k1"><path d="M0 0H${W}V${band.y}H0zM0 ${band.y+band.h}H${W}V${cut}H0z"/></clipPath><clipPath id="k2"><rect y="${band.y}" width="${W}" height="${band.h}"/></clipPath><clipPath id="k3"><rect y="${cut}" width="${W}" height="${H-cut}"/></clipPath></defs><rect y="${band.y}" width="${W}" height="${band.h}" fill="#a81f1b"/>`+ln('#a81f1b','k1')+ln('#fbf4e4','k2')+ln('#a81f1b','k3',` stroke-dasharray="${T*2.2} ${T*1.5}"`)+
  bs.filter(b=>b.yr).map(b=>`<circle cx="${b.x}" cy="${b.y+(small?-30:10)}" r="${T*1.25}" fill="#f1e6d0" stroke="#1c1512" stroke-width="${T*.5}"/>`).join('')+`<rect x="${ex-bw/2}" y="${end-bh/2}" width="${bw}" height="${bh}" fill="none" stroke="#1c1512" stroke-width="${T*.6}"/><path id="go" d="${d}" fill="none"/>`;
 path=$('go');len=path.getTotalLength();ys=[];let mx=-1e9;for(let i=0;i<=1200;i++){mx=Math.max(mx,path.getPointAtLength(len*i/1200).y);ys.push(mx)}s=target();place(0)}
function target(){const vh=innerHeight,max=document.documentElement.scrollHeight-vh,f=max>0?scrollY/max:0,y=scrollY+vh*(small?.42+.5*f:.5+.42*f);let lo=0,hi=1200;while(lo<hi){const q=lo+hi>>1;ys[q]<y?lo=q+1:hi=q}return len*lo/1200}
function place(k){const p=path.getPointAtLength(s),q=path.getPointAtLength(Math.min(len,s+cw*.32)),o=path.getPointAtLength(Math.max(0,s-cw*.32)),a=Math.atan2(q.y-o.y,q.x-o.x)*180/Math.PI-90;rot+=((a-rot+540)%360-180)*(k||1);car.style.transform=`translate(${p.x}px,${p.y}px) translate(-50%,-50%) rotate(${rot}deg)`}
let tops=[];function stops(){tops=links.map(a=>document.querySelector(a.hash)).map((e,i)=>i?e.offsetTop-innerHeight*.45:0);tops[tops.length-1]=Math.min(tops.at(-1),document.documentElement.scrollHeight-innerHeight)}
function timeline(){let i=0;while(i<tops.length-1&&scrollY>=tops[i+1])i++;const f=i<tops.length-1?Math.max(0,Math.min(1,(scrollY-tops[i])/(tops[i+1]-tops[i]))):0,c=n=>links[n].offsetLeft+links[n].offsetWidth/2,x=c(i)+(i<links.length-1?(c(i+1)-c(i))*f:0);dot.style.transform=`translateX(${x}px)`;links.forEach((a,n)=>n===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}
let last=0;function tick(t){const dt=Math.min(.04,(t-last)/1000);last=t;const g=target()-s;if(calm)s+=g;else{const top=innerWidth*2.6+Math.abs(g)*2.4;v+=(Math.max(-top,Math.min(top,g*5))-v)*Math.min(1,dt*9);s=Math.max(0,Math.min(len,s+v*dt))}place(calm?1:Math.min(1,dt*13));timeline();requestAnimationFrame(tick)}
// torn paper: a jagged outline, the same on every visit
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
document.querySelectorAll('.cut>div').forEach(e=>{const p=[],n=46,j=()=>rnd()*7;for(let i=0;i<n;i++)p.push(`${i/n*100}% ${j()}px`);for(let i=0;i<n;i++)p.push(`calc(100% - ${j()}px) ${i/n*100}%`);for(let i=0;i<n;i++)p.push(`${100-i/n*100}% calc(100% - ${j()*1.5}px)`);for(let i=0;i<n;i++)p.push(`${j()}px ${100-i/n*100}%`);e.style.clipPath=`polygon(${p.join()})`});
document.querySelectorAll('.ph').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
const vo=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&!calm?e.target.play().catch(()=>{}):e.target.pause()));document.querySelectorAll('video').forEach(x=>{if(calm)x.controls=true;vo.observe(x)});
build();stops();new ResizeObserver(()=>{if(m.offsetHeight!==H||m.clientWidth!==W0)build();stops()}).observe(m);requestAnimationFrame(tick)}
