// The maze: flood fill from the flag, and a mouse that always steps to a smaller number.
{const $=i=>document.getElementById(i),cv=$('maze'),c=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,DPR=Math.min(2,devicePixelRatio||1),D=[[1,0],[0,1],[-1,0],[0,-1]];
let W=0,S,C,R,walls=new Set,dist=[],pos,next=null,k=0,goal,ang=90,hot=null,trapped=false,flags=0,seen=false;const M=8;
const id=(x,y)=>y*C+x,ok=(x,y)=>x>=0&&y>=0&&x<C&&y<R,key=(a,b)=>Math.min(a,b)+'-'+Math.max(a,b),open=(x,y,d)=>{const X=x+D[d][0],Y=y+D[d][1];return ok(X,Y)&&!walls.has(key(id(x,y),id(X,Y)))};
function flood(){dist=Array(C*R).fill(-1);dist[id(...goal)]=0;const q=[goal];for(const[x,y]of q)for(let d=0;d<4;d++)if(open(x,y,d)){const X=x+D[d][0],Y=y+D[d][1];if(dist[id(X,Y)]<0){dist[id(X,Y)]=dist[id(x,y)]+1;q.push([X,Y])}}}
function setup(){W=cv.clientWidth;C=W<520?6:W<800?9:11;S=(W-M*2)/C;R=W<520?8:W<800?7:8;const H=S*R+M*2;cv.style.height=H+'px';cv.width=W*DPR;cv.height=H*DPR;walls=new Set;goal=[C>>1,(R>>1)-1];pos=[0,R-1];
 for(let t=0,want=C*R*.42;t<500&&walls.size<want;t++){const x=Math.random()*C|0,y=Math.random()*R|0,d=Math.random()*2|0;if(!open(x,y,d))continue;const w=key(id(x,y),id(x+D[d][0],y+D[d][1]));walls.add(w);flood();if(dist.includes(-1))walls.delete(w)}flood();plan();draw()}
function talk(){$('t').textContent=trapped?'Okay, you got it.':'Try to trap the micromouse.';$('s').textContent=trapped?'There’s no way through. Take one wall away and watch how fast it finds the gap.':'Tap between two squares to build a wall. It will look for another way to the flag.'}
function plan(){next=null;k=0;if(dist[id(...pos)]===0){$('flags').textContent=++flags;const f=[];for(let y=0;y<R;y++)for(let x=0;x<C;x++)if(dist[id(x,y)]>Math.min(C,R)*.8)f.push([x,y]);if(f.length)goal=f[Math.random()*f.length|0];flood()}
 const h=dist[id(...pos)],was=trapped;trapped=h<0;if(was!==trapped)talk();if(h>0){const cur=((ang/90)%4+4)%4,o=[0,1,2,3].filter(d=>open(...pos,d)&&dist[id(pos[0]+D[d][0],pos[1]+D[d][1])]===h-1).sort((a,b)=>(a!==cur)-(b!==cur));next=[pos[0]+D[o[0]][0],pos[1]+D[o[0]][1]];next.a0=ang;next.a1=ang+((o[0]*90-ang+540)%360+360)%360-180}}
function edge(e){const b=cv.getBoundingClientRect(),x=(e.clientX-b.left-M)/S,y=(e.clientY-b.top-M)/S,i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,m=[1-u,1-v,u,v],d=m.indexOf(Math.min(...m)),X=i+D[d][0],Y=j+D[d][1];return ok(i,j)&&ok(X,Y)?[id(i,j),id(X,Y)]:null}
cv.onpointermove=e=>{if(e.pointerType==='mouse')hot=edge(e)};cv.onpointerleave=()=>hot=null;
cv.onclick=e=>{const w=edge(e);if(!w)return;const q=key(...w);if(next&&k>0&&q===key(id(...pos),id(...next)))return;walls.has(q)?walls.delete(q):walls.add(q);flood();if(!next||k<=0)plan();draw()};
$('again').onclick=()=>{walls.clear();flood();if(!next)plan();draw()};
function wall(a,b){const x=Math.max(a%C,b%C),y=Math.max(a/C|0,b/C|0),v=(a/C|0)===(b/C|0);c.beginPath();c.moveTo(x*S,y*S);v?c.lineTo(x*S,(y+1)*S):c.lineTo((x+1)*S,y*S);c.stroke()}
// the micromouse from above, nose down, drawn from its photo in a 100 by 100 box
function mouse(x,y,a,s){c.save();c.translate(x,y);c.rotate((a-90)*Math.PI/180);c.scale(s/100,s/100);c.translate(-50,-50);const b=(f,X,Y,w,h,r=2)=>{c.fillStyle=f;c.beginPath();c.roundRect(X,Y,w,h,r);c.fill()},wire=(f,p)=>{c.strokeStyle=f;c.lineWidth=2.4;c.lineCap='round';c.stroke(new Path2D(p))};
 b('#0003',6,20,92,72,12);b('#1d6b54',20,12,60,74,3);c.fillStyle='#cdb98a';for(let i=0;i<9;i++){c.fillRect(23+i*6.4,81,2,2);c.fillRect(23+i*6.4,14,2,2)}
 for(const X of[1,80]){b('#151313',X,24,19,46,6);c.fillStyle='#3a3533';for(let i=0;i<6;i++)c.fillRect(X+1.5,28+i*7,16,2.6)}
 b('#8f8f8d',25,34,50,34,2);for(let i=0;i<4;i++){b('#d8d7d2',25,35+i*8.4,50,4.6,1)}b('#c89b3c',69,32,8,36,2);
 b('#1a1918',28,17,24,13,1);b('#2b62b8',55,16,12,11,1);b('#2b62b8',25,69,12,9,1);c.strokeStyle='#c9832b';c.lineWidth=4;c.beginPath();c.arc(47,30,5.5,0,7);c.stroke();b('#121110',60,27,15,12,1);
 wire('#d02c22','M30 74C14 62 34 50 28 28');wire('#e0b428','M62 22C80 30 58 40 72 52');wire('#6f43a0','M66 26C86 44 66 58 70 78');wire('#d02c22','M57 30C50 44 66 46 58 60');wire('#efece4','M22 80C38 70 58 72 74 80');
 b('#f3f0e8',36,82,28,11,4);b('#f3f0e8',42,86,16,13,5);b('#4c3f7d',42,78,16,9,1);for(const X of[39,48,57])b('#1b1a19',X,X===48?92:86,4,4,1);c.restore()}
function draw(){c.setTransform(DPR,0,0,DPR,0,0);const H=S*R+M*2;c.fillStyle='#fbf4e4';c.fillRect(0,0,W,H);c.translate(M,M);const mx=Math.max(1,...dist);
 for(let i=0;i<C*R;i++){const d=dist[i],X=i%C*S,Y=(i/C|0)*S;c.fillStyle=d<0?'#1c151244':`rgba(168,31,27,${.05+.34*d/mx})`;c.fillRect(X,Y,S+.4,S+.4);c.fillStyle='#1c15121c';c.fillRect(X,Y,1,S);c.fillRect(X,Y,S,1);if(d>0){c.fillStyle='#1c1512a8';c.font=`${Math.max(14,S*.2)}px Newsreader,serif`;c.textBaseline='top';c.fillText(d,X+S*.09,Y+S*.08)}}
 const n=5,s=S*.54,gx=goal[0]*S+(S-s)/2,gy=goal[1]*S+(S-s)/2;for(let i=0;i<n;i++)for(let j=0;j<n;j++){c.fillStyle=(i+j)%2?'#fff':'#1c1512';c.fillRect(gx+i*s/n,gy+j*s/n,s/n+.4,s/n+.4)}
 c.strokeStyle='#1c1512';c.lineCap='round';c.lineWidth=Math.max(6,S*.085);for(const w of walls)wall(...w.split('-').map(Number));c.strokeRect(0,0,C*S,R*S);if(hot){c.strokeStyle='#1c151255';wall(...hot)}
 const e=Math.max(0,k),t=e*e*(3-2*e),nx=next||pos,a=next?next.a0+(next.a1-next.a0)*Math.min(1,k*2.2):ang,sh=trapped&&!calm?Math.sin(performance.now()/90)*7:0;mouse((pos[0]+(nx[0]-pos[0])*t+.5)*S,(pos[1]+(nx[1]-pos[1])*t+.5)*S,a+sh,S*.74)}
let last=0;function tick(t){const dt=Math.min(.05,(t-last)/1000);last=t;if(seen){if(next){k+=dt*(calm?1.2:2.4);if(k>=1){ang=next.a1;pos=[next[0],next[1]];plan()}}draw()}requestAnimationFrame(tick)}
new IntersectionObserver(e=>seen=e.at(-1).isIntersecting).observe(cv);addEventListener('resize',()=>{if(Math.abs(cv.clientWidth-W)>2)setup()});setup();document.fonts?.ready.then(draw);requestAnimationFrame(tick)}
