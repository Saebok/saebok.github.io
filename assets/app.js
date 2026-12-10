document.addEventListener('click',event=>{for(const menu of document.querySelectorAll('.language[open]')){if(!menu.contains(event.target))menu.removeAttribute('open')}});
document.addEventListener('keydown',event=>{if(event.key==='Escape')for(const menu of document.querySelectorAll('.language[open]')){menu.removeAttribute('open');menu.querySelector('summary').focus()}});

// One shared, approved video. No generation or AI calls occur in the browser.
(() => {
 const video=document.querySelector('#entrance-video'); if(!video)return;
 const player=document.querySelector('.entrance-player');
 const readings=document.querySelector('#readings');
 const enter=document.querySelector('.enter');
 const direct=document.querySelector('.skip-intro');
 const replay=document.querySelector('[data-replay]');
 const sound=document.querySelector('[data-sound]');
 const status=document.querySelector('.video-status');
 const ko=document.documentElement.lang==='ko';
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let timeout; let run=0; let active=false;
 const text={on:ko?'소리 켜기':'Turn sound on',off:ko?'소리 끄기':'Mute sound',playing:ko?'새복으로 들어가는 중입니다.':'Entering New Luck.',paused:ko?'영상이 일시 정지되었습니다. 다시 보기를 눌러 주세요.':'Video paused. Choose Replay entrance to continue.',failed:ko?'영상을 재생하지 못했어요. 두루마리를 선택해 주세요.':'The video could not play. Please choose a scroll below.'};
 function scrollTo(element){element.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});}
 function stop(){active=false;run++;clearTimeout(timeout);video.pause();}
 function finish(){stop();player.hidden=true;replay.hidden=false;scrollTo(readings);const first=readings.querySelector('.scroll-card');first.focus({preventScroll:true});}
 async function play(event){
  if(event)event.preventDefault();
  if(reduced.matches&&event&&event.currentTarget===enter){finish();return;}
  stop();const token=run;active=true;player.hidden=false;replay.hidden=false;status.textContent=text.playing;
  video.currentTime=0;scrollTo(player);
  // Do not leave a loading video between the visitor and the choices.
  timeout=setTimeout(()=>{if(active){status.textContent=text.failed;finish();}},20000);
  try{await video.play();if(token!==run)video.pause();}catch{if(token===run){status.textContent=text.failed;finish();}}
 }
 enter.addEventListener('click',play);replay.addEventListener('click',play);
 direct.addEventListener('click',()=>{stop();player.hidden=true;replay.hidden=false;});
 document.querySelector('[data-skip]').addEventListener('click',finish);
 sound.addEventListener('click',()=>{video.muted=!video.muted;sound.setAttribute('aria-pressed',String(!video.muted));sound.textContent=video.muted?text.on:text.off;});
 video.addEventListener('ended',finish);
 video.addEventListener('error',()=>{if(active){status.textContent=text.failed;finish();}});
 video.addEventListener('playing',()=>{clearTimeout(timeout);});
 video.addEventListener('waiting',()=>{clearTimeout(timeout);timeout=setTimeout(()=>{if(active)finish();},15000);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&active){stop();status.textContent=text.paused;}});
 window.addEventListener('pagehide',stop);
})();
