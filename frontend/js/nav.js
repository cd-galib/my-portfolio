/* Liquid-glass menu: one glass pill that stretches and glides between pages */
(function(){
var nav=document.querySelector('.links');
if(!nav){try{sessionStorage.removeItem('navidx')}catch(e){}return}
var links=[].slice.call(nav.querySelectorAll('a')),cur=nav.querySelector('[aria-current="page"]');
if(!cur)return;
var ci=links.indexOf(cur),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var pill=document.createElement('span');pill.className='pill';pill.setAttribute('aria-hidden','true');nav.insertBefore(pill,nav.firstChild);
function geo(a){return{x:a.offsetLeft,w:a.offsetWidth,y:a.offsetTop,h:a.offsetHeight}}
function tx(x){return 'translate3d('+x+'px,0,0)'}
function put(g){pill.style.top=g.y+'px';pill.style.height=g.h+'px';pill.style.width=g.w+'px';pill.style.transform=tx(g.x)}
var prev=-1;try{var v=sessionStorage.getItem('navidx');if(v!==null)prev=+v;sessionStorage.setItem('navidx',ci)}catch(e){}
if(nav.scrollWidth>nav.clientWidth)nav.scrollLeft=cur.offsetLeft-(nav.clientWidth-cur.offsetWidth)/2;
var b=geo(cur);put(b);
if(!calm){
if(prev>-1&&prev!==ci&&links[prev]){
var a=geo(links[prev]),x0=Math.min(a.x,b.x),x1=Math.max(a.x+a.w,b.x+b.w);
links[prev].classList.add('hold');cur.classList.add('hold');void nav.offsetWidth;
links[prev].classList.remove('hold');cur.classList.remove('hold');
pill.animate([{transform:tx(a.x),width:a.w+'px'},{transform:tx(x0),width:(x1-x0)+'px',offset:.45},{transform:tx(b.x),width:b.w+'px'}],{duration:760,easing:'cubic-bezier(.4,0,.2,1)'});
}else if(prev===-1){
pill.animate([{opacity:0,transform:tx(b.x+b.w*.2),width:b.w*.6+'px'},{opacity:1,transform:tx(b.x),width:b.w+'px'}],{duration:600,easing:'cubic-bezier(.2,.8,.2,1)'});
}}
function re(){put(geo(cur))}
addEventListener('resize',re);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(re);
if(window.i18n)window.i18n.onChange(function(){requestAnimationFrame(re)});
})();
