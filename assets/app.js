document.addEventListener('click',event=>{for(const menu of document.querySelectorAll('.language[open]')){if(!menu.contains(event.target))menu.removeAttribute('open')}});
document.addEventListener('keydown',event=>{if(event.key==='Escape')for(const menu of document.querySelectorAll('.language[open]')){menu.removeAttribute('open');menu.querySelector('summary').focus()}});

(() => {
 const video=document.querySelector('#entrance-video');if(!video)return;
 const player=document.querySelector('.entrance-player');
 const replay=document.querySelector('[data-replay]');
 const skip=document.querySelector('[data-skip]');
 const sound=document.querySelector('[data-sound]');
 const status=document.querySelector('.video-status');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const background=[...document.querySelectorAll('body>header,body>main,body>footer,body>.skip')];
 const ko=document.documentElement.lang==='ko';
 const text={on:ko?'소리 켜기':'Turn sound on',off:ko?'소리 끄기':'Mute sound',playing:ko?'새복으로 들어가는 중입니다.':'Entering New Luck.'};
 let active=false,run=0,timer,fadeTimer,returnFocus;
 function reveal(immediate=false){
  if(!active&&player.hidden)return;
  active=false;run++;clearTimeout(timer);video.pause();player.classList.add('is-leaving');
  const complete=()=>{player.hidden=true;player.classList.remove('is-leaving');document.body.classList.remove('intro-open');background.forEach(el=>el.inert=false);replay.hidden=false;(returnFocus||document.querySelector('.enter')).focus({preventScroll:true});};
  clearTimeout(fadeTimer);if(immediate||reduced.matches)complete();else fadeTimer=setTimeout(complete,650);
 }
 async function play(){
  clearTimeout(fadeTimer);clearTimeout(timer);const token=++run;active=true;
  returnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;
  if(returnFocus===document.body)returnFocus=null;
  background.forEach(el=>el.inert=true);player.hidden=false;player.classList.remove('is-leaving');document.body.classList.add('intro-open');
  video.muted=true;sound.textContent=text.on;sound.setAttribute('aria-pressed','false');status.textContent=text.playing;
  video.currentTime=0;skip.focus({preventScroll:true});
  timer=setTimeout(()=>{if(active)reveal();},15000);
  try{await video.play();if(token!==run)video.pause();}catch{if(token===run)reveal();}
 }
 replay.addEventListener('click',play);skip.addEventListener('click',()=>reveal());
 sound.addEventListener('click',()=>{video.muted=!video.muted;sound.setAttribute('aria-pressed',String(!video.muted));sound.textContent=video.muted?text.on:text.off;});
 video.addEventListener('ended',()=>reveal());video.addEventListener('error',()=>reveal());
 video.addEventListener('playing',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(active)reveal();},Math.max(12000,(video.duration||8)*1000+4000));});
 player.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();reveal();}if(event.key==='Tab'){const first=sound,last=skip;if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)reveal(true);});
 window.addEventListener('pagehide',()=>{if(active)reveal(true);});
 // Autoplay must be muted. Playback failure always reveals the usable website.
 if(reduced.matches||window.location.hash){replay.hidden=false;}else play();
})();
