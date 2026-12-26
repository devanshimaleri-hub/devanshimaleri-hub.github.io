// Rodo: a four-legged walker. Feet stay planted while the body moves, and each leg solves its own angles.
{const cv=document.getElementById('spider'),c=cv.getContext('2d'),ang=document.getElementById('ang'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,DPR=Math.min(2,devicePixelRatio||1);
const L1=.5,L2=.95,L3=1.55,P=.7,sp=Math.sin(P),cp=Math.cos(P);let X=4.2,Y=3,W=0,H,U,seen=false,mode='',mt=0,b={x:0,y:.2,h:.5,z:.95,tilt:0},goal=null,drag=-1,keys={};
const legs=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j],n)=>({hx:i*.62,hy:j*.62,rx:i*1.72,ry:j*1.72,g:n%2,x:0,y:0,z:0,t:1,a:[0,0,0]}));
const rot=(x,y)=>[b.x+x*Math.cos(b.h)-y*Math.sin(b.h),b.y+x*Math.sin(b.h)+y*Math.cos(b.h)],scr=(x,y,z)=>[W/2+x*U,H*.56+y*U*sp-z*U*cp],home=l=>rot(l.rx,l.ry);
legs.forEach(l=>[l.x,l.y]=home(l));cv.height=10;ang.innerHTML='<span></span>'.repeat(12);const cells=[...ang.children];
function size(){W=cv.clientWidth;X=W<520?3.1:4.2;U=W/(X*2+1.2);H=W<520?W*1.12:W*.64;Y=Math.max(1.6,H*.44/(U*sp));cv.style.height=H+'px';cv.width=W*DPR;cv.height=H*DPR}
function ik(l){const[hx,hy]=rot(l.hx,l.hy);let dx=l.x-hx,dy=l.y-hy;const th=Math.atan2(dy,dx),r=Math.max(.05,Math.hypot(dx,dy)-L1),z=l.z-l.bz,D=Math.max(Math.abs(L3-L2)+.02,Math.min(L2+L3-.02,Math.hypot(r,z))),A=Math.acos((L2*L2+D*D-L3*L3)/(2*L2*D)),B=Math.atan2(z,r),f=B+A,K=Math.acos((L2*L2+L3*L3-D*D)/(2*L2*L3)),c1=[hx+Math.cos(th)*L1,hy+Math.sin(th)*L1],kr=L1+L2*Math.cos(f),fr=L1+D*Math.cos(B);
 l.a=[((th-b.h-Math.atan2(l.hy,l.hx))*180/Math.PI+540)%360-180,f*180/Math.PI,K*180/Math.PI];return[[hx,hy,l.bz],[...c1,l.bz],[hx+Math.cos(th)*kr,hy+Math.sin(th)*kr,l.bz+L2*Math.sin(f)],[hx+Math.cos(th)*fr,hy+Math.sin(th)*fr,l.bz+D*Math.sin(B)]]}
function move(dt,t){const kx=(keys.ArrowRight||0)-(keys.ArrowLeft||0),ky=(keys.ArrowDown||0)-(keys.ArrowUp||0);if(kx||ky){goal=[b.x+kx,b.y+ky];mode=''}let vx=0,vy=0,turn=0;
 if(goal&&drag<0){const dx=goal[0]-b.x,dy=goal[1]-b.y,d=Math.hypot(dx,dy);if(d<.08)goal=null;else{const q=Math.min(1.7,d*2.4);vx=dx/d*q;vy=dy/d*q;if(d>.5){const w=Math.atan2(dy,dx),df=((w-b.h)%(Math.PI/2)+Math.PI*.75*2)%(Math.PI/2);turn=Math.max(-1.1,Math.min(1.1,(df>Math.PI/4?df-Math.PI/2:df)*1.6))}}}
 b.x=Math.max(-X+2.1,Math.min(X-2.1,b.x+vx*dt));b.y=Math.max(-Y+1.2,Math.min(Y-1.1,b.y+vy*dt));b.h+=turn*dt;
 if(mode){mt+=dt;if(mode!=='sit'&&mt>4)mode=''}const want=mode==='sit'?.3:mode==='dance'?.95+Math.sin(mt*6)*.22:.95;b.z+=(want-b.z)*Math.min(1,dt*9);const sway=mode==='dance'?.22:0,ox=Math.sin(mt*3)*sway;b.x+=0;
 const busy=g=>legs.some(l=>l.g===g&&l.t<1);
 legs.forEach((l,i)=>{l.bz=b.z+(mode==='dance'?(Math.cos(mt*3)*l.hx+Math.sin(mt*3)*l.hy)*.28:0);if(i===drag)return;const h=home(l),e=Math.hypot(h[0]-l.x,h[1]-l.y);
  if(mode==='wave'&&i===wv){const a=b.h+Math.atan2(l.hy,l.hx)+Math.sin(mt*9)*.38;l.x=b.x+Math.cos(a)*2.45;l.y=b.y+Math.sin(a)*2.45;l.z+=(1.75-l.z)*Math.min(1,dt*8);l.t=1;l.up=true;return}
  if(l.up){l.up=false;l.t=0;l.fx=l.x;l.fy=l.y;l.fz=l.z}
  if(l.t>=1&&!busy(1-l.g)&&e>(goal?.34:.1)){l.t=0;l.fx=l.x;l.fy=l.y;l.fz=0}
  if(l.t<1){l.t=Math.min(1,l.t+dt/.2);const u=l.t,q=[h[0]+vx*.17,h[1]+vy*.17];l.x=l.fx+(q[0]-l.fx)*u;l.y=l.fy+(q[1]-l.fy)*u;l.z=(l.fz||0)*(1-u)+Math.sin(u*Math.PI)*.42}})}
let wv=0;
function line(p,q,w,f,o='#1c1512'){c.lineCap='round';c.strokeStyle=o;c.lineWidth=w+Math.max(2,U*.05);c.beginPath();c.moveTo(...p);c.lineTo(...q);c.stroke();c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function draw(t){c.setTransform(DPR,0,0,DPR,0,0);c.fillStyle='#fbf4e4';c.fillRect(0,0,W,H);c.strokeStyle='#a81f1b';for(let i=-20;i<=20;i++){c.globalAlpha=i%5?.13:.38;c.lineWidth=1;c.beginPath();c.moveTo(W/2+i*U/2*1.0,0);c.lineTo(W/2+i*U/2,H);c.moveTo(0,H*.56+i*U/2*sp);c.lineTo(W,H*.56+i*U/2*sp);c.stroke()}c.globalAlpha=1;
 if(goal){const g=scr(goal[0],goal[1],0);c.strokeStyle='#a81f1b';c.lineWidth=3;c.beginPath();c.ellipse(g[0],g[1],U*.26,U*.26*sp,0,0,7);c.stroke()}
 const js=legs.map(ik);c.fillStyle='#1c151226';const sh=scr(b.x,b.y,0);c.beginPath();c.ellipse(sh[0],sh[1],U*1.05,U*.95*sp,0,0,7);c.fill();js.forEach(j=>{c.strokeStyle='#1c151226';c.lineCap='round';c.lineWidth=U*.16;c.beginPath();c.moveTo(...scr(j[1][0],j[1][1],0));c.lineTo(...scr(j[3][0],j[3][1],0));c.stroke()});
 const leg=i=>{const[a,h,k,f]=js[i].map(p=>scr(...p));line(k,f,U*.13,'#fffdf6');const m=[k[0]+(f[0]-k[0])*.45,k[1]+(f[1]-k[1])*.45];line(k,m,U*.23,'#fffdf6');line(h,k,U*.27,'#fffdf6');line(a,h,U*.3,'#2a2321');for(const p of[h,k]){c.fillStyle='#1c1512';c.beginPath();c.arc(...p,U*.17,0,7);c.fill();c.fillStyle='#d9cfb8';c.beginPath();c.arc(...p,U*.065,0,7);c.fill()}c.fillStyle=i===drag?'#a81f1b':'#1c1512';c.beginPath();c.arc(...f,U*(i===drag?.17:.09),0,7);c.fill()};
 const order=[0,1,2,3].sort((p,q)=>js[p][1][1]-js[q][1][1]),back=order.filter(i=>js[i][1][1]<b.y),front=order.filter(i=>js[i][1][1]>=b.y);back.forEach(leg);
 const oct=(z,r)=>{c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8,[x,y]=rot(Math.cos(a)*r,Math.sin(a)*r);c.lineTo(...scr(x,y,z+(legs[0].bz-b.z)*0))}c.closePath()};
 for(const[z,f]of[[b.z-.12,'#1c1512'],[b.z,'#3a302c'],[b.z+.3,'#1c1512'],[b.z+.36,'#4a3d37']]){oct(z,z>b.z+.1?.72:.86);c.fillStyle=f;c.fill()}
 legs.forEach((l,i)=>{const[x,y]=rot(l.hx*.3,l.hy*.3),p=scr(x,y,b.z+.4),q=scr(...js[i][2]);for(const[o,f]of[[-.06,'#d9702b'],[.05,'#7b3f22']]){c.strokeStyle=f;c.lineWidth=U*.045;c.beginPath();c.moveTo(p[0]+o*U,p[1]);c.quadraticCurveTo((p[0]+q[0])/2+o*U,Math.min(p[1],q[1])-U*.55,q[0]+o*U,q[1]);c.stroke()}});
 const on=legs.some(l=>l.t<1)||mode||drag>=0?1:.55+.45*Math.sin(t/500),e=scr(...rot(.38,0),b.z+.4);c.fillStyle=`rgba(255,60,40,${.28*on})`;c.beginPath();c.arc(...e,U*.24,0,7);c.fill();c.fillStyle=`rgba(255,50,30,${on})`;c.beginPath();c.arc(...e,U*.085,0,7);c.fill();front.forEach(leg);
 legs.forEach((l,i)=>l.a.forEach((v,j)=>{const s=Math.round(v)+'°',n=cells[i*3+j];if(n.textContent!==s)n.textContent=s}))}
const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},floor=(x,y)=>[(x-W/2)/U,(y-H*.56)/(U*sp)];
cv.onpointerdown=e=>{const p=at(e);let best=-1,bd=e.pointerType==='mouse'?26:36;legs.forEach((l,i)=>{const f=scr(l.x,l.y,l.z),d=Math.hypot(f[0]-p[0],f[1]-p[1]);if(d<bd){bd=d;best=i}});if(best>=0){drag=best;mode='';goal=null;cv.setPointerCapture(e.pointerId)}};
cv.addEventListener('touchmove',e=>{if(drag>=0)e.preventDefault()},{passive:false});
cv.onpointermove=e=>{if(drag<0)return;const l=legs[drag],[x,y]=floor(...at(e)),h=rot(l.hx,l.hy),d=Math.hypot(x-h[0],y-h[1]),q=Math.max(.9,Math.min(2.7,d));l.x=h[0]+(x-h[0])/d*q;l.y=h[1]+(y-h[1])/d*q;l.z=.12};
cv.onpointerup=cv.onpointercancel=()=>{if(drag>=0){legs[drag].up=true;setTimeout(()=>was=false,30);was=true}drag=-1};let was=false;
cv.onclick=e=>{if(was)return;const[x,y]=floor(...at(e));goal=[Math.max(-X+2.1,Math.min(X-2.1,x)),Math.max(-Y+1.2,Math.min(Y-1.1,y))];mode=''};
cv.onkeydown=e=>{if(e.key.startsWith('Arrow')){keys[e.key]=1;e.preventDefault()}};cv.onkeyup=e=>{if(keys[e.key])goal=null;delete keys[e.key]};cv.onblur=()=>keys={};
document.querySelectorAll('[data-m]').forEach(n=>n.onclick=()=>{mode=mode===n.dataset.m&&mode==='sit'?'':n.dataset.m;mt=0;goal=null;wv=legs.map((l,i)=>[rot(l.hx,l.hy),i]).sort((p,q)=>(q[0][0]+q[0][1])-(p[0][0]+p[0][1]))[0][1]});
let last=0;function tick(t){const dt=Math.min(.033,(t-last)/1000);last=t;if(seen){move(dt,t);draw(t)}requestAnimationFrame(tick)}
let greeted=false;new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;if(seen&&!greeted&&!calm){greeted=true;mode='wave';mt=0}},{threshold:.4}).observe(cv);addEventListener('resize',()=>{if(cv.clientWidth!==W)size()});size();move(0,0);draw(0);requestAnimationFrame(tick)}
