(function(){
var i=document.querySelector('.photo img');if(!i)return;
function drop(){i.remove()}
i.addEventListener('error',drop);
if(i.complete&&!i.naturalWidth)drop();
})();
