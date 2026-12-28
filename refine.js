// The local five-page bundle also works when opened directly from disk.
if(location.protocol==='file:'){
 for(const a of document.querySelectorAll('a[href^="../"]')) {
   if(a.pathname.endsWith('/'))a.pathname+='index.html';
 }
}
(()=>{
 const q=new URLSearchParams(location.search);
 const root=document.documentElement;
 const picker=document.getElementById('language');
 const home=!!document.querySelector('#experience');
 let pref=q.get('lang');
 if(!pref && !home){try{pref=localStorage.getItem('jy.site.lang')}catch{}}
 if(pref && (pref.startsWith('zh')!==root.lang.startsWith('zh'))) picker.click();
 if(!home)picker.addEventListener('click',()=>{
   try{localStorage.setItem('jy.site.lang',root.lang)}catch{}
 });
})();

(()=>{
 const view=document.getElementById('tracking');
 const play=document.querySelector('.play-film');
 const frames=[...document.querySelectorAll('.film-cell')];
 const movie=document.getElementById('video-sample'), lake=document.getElementById('image-sample');
 const tabs=[document.getElementById('watch-car'),document.getElementById('see-yacht')];
 let current=0, timer;
 function label(){
   const zh=document.documentElement.lang==='zh-CN';
   const text=timer?(zh?'暂停':'Pause'):(zh?'播放三个关键帧':'Play three keyframes');
   play.setAttribute('aria-label',text);play.title=text;
   play.classList.toggle('playing',!!timer);
 }
 function stop(){clearInterval(timer);timer=null;label()}
 function display(i){
   current=i;
   frames.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
   view.style.setProperty('--shift',i*50+'%');
   document.querySelector('.frame-counter').textContent='0'+(i+1)+' / 03';
 }
 frames.forEach((b,i)=>b.onclick=()=>{stop();display(i)});
 tabs.forEach((b,i)=>b.onclick=()=>{
   stop();
   movie.hidden=!!i;lake.hidden=!i;
   tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
 });
 play.onclick=()=>{
    if(timer)return stop();
    if(current===2)display(0);
    timer=setInterval(()=>{display(current+1);if(current===2)stop()},950);label();
 };
 document.addEventListener('researchlanguage',label);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 label();
})();
