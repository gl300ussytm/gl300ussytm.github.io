(function(){
function cardOf(b){let e=b;for(let i=0;i<6&&e.parentElement;i++){e=e.parentElement;if(e.innerText&&e.innerText.length>20)return e;}return b.parentElement;}
function keyOf(c){return 'edit_'+location.pathname+'_'+(c.innerText||'').trim().split('\n')[0];}
function add(){
document.querySelectorAll('button').forEach(function(b){
if(!b.innerText.includes('कॉपी')||b.dataset.editAdded)return;
b.dataset.editAdded=1;
let c=cardOf(b),k=keyOf(c),saved=localStorage.getItem(k);
if(saved)c.innerHTML=saved;
let eb=document.createElement('button');
eb.innerText='✏️ एडिट';
eb.style.cssText='margin-left:6px;padding:6px 10px;border-radius:8px;border:1px solid #999;background:#fff3cd;font-weight:bold';
eb.onclick=function(){
if(c.isContentEditable){c.contentEditable=false;eb.innerText='✏️ एडिट';let clone=c.cloneNode(true);clone.querySelectorAll('button').forEach(x=>{if(x.innerText.includes('एडिट')||x.innerText.includes('सेव'))x.remove();});localStorage.setItem(k,clone.innerHTML);alert('सेव हो गया ✅');}
else{c.contentEditable=true;c.focus();eb.innerText='💾 सेव';alert('अब जो बदलना है उस पर दबाकर बदलिए, फिर 💾 सेव दबाइए।');}
};
let copyBtn=[...c.querySelectorAll('button')].find(x=>x.innerText.includes('कॉपी'));
if(copyBtn)copyBtn.after(eb);else c.appendChild(eb);
});
}
new MutationObserver(add).observe(document.body,{childList:true,subtree:true});
add();
})();
