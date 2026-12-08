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
