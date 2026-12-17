(function(){
var cf=document.getElementById('cf');if(!cf)return;
var API=((window.PORTFOLIO_CONFIG&&window.PORTFOLIO_CONFIG.API_BASE)||'').replace(/\/$/,'');
var el=cf.elements,btn=cf.querySelector('button[type=submit]'),st=document.getElementById('cs');
var rules={name:function(v){return v?'':'c.e.name'},
email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?'':'c.e.email'},
message:function(v){return v.length<10?'c.e.message':''}};
/* data-i18n is set so the text follows the language switch */
function say(node,key){if(key){node.setAttribute('data-i18n',key);node.textContent=window.i18n.t(key)}else{node.removeAttribute('data-i18n');node.textContent=''}}
function status(key,type){say(st,key);st.className='status'+(type?' '+type:'')}
function check(n){var key=rules[n](el[n].value.trim()),e=document.getElementById('e-'+n);say(e,key);e.hidden=!key;el[n].setAttribute('aria-invalid',!!key);return !key}
cf.addEventListener('input',function(e){var n=e.target.name;status('');if(rules[n]&&e.target.getAttribute('aria-invalid')==='true')check(n)});
cf.addEventListener('submit',function(e){e.preventDefault();
var bad=Object.keys(rules).filter(function(n){return !check(n)});
if(bad.length){status('c.invalid','fail');el[bad[0]].focus();return}
btn.disabled=true;status('c.sending');
var ac=new AbortController(),timer=setTimeout(function(){ac.abort()},10000);
fetch(API+'/api/contact',{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({name:el.name.value,email:el.email.value.trim(),message:el.message.value,website:el.website.value})})
.then(function(r){if(!r.ok)throw r.status;return r.json()})
.then(function(d){if(!d.ok)throw 0;cf.reset();status('c.ok','ok')})
.catch(function(code){status(code===429?'c.limit':code===400?'c.rejected':'c.down','fail')})
.finally(function(){clearTimeout(timer);btn.disabled=false})});
})();
