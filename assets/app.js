document.addEventListener('click',event=>{for(const menu of document.querySelectorAll('.language[open]')){if(!menu.contains(event.target))menu.removeAttribute('open')}});
document.addEventListener('keydown',event=>{if(event.key==='Escape')for(const menu of document.querySelectorAll('.language[open]')){menu.removeAttribute('open');menu.querySelector('summary').focus()}});

(() => {
 const video=document.querySelector('#entrance-video');if(!video)return;
 const player=document.querySelector('.entrance-player');
 const replay=document.querySelector('[data-replay]'),skip=document.querySelector('[data-skip]');
 const sound=document.querySelector('[data-sound]');
 const status=document.querySelector('.video-status'),reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const background=[...document.querySelectorAll('body>header,body>main,body>footer,body>.skip')];
 const ko=document.documentElement.lang==='ko';
 const text={on:ko?'소리 켜기':'Turn sound on',off:ko?'소리 끄기':'Mute sound',playing:ko?'새복으로 들어가는 중입니다.':'Entering New Luck.',silent:ko?'자동 재생 중입니다. 소리 켜기로 사운드를 들을 수 있어요.':'Playing automatically. Turn sound on to hear the entrance.'};
 let active=false,leaving=false,run=0,timer,fadeTimer,returnFocus,resetToTop=false;
 function syncSound(){sound.textContent=video.muted?text.on:text.off;sound.setAttribute('aria-pressed',String(!video.muted));}
 function top(){window.scrollTo({top:0,left:0,behavior:'instant'});}
 function complete(){
  player.hidden=true;player.classList.remove('is-blooming');leaving=false;document.body.classList.remove('intro-open');background.forEach(el=>el.inert=false);replay.hidden=false;
  if(resetToTop){const heading=document.querySelector('.hero h1');heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});top();requestAnimationFrame(top);}
  else (returnFocus||document.querySelector('.enter')).focus({preventScroll:true});
 }
 function reveal(immediate=false){
  if(player.hidden)return;
  if(leaving&&!immediate)return;
  active=false;run++;clearTimeout(timer);clearTimeout(fadeTimer);video.pause();
  if(immediate||reduced.matches){complete();return;}
  leaving=true;player.classList.add('is-blooming');fadeTimer=setTimeout(complete,1450);
 }
 async function attempt(token){
  clearTimeout(timer);timer=setTimeout(()=>{if(active)reveal();},15000);
  try{await video.play();if(token!==run){video.pause();return;}status.textContent=video.muted?text.silent:text.playing;}
  catch(error){
   if(token!==run)return;
   if(error.name==='NotAllowedError'&&!video.muted){
    // Audible autoplay cannot be forced: continue automatically without sound.
    video.muted=true;syncSound();
    try{await video.play();if(token!==run){video.pause();return;}status.textContent=text.silent;}
    catch{if(token===run)reveal();}
   }else reveal();
  }
 }
 function play(initial=false){
  clearTimeout(fadeTimer);clearTimeout(timer);const token=++run;active=true;leaving=false;resetToTop=initial;if(initial)top();
  returnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;if(returnFocus===document.body)returnFocus=null;
  background.forEach(el=>el.inert=true);player.hidden=false;player.classList.remove('is-blooming');document.body.classList.add('intro-open');
  video.muted=false;syncSound();status.textContent=text.playing;video.currentTime=0;skip.focus({preventScroll:true});attempt(token);
 }
 replay.addEventListener('click',()=>play(false));skip.addEventListener('click',()=>reveal());
 sound.addEventListener('click',()=>{video.muted=!video.muted;syncSound();if(active)attempt(run);});
 video.addEventListener('ended',()=>reveal());video.addEventListener('error',()=>reveal());
 video.addEventListener('playing',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(active)reveal();},Math.max(12000,(video.duration||8)*1000+4000));});
 player.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();reveal();}if(event.key==='Tab'){const controls=[sound,skip],first=controls[0],last=controls[controls.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&(active||leaving))reveal(true);});window.addEventListener('pagehide',()=>{if(active||leaving)reveal(true);});
 window.addEventListener('load',()=>{if(active&&resetToTop)top();});
 if(reduced.matches||window.location.hash){replay.hidden=false;}else play(true);
})();
