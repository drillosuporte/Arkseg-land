const $=s=>document.querySelector(s), motion=matchMedia('(prefers-reduced-motion: reduce)');
const nav=$('nav'),menu=$('.menu');
function toggle(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',open);
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
const gallery=$('#servicos'),track=$('.track'),cards=[...track.children],play=$('#play');
const segments=$('.segments'),duration=7000;
let index=0,paused=motion.matches,visible=false,hover=false,keyboard=false,elapsed=0,frame,previous;
const tabs=cards.map((card,i)=>{
 const button=document.createElement('button');
 button.setAttribute('aria-label','Mostrar '+card.querySelector('h3').textContent);
 button.onclick=()=>show(i);
 segments.append(button);
 card.onclick=e=>{
  if(!e.target.closest('a')&&i!==index)show(i);
 };
 return button;
});
function tick(now){
 elapsed+=Math.min(now-previous,120);
 previous=now;
 if(elapsed>=duration){show(index+1,false);return}
 segments.style.setProperty('--progress',elapsed/duration);
 frame=requestAnimationFrame(tick);
}
function sync(){
 cancelAnimationFrame(frame);
 const hold=paused||keyboard||hover||document.hidden||!visible;
 gallery.classList.toggle('hold',hold);
 play.setAttribute('aria-label',paused?'Iniciar carrossel':'Pausar carrossel');
 play.querySelector('path').setAttribute('d',paused?'M6 4v16l13-8Z':'M8 5v14M16 5v14');
 if(!hold){previous=performance.now();frame=requestAnimationFrame(tick)}
}
function show(next,manual=true){
 const n=cards.length;
 track.style.setProperty('--shift',next<index?'-8%':'8%');
 index=(next+n)%n;
 cards.forEach((card,i)=>{
  const active=i===index;
  card.classList.toggle('active',active);
  card.querySelector('button').setAttribute('aria-expanded',active);
  card.querySelector('.desc').hidden=!active;
  tabs[i].setAttribute('aria-current',active);
 });
 $('.current').textContent=String(index+1).padStart(2,'0');
 if(manual)$('.sr').textContent=cards[index].querySelector('h3').textContent;
 elapsed=0;segments.style.setProperty('--progress',0);
 sync();
}
gallery.classList.add('live');
$('.controls button').onclick=()=>show(index-1);
$('.controls button:last-child').onclick=()=>show(index+1);
play.onclick=()=>{paused=!paused;keyboard=false;sync()};
gallery.onkeydown=e=>{
 if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
 e.preventDefault();
 show(index+(e.key==='ArrowRight'?1:-1));
 if(track.contains(e.target))cards[index].querySelector('button').focus({preventScroll:true});
};
track.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=true;sync()}};
track.onpointerleave=()=>{hover=false;sync()};
gallery.onfocusin=e=>{keyboard=e.target.matches(':focus-visible')||track.contains(e.target);sync()};
gallery.onfocusout=()=>{keyboard=false;sync()};
let touch;
track.ontouchstart=e=>{touch=e.touches[0];hover=true;sync()};
track.ontouchcancel=()=>{touch=null;hover=false;sync()};
track.ontouchend=e=>{
 hover=false;sync();
 if(!touch)return;
 const end=e.changedTouches[0],dx=touch.clientX-end.clientX;
 if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(touch.clientY-end.clientY)){
  if(e.cancelable)e.preventDefault();
  show(index+Math.sign(dx));
 }
 touch=null;
};
motion.addEventListener('change',()=>{paused=motion.matches;sync()});
document.addEventListener('visibilitychange',sync);
show(0,false);
new IntersectionObserver(entries=>{visible=entries[0].intersectionRatio>=.25;sync()},{threshold:.25}).observe(track);
// Electric field. Both layers share the shield's 1500 × 1000 coordinate system.
function electricShield(back,front){
 const bg=back.getContext('2d'),fg=front.getContext('2d');
 const tau=Math.PI*2,{sin,cos,pow}=Math;
 // Sample the three curved sides and the central lightning cutout.
 function edge(u){
  const v=((u%1+1)%1)*3,k=Math.floor(v),t=v-k,s=1-t;
  const [x,y,c,d,a,b]=[[438,262,750,89,1062,262],[1062,262,1040,558,750,822],[750,822,460,558,438,262]][k];
  return [s*s*x+2*s*t*c+t*t*a,s*s*y+2*s*t*d+t*t*b];
 }
 function glow(c,x,y,r,alpha,stretch=1){
  c.save();c.translate(x,y);c.scale(1,stretch);
  const g=c.createRadialGradient(0,0,0,0,0,r);
  g.addColorStop(0,'#e0fcff');g.addColorStop(.1,'#66dfff');g.addColorStop(.32,'#0878ff99');g.addColorStop(1,'#0040fc00');
  c.globalAlpha=alpha;c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);c.restore();
 }
 function bolt(c,pts,w,a){
  c.beginPath();c.moveTo(...pts[0]);
  for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);
  for(const [size,col,strength] of [[20,'#003fff',.085],[8,'#006aff',.25],[3,'#159eff',.6],[1,'#efffff',1]]){
   c.lineWidth=w*size;c.strokeStyle=col;c.globalAlpha=a*strength;c.stroke();
  }
  c.globalAlpha=1;
 }
 // Interpolate between seeded displacements so that the branches flex continuously.
 const noise=Float32Array.from({length:4096},(_,i)=>sin(i*127.1+1)*cos(i*77.43+2));
 function arc(x,y,X,Y,id,time,levels){
  const points=[[x,y]],phase=time*5+id,t=Math.floor(phase),f=phase-t,m=f*f*(3-2*f);
  function split(a,b,c,d,n,j){
   if(!n){points.push([c,d]);return}
   const key=j*137+id*53+t*337;
   const r=(noise[key&4095]*(1-m)+noise[(key+337)&4095]*m)*.33;
   const h=(a+c)/2+(b-d)*r,k=(b+d)/2+(c-a)*r;
   split(a,b,h,k,n-1,j*2);split(h,k,c,d,n-1,j*2+1);
  }
  split(x,y,X,Y,levels,1);
  return points;
 }
 return function draw(time,boost=0,aim=null){
  for(const c of [bg,fg]){
   c.setTransform(c.canvas.width/1500,0,0,c.canvas.height/1000,0,0);
   c.clearRect(0,0,1500,1000);c.globalCompositeOperation='lighter';c.lineJoin='round';c.lineCap='round';
  }
  const pulse=pow(.5+.5*cos(time*tau/4),9),power=Math.max(pulse,boost);
  glow(bg,750,475,480,.19+power*.15);
  for(let i=0;i<6;i++){
   const side=i%2?1:-1,row=Math.floor(i/2);
   const x=750+side*[292,246,148][row],y=[270,443,638][row]+22*sin(time*2+i);
   const X=750+side*[557,753,588][row],Y=[25,430,877][row]+85*sin(time*1.8+i*5);
   const amp=.28+.53*pow(.5+.5*sin(time*3.3+i*4),2)+.18*power;
   const pts=arc(x,y,X,Y,i*19,time,6);
   glow(bg,x,y,156,amp*.77);
   for(let j=1;j<=4;j++){
    const [a,b]=pts[11*j],dist=90+50*sin(i+j);
    bolt(bg,arc(a,b,a+dist*side,b+(j%2?-1:1)*(90+62*sin(time+i+j)),i*23+j,time,4),1.32,amp*.68);
   }
   bolt(bg,pts,2.4+power,amp);
  }
  // A pair of blue-white charges chase one another around the chrome.
  for(let i=0;i<2;i++){
   const u=time/5.6+.125+i*.5;
   const [x,y]=edge(u);
   for(let j=0;j<5;j++){
    const pts=[];
    for(let k=0;k<=12;k++){
     const h=j*12+k,[a,b]=edge(u-h*.00245),r=Math.min(1,h/6)*8;
     pts.push([a+r*sin(time*13+h*37+h*h*.27),b+r*cos(time*14+h*11+h*h*.33)]);
    }
    bolt(fg,pts,2.65-j*.38,.92-j*.174);
   }
   glow(fg,x,y,61,.86);glow(fg,x,y,126,.64,.035);
   glow(bg,x,y,206,.65);
   for(let j=0;j<25;j++){
    const life=(time*1.45+j*.618)%1;
    const [a,b]=edge(u-life*.11),angle=Math.atan2(b-447,a-750)+1.4*sin(j*74);
    const v=(48+96*(.5+.5*cos(j*87)))*life,dx=cos(angle),dy=sin(angle);
    fg.globalAlpha=(1-life)*.95;fg.strokeStyle=j%3?'#68cbff':'#fff';fg.lineWidth=1.2+j%3*.65;
    fg.beginPath();fg.moveTo(a+dx*v,b+dy*v);fg.lineTo(a+dx*(v+3+j%9),b+dy*(v+3+j%9));fg.stroke();
   }
   fg.globalAlpha=1;
  }
  const path=[[802,328],[750,415],[808,415],[703,592]];
  if(power>.015){
   for(let i=0;i<3;i++)bolt(fg,arc(...path[i],...path[i+1],82+i,time,4),3.4,power*.97);
   glow(fg,703,592,100,power*.66);
  }
  if(aim&&boost>.025){
   bolt(fg,arc(750,415,...aim,112,time,6),2.6,boost*.9);
   glow(fg,...aim,80,boost*.84);
  }
 };
}
{
 const art=$('.art'),layers=art.querySelectorAll('canvas'),draw=electricShield(...layers);
 let live=false,frame=0,last=0,seconds=0,aim=null,hit=-5000;
 function animate(now){
  frame=requestAnimationFrame(animate);
  if(now-last<(innerWidth<801?39:30))return;
  seconds+=Math.min(65,now-last)/1000;last=now;
  draw(seconds,Math.max(0,1-(now-hit)/860),aim);
 }
 function update(){
  cancelAnimationFrame(frame);
  if(motion.matches){draw(.18);return}
  if(live&&!document.hidden){last=performance.now();frame=requestAnimationFrame(animate)}
 }
 function resize(){
  const w=Math.max(450,Math.min(innerWidth<801?900:1440,Math.round(art.clientWidth*devicePixelRatio)));
  for(const layer of layers){layer.width=w;layer.height=Math.round(w/1.5)}
  draw(seconds);
 }
 resize();new ResizeObserver(resize).observe(art);
 new IntersectionObserver(([entry])=>{live=entry.isIntersecting;update()}).observe(art);
 document.addEventListener('visibilitychange',update);
 motion.addEventListener('change',update);
 function energize(event){
  if(motion.matches||!live)return;
  const box=art.getBoundingClientRect();
  const x=1500*(event.clientX-box.left)/box.width,y=1000*(event.clientY-box.top)/box.height;
  if(Math.hypot(x-750,y-470)>370)return;
  aim=[x,y];hit=performance.now();
 }
 $('.hero').addEventListener('pointermove',e=>{if(e.pointerType==='mouse')energize(e)});
 $('.hero').addEventListener('pointerdown',energize);
}
