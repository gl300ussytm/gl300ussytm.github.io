(function(){
function clean(el){
  var c=el.cloneNode(true);
  c.querySelectorAll('button').forEach(function(b){b.remove();});
  return c.innerText.split('\n').map(function(s){return s.trim();}).filter(Boolean).join('\n');
}
function copyText(t){
  function done(){alert('कॉपी हो गया ✅ अब Notes या WhatsApp में चिपका सकते हैं');}
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(t).then(done).catch(function(){fallback();});
  }else fallback();
  function fallback(){
    var a=document.createElement('textarea');
    a.value=t;document.body.appendChild(a);a.select();
    document.execCommand('copy');a.remove();done();
  }
}
function cards(){
  var all=[].slice.call(document.querySelectorAll('div,li,tr')).filter(function(el){
    if(!el.offsetParent)return false;
    var t=el.innerText||'';
    if(t.length>350)return false;
    return (t.indexOf('ID:')>-1&&t.indexOf('लीडर:')>-1)||t.indexOf('नीचे Left')>-1;
  });
  all.sort(function(a,b){return a.innerText.length-b.innerText.length;});
  var out=[];
  all.forEach(function(el){
    var bad=out.some(function(x){return x.contains(el)||el.contains(x);});
    if(!bad)out.push(el);
  });
  return out;
}
function add(){
  var list=cards();
  list.forEach(function(el){
    if(el.dataset.copyBtn)return;
    el.dataset.copyBtn='1';
    var b=document.createElement('button');
    b.type='button';b.textContent='📋 कॉपी';
    b.style.cssText='margin:6px 0;padding:7px 14px;border:0;border-radius:8px;background:#0b5ed7;color:#fff;font-size:14px';
    b.onclick=function(e){e.stopPropagation();copyText(clean(el));};
    el.appendChild(b);
  });
  var old=document.getElementById('copyAllBtn');
  if(list.length&&!old){
    var a=document.createElement('button');
    a.id='copyAllBtn';a.type='button';a.textContent='📋 सभी कॉपी';
    a.style.cssText='position:fixed;right:14px;bottom:86px;z-index:9999;padding:12px 16px;border:0;border-radius:24px;background:#198754;color:#fff;font-size:15px;box-shadow:0 2px 8px rgba(0,0,0,.3)';
    a.onclick=function(){
      var t=cards().map(function(el,i){return (i+1)+'. '+clean(el);}).join('\n\n');
      copyText(t);
    };
    document.body.appendChild(a);
  }
  if(!list.length&&old)old.remove();
}
new MutationObserver(function(){setTimeout(add,300);}).observe(document.body,{childList:true,subtree:true});
setInterval(add,1500);add();
})();
