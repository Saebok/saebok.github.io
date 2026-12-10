// Site-hosted licensed music. No external player, cookies, or paid service.
(() => {
 const audio=new Audio(new URL('media/joseon-temple-audionary.m4a',document.currentScript.src));
 audio.hidden=true;audio.setAttribute('aria-hidden','true');audio.id='background-music';document.body.append(audio);
 audio.loop=true;audio.preload='metadata';audio.volume=.18;
 let wanted=!(window.SaebokSound?.muted),blocked=false,playing=false,musicFailed=false;
 const ko=()=>document.documentElement.lang==='ko';
 const button=document.createElement('button');button.type='button';button.className='background-music-toggle sound-toggle';
 const credit=document.createElement('a');credit.className='music-credit';credit.href='https://www.youtube.com/@Audionary_Music';credit.target='_blank';credit.rel='noopener noreferrer';credit.textContent='Music: Joseon Temple · Audionary';
 document.querySelector('footer')?.append(credit);document.body.append(button);
 function sync(){const on=musicFailed?!window.SaebokSound?.muted:playing&&!audio.paused;button.textContent=on?'🔊':'🔇';button.setAttribute('aria-pressed',String(on));const label=ko()?(on?'소리 끄기':'소리 켜기'):(on?'Mute sound':'Turn sound on');button.setAttribute('aria-label',label);button.title=label;}
 function gated(){return document.hidden||document.body.classList.contains('intro-open')||document.body.classList.contains('result-video-open');}
 async function update(){button.hidden=gated();if(!wanted||gated()){audio.pause();playing=false;sync();return;}if(musicFailed){sync();return;}try{await audio.play();if(!wanted||gated()){audio.pause();playing=false;}else playing=true;blocked=false;}catch{playing=false;blocked=true;}sync();}
 button.addEventListener('click',()=>{wanted=musicFailed?Boolean(window.SaebokSound?.muted):!(playing&&!audio.paused);window.SaebokSound?.setMuted(!wanted);update();});
 document.addEventListener('saebok:mute-change',()=>{wanted=!window.SaebokSound.muted;update();});
 document.addEventListener('saebok:brand-sound',event=>{audio.volume=event.detail.playing ? .055 : .18;});
 audio.addEventListener('error',()=>{playing=false;musicFailed=true;sync();});
 // A gesture can unlock playback when audible autoplay was blocked by the browser.
 document.addEventListener('pointerdown',e=>{if(e.target!==button&&wanted&&blocked&&!gated())update();});
 document.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)&&e.target!==button&&wanted&&blocked&&!gated())update();});
 document.addEventListener('visibilitychange',update);
 new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['class']});
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 window.addEventListener('pagehide',()=>audio.pause());sync();update();
})();
