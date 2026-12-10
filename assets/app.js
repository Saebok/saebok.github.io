document.addEventListener('click',event=>{for(const menu of document.querySelectorAll('.language[open]')){if(!menu.contains(event.target))menu.removeAttribute('open')}});
document.addEventListener('keydown',event=>{if(event.key==='Escape')for(const menu of document.querySelectorAll('.language[open]')){menu.removeAttribute('open');menu.querySelector('summary').focus()}});

(() => {
 const video=document.querySelector('#entrance-video');if(!video)return;
 const player=document.querySelector('.entrance-player');
 const replay=document.querySelector('[data-replay]'),skip=document.querySelector('[data-skip]');
 const sound=document.querySelector('[data-sound]'),start=document.querySelector('[data-start]');
 const status=document.querySelector('.video-status'),reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const background=[...document.querySelectorAll('body>header,body>main,body>footer,body>.skip')];
 const ko=document.documentElement.lang==='ko';
 const text={on:ko?'소리 켜기':'Turn sound on',off:ko?'소리 끄기':'Mute sound',playing:ko?'새복으로 들어가는 중입니다.':'Entering New Luck.',tap:ko?'소리와 함께 시작하려면 눌러 주세요.':'Tap to begin the entrance with sound.'};
 let active=false,leaving=false,run=0,timer,fadeTimer,returnFocus;
 function syncSound(){sound.textContent=video.muted?text.on:text.off;sound.setAttribute('aria-pressed',String(!video.muted));start.textContent=video.muted?(ko?'소리 없이 입장하기 ▷':'Enter without sound ▷'):(ko?'소리와 함께 입장하기 ▷':'Tap to enter with sound ▷');}
 function complete(){player.hidden=true;player.classList.remove('is-blooming');leaving=false;document.body.classList.remove('intro-open');background.forEach(el=>el.inert=false);replay.hidden=false;(returnFocus||document.querySelector('.enter')).focus({preventScroll:true});}
 function reveal(immediate=false){
  if(player.hidden)return;
  if(leaving&&!immediate)return;
  active=false;run++;clearTimeout(timer);clearTimeout(fadeTimer);video.pause();start.hidden=true;
  if(immediate||reduced.matches){complete();return;}
  leaving=true;player.classList.add('is-blooming');fadeTimer=setTimeout(complete,1450);
 }
 async function attempt(token){
  clearTimeout(timer);timer=setTimeout(()=>{if(active)reveal();},15000);
  try{await video.play();if(token!==run){video.pause();return;}start.hidden=true;status.textContent=text.playing;}
  catch(error){if(token!==run)return;clearTimeout(timer);if(error.name==='NotAllowedError'){start.hidden=false;status.textContent=text.tap;start.focus({preventScroll:true});}else reveal();}
 }
 function play(){
  clearTimeout(fadeTimer);clearTimeout(timer);const token=++run;active=true;leaving=false;
  returnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;if(returnFocus===document.body)returnFocus=null;
  background.forEach(el=>el.inert=true);player.hidden=false;player.classList.remove('is-blooming');document.body.classList.add('intro-open');
  video.muted=false;syncSound();start.hidden=true;status.textContent=text.playing;video.currentTime=0;skip.focus({preventScroll:true});attempt(token);
 }
 replay.addEventListener('click',play);start.addEventListener('click',()=>attempt(run));skip.addEventListener('click',()=>reveal());
 sound.addEventListener('click',()=>{video.muted=!video.muted;syncSound();if(!start.hidden&&video.muted)attempt(run);});
 video.addEventListener('ended',()=>reveal());video.addEventListener('error',()=>reveal());
 video.addEventListener('playing',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(active)reveal();},Math.max(12000,(video.duration||8)*1000+4000));});
 player.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();reveal();}if(event.key==='Tab'){const controls=[start,sound,skip].filter(el=>!el.hidden),first=controls[0],last=controls[controls.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&(active||leaving))reveal(true);});window.addEventListener('pagehide',()=>{if(active||leaving)reveal(true);});
 if(reduced.matches||window.location.hash){replay.hidden=false;}else play();
})();
