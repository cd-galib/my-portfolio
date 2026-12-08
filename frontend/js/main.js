(function(){
var $=function(s){return document.querySelector(s)},root=document.documentElement;
var y=$('#yr');if(y)y.textContent=new Date().getFullYear();
window.toast=function(m){var t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}
t.textContent=m;t.classList.add('show');clearTimeout(window.toast.t);window.toast.t=setTimeout(function(){t.classList.remove('show')},1800)};
/* theme switch: circular reveal from the button (View Transitions), spin + fade as fallback */
var tb=$('#theme');
function setTheme(n){root.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}}
if(tb)tb.onclick=function(){
var n=getComputedStyle(root).colorScheme==='dark'?'light':'dark';
if(matchMedia('(prefers-reduced-motion: reduce)').matches){setTheme(n);return}
if(document.startViewTransition){
var r=tb.getBoundingClientRect(),x=r.left+r.width/2,yy=r.top+r.height/2,end=Math.hypot(Math.max(x,innerWidth-x),Math.max(yy,innerHeight-yy));
root.classList.add('theme-vt');
var vt=document.startViewTransition(function(){setTheme(n)});
vt.ready.then(function(){root.animate({clipPath:['circle(0px at '+x+'px '+yy+'px)','circle('+end+'px at '+x+'px '+yy+'px)']},{duration:850,easing:'cubic-bezier(.65,0,.35,1)',pseudoElement:'::view-transition-new(root)'})}).catch(function(){});
vt.finished.finally(function(){root.classList.remove('theme-vt')});
}else{
root.classList.add('theme-anim');tb.classList.add('spin');setTheme(n);
setTimeout(function(){root.classList.remove('theme-anim');tb.classList.remove('spin')},650)}};
var sh=$('#share');if(sh)sh.onclick=function(){var u=location.href.split('#')[0];(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){window.toast(window.i18n.t('toast.copied'))},function(){window.toast(window.i18n.t('toast.manual'))})};
})();
(function(){
var cv=document.createElement('canvas');
cv.className='bg-dots';
cv.setAttribute('aria-hidden','true');
document.body.insertBefore(cv,document.body.firstChild);
var ctx=cv.getContext('2d');
if(!ctx)return;
var w=0,h=0,dpr=1,raf=0,dots=[],t0=performance.now();
var reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
function hash(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function build(){
dpr=Math.min(window.devicePixelRatio||1,2);
w=window.innerWidth;h=window.innerHeight;
cv.width=Math.floor(w*dpr);cv.height=Math.floor(h*dpr);
ctx.setTransform(dpr,0,0,dpr,0,0);
dots=[];
var minDim=Math.min(w,h),maxDim=Math.hypot(w,h)*0.55;
var rows=w<640?16:22,baseR=minDim*0.18,ringSpan=maxDim-baseR;
for(var r=0;r<rows;r++){
var frac=r/(rows-1);
var radius=baseR+frac*ringSpan;
var count=Math.max(24,Math.round((2*Math.PI*radius)/(w<640?24:22)));
for(var i=0;i<count;i++){
var seed=r*1000+i;
var angle=(i/count)*Math.PI*2+(r%2)*(Math.PI/count)+(hash(seed)-0.5)*(Math.PI*2/count)*0.45;
var radJitter=(hash(seed+7)-0.5)*(ringSpan/rows)*0.65;
dots.push({
r:radius+radJitter,
frac:frac,
a:angle,
size:1.1+hash(seed+13)*1.2,
phase:hash(seed+19)*Math.PI*2,
accent:hash(seed+29)>0.42
});
}
}
}
function palette(){
var s=getComputedStyle(document.documentElement);
var dark=s.colorScheme==='dark';
return{
accent:s.getPropertyValue('--accent').trim()||(dark?'#5B91A3':'#167D8D'),
muted:s.getPropertyValue('--muted').trim()||(dark?'#9FBDCB':'#4A6378'),
dark:dark
};
}
function draw(now){
var elapsed=(now-t0)*0.001;
var pal=palette();
ctx.clearRect(0,0,w,h);
var cx=w*0.5,cy=h*0.48;
var breathe=reduceMotion?0:Math.sin(elapsed*0.55)*14;
var ripplePos=reduceMotion?0.5:(elapsed*0.22)%1;
for(var i=0;i<dots.length;i++){
var d=dots[i];
var dist=Math.abs(d.frac-ripplePos);
if(dist>0.5)dist=1-dist;
var wave=Math.max(0,1-dist*4.2);
var drift=reduceMotion?0:elapsed*0.025*(d.frac%2?1:-1)+Math.sin(elapsed*0.7+d.phase)*0.012;
var rad=d.r+breathe*(0.4+d.frac*0.6);
var x=cx+Math.cos(d.a+drift)*rad;
var y=cy+Math.sin(d.a+drift)*rad;
if(x<-10||x>w+10||y<-10||y>h+10)continue;
var alpha=(pal.dark?0.10:0.08)+wave*(pal.dark?0.34:0.26);
var sz=d.size*(0.85+wave*0.55);
ctx.globalAlpha=alpha;
ctx.fillStyle=d.accent?pal.accent:pal.muted;
ctx.beginPath();
ctx.arc(x,y,sz,0,Math.PI*2);
ctx.fill();
}
ctx.globalAlpha=1;
if(!reduceMotion&&!document.hidden)raf=requestAnimationFrame(draw);
}
function start(){
cancelAnimationFrame(raf);
if(reduceMotion){draw(t0);return}
if(!document.hidden)raf=requestAnimationFrame(draw);
}
build();
start();
window.addEventListener('resize',function(){build();if(reduceMotion)draw(t0)});
document.addEventListener('visibilitychange',function(){if(!document.hidden)start()});
})();
