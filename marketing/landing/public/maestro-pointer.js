(function(){
if(window.self===window.top)return;
var SECT="[data-name],section,header,footer,nav,main";
var FINE="a,button,h1,h2,h3,h4,h5,h6,p,li,img,svg,picture,input,textarea,select,label,blockquote,figure,video";
var on=false,cur=null,label=null,chain=[],idx=0;
function txt(el){var t=(el.innerText||el.alt||el.value||el.getAttribute("aria-label")||"").trim().replace(/\s+/g," ");return t.length>40?t.slice(0,40)+"…":t;}
function kind(el){var tg=el.tagName.toLowerCase();
if(tg==="img"||tg==="svg"||tg==="picture"||tg==="figure"||tg==="video")return "visuel";
if(tg==="a")return "lien";
if(tg==="button"||(tg==="input"&&(el.type==="submit"||el.type==="button")))return "bouton";
if(/^h[1-6]$/.test(tg))return "titre";
if(tg==="p"||tg==="blockquote")return "texte";
if(tg==="li")return "élément de liste";
if(tg==="input"||tg==="textarea"||tg==="select"||tg==="label")return "champ";
return tg;}
function sectName(el){return el.getAttribute("data-name")||el.id||el.tagName.toLowerCase();}
function nameOf(el){
if(el.matches(SECT))return sectName(el);
var s=el.closest(SECT),parts=[];
if(s&&s!==el)parts.push(sectName(s));
if(el.matches(FINE)){var d=kind(el),x=txt(el);parts.push(x?d+" « "+x+" »":d);}
else{var b=txt(el);parts.push(b?"bloc « "+b+" »":"bloc");}
return parts.join(" › ")||el.tagName.toLowerCase();}
function chainOf(t){
if(!t||!t.closest)return[];
var start=t.closest(FINE)||t.closest(SECT);
if(!start)return[];
var s=t.closest(SECT),arr=[start],last=start.getBoundingClientRect(),p=start.parentElement;
while(p&&p!==document.body&&p!==document.documentElement){
if(p===s){arr.push(p);break;}
var r=p.getBoundingClientRect();
if(r.width-last.width>24||r.height-last.height>24){arr.push(p);last=r;}
p=p.parentElement;}
return arr;}
function ensureLabel(){if(!label){label=document.createElement("div");label.style.cssText="position:fixed;z-index:99999;background:hsl(39 75% 31%);color:#fff;font:12px 'Instrument Sans',-apple-system,sans-serif;padding:2px 8px;border-radius:9999px;pointer-events:none;display:none;max-width:60vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";document.body.appendChild(label);}}
function setCur(el,e){
if(cur&&cur!==el){cur.style.outline="";cur.style.outlineOffset="";cur.style.cursor="";}
cur=el;
if(el){el.style.outline="2px solid hsl(39 75% 31%)";el.style.outlineOffset="-2px";el.style.cursor="crosshair";ensureLabel();
label.textContent=nameOf(el)+(idx<chain.length-1?"  ⌥":"");label.style.display="block";
if(e){label.style.left=(e.clientX+12)+"px";label.style.top=(e.clientY+14)+"px";}}
else if(label){label.style.display="none";}}
function clearCur(){setCur(null);chain=[];idx=0;}
function up(){if(!on||chain.length<2)return;idx=(idx+1)%chain.length;setCur(chain[idx]);}
window.addEventListener("message",function(e){var d=e.data||{};
if(d.type==="maestro-pointer"){on=!!d.on;if(on){ensureLabel();}else{clearCur();}}
else if(d.type==="maestro-pointer-up"){up();}});
document.addEventListener("keydown",function(e){if(on&&e.key==="Alt"){e.preventDefault();up();}});
document.addEventListener("mousemove",function(e){
if(!on)return;
var c=chainOf(e.target);
if(c[0]!==chain[0]){chain=c;idx=0;}
setCur(chain[idx]||null,e);
});
document.addEventListener("click",function(e){
if(!on)return;
e.preventDefault();e.stopPropagation();
if(cur){parent.postMessage({type:"maestro-section",name:nameOf(cur)},"*");}
},true);
})();