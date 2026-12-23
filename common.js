const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
let lang='en';
const t=(en,fr)=>lang==='fr'?fr:en;
const menu=$('#menu'),nav=$('nav'),choices=$('#choices'),language=$('#language');
function toggleNav(open){nav.classList.toggle('show',open);menu.setAttribute('aria-expanded',open)}
function toggleLang(open){choices.hidden=!open;language.setAttribute('aria-expanded',open)}
nav.append($('.contactBtn').cloneNode(true));
$$('[data-fr]').forEach(el=>el.dataset.en=el.textContent);
function changeLanguage(value){
 lang=value;document.documentElement.lang=lang;
 if(location.protocol.startsWith('http') && requestedLang && location.search){
   const here=new URL(location.href);here.searchParams.set('lang',lang);history.replaceState(null,'',here);
 }
 $('#language span').textContent=lang.toUpperCase();
 $$('[data-fr]').forEach(el=>el.textContent=el.dataset[lang]);
 $$('#choices button').forEach(el=>el.setAttribute('aria-pressed',el.lang===lang));
 for(const a of $$('a[href*="contact.html"],a[href*="index.html"]')){
  const next=new URL(a.href); next.searchParams.set('lang',lang);a.href=next.href;
 }
 document.dispatchEvent(new Event('languagechange'));
 try{localStorage.setItem('loowz-lang',lang)}catch{}
}
let initial='en';try{if(localStorage.getItem('loowz-lang')==='fr')initial='fr'}catch{}
const requestedLang=new URLSearchParams(location.search).get('lang');
changeLanguage(['fr','en'].includes(requestedLang)?requestedLang:initial);
document.addEventListener('click',e=>{
 const el=e.target;

 if(el.closest('#choices button')){changeLanguage(el.lang);language.focus()}
 toggleNav(!!el.closest('#menu')&&!nav.classList.contains('show'));
 toggleLang(!!el.closest('#language')&&choices.hidden);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggleNav(false);toggleLang(false)}});
