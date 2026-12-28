(() => {
'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const menu = $('#menu');
function toggleMenu(open){
  menu.setAttribute('aria-expanded', String(open));
  $('#navigation').classList.toggle('open',open);
}
menu.onclick=()=>toggleMenu(!$('#navigation').classList.contains('open'));
document.addEventListener('click', e => {
  if(!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('#navigation').classList.contains('open')){
    toggleMenu(false);
    menu.focus();
  }
});
const navLinks=all('nav a');
const sections=navLinks.map(link=>$(link.hash));
function updateNav(){
  const offset=$('.top').offsetHeight+window.innerHeight*.18;
  const section=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2?sections.at(-1):sections.filter(s=>s.getBoundingClientRect().top<=offset).pop();
  navLinks.forEach((a,i)=>{
    if(section===sections[i]) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',updateNav,{passive:true});
window.addEventListener('resize',updateNav);


const title=document.title;
const labels=all('[data-zh]').map(el=>[el,el.textContent]);
const names=all('[data-label-zh]').map(el=>[el,el.getAttribute('aria-label')]);
let zh=false;
$('#language').onclick=()=>{
 const active=sections.filter(s=>s.getBoundingClientRect().top<=$('.top').offsetHeight+3).pop();
 const top=active?.getBoundingClientRect().top;
 zh=!zh;document.documentElement.lang=zh?'zh-CN':'en';
 $('#language span').textContent=zh?'English':'中文';$('#language span').lang=zh?'en':'zh-CN';
 document.title=zh?$('h1').textContent+' — '+$('.subtitle').dataset.zh:title;
 labels.forEach(([el,en])=>el.textContent=zh?el.dataset.zh:en);
 names.forEach(([el,en])=>el.setAttribute('aria-label',zh?el.dataset.labelZh:en));


 document.dispatchEvent(new Event('researchlanguage'));
 if(active)scrollBy({top:active.getBoundingClientRect().top-top,behavior:'instant'});
 updateNav();
};
updateNav();
window.addEventListener('load',updateNav);
})();
