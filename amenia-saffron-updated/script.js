const html=document.documentElement;
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰";});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="☰";}));
const original=new Map(),enTitle=document.title;
document.querySelectorAll("[data-i18n]").forEach(el=>original.set(el,el.innerHTML));
function setLanguage(lang){
 const fa=lang==="fa";html.lang=fa?"fa":"en";html.dir=fa?"rtl":"ltr";document.body.classList.toggle("persian",fa);
 document.querySelectorAll(".lang").forEach(b=>{const active=b.dataset.lang===lang;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(fa&&window.AMENIA_FA[key]!==undefined)el.innerHTML=window.AMENIA_FA[key];else el.innerHTML=original.get(el);});
 document.querySelectorAll(".faq-list summary").forEach(s=>{if(!s.querySelector("span"))s.insertAdjacentHTML("beforeend","<span>+</span>");});
 if(window.AMENIA_FA)document.title=fa?"امنیا | طلای سرخ ایران":enTitle;
 if(window.AMENIA_FA)try{localStorage.setItem("amenia-language",lang)}catch(e){}
}
document.querySelectorAll(".lang").forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.lang)));
document.querySelectorAll(".faq-list details").forEach(d=>{const s=d.querySelector("summary");if(!s.querySelector("span"))s.insertAdjacentHTML("beforeend","<span>+</span>");d.addEventListener("toggle",()=>{const mark=s.querySelector("span");if(mark)mark.textContent=d.open?"−":"+";});});
document.getElementById("year").textContent=new Date().getFullYear();
let preferred="en";try{preferred=localStorage.getItem("amenia-language")||"en"}catch(e){}setLanguage(window.AMENIA_FA?preferred:"en");

// Close the Telegram account picker after a choice or an outside click.
const messageMenu=document.querySelector('.message-menu');
if(messageMenu){messageMenu.querySelectorAll('.message-options a').forEach(link=>link.addEventListener('click',()=>messageMenu.removeAttribute('open')));document.addEventListener('click',event=>{if(!messageMenu.contains(event.target))messageMenu.removeAttribute('open');});}
