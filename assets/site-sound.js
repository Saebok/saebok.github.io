// The approved Soft 새복 clip plays ONLY at the entrance-logo reveal, never on clicks.
(() => {
 const pref='saebok.sound.muted';
 const read=()=>{try{return sessionStorage.getItem(pref);}catch{return null;}};
 const write=value=>{try{sessionStorage.setItem(pref,value?'1':'0');sessionStorage.removeItem('saebok.sound.click');}catch{}};
 let muted=read()==='1',run=0,revealing=false;write(muted);
 const audio=new Audio(new URL('media/saebok-soft-whisper.wav',document.currentScript.src));
 audio.id='saebok-click-sound';audio.hidden=true;audio.preload='auto';audio.volume=.80;audio.setAttribute('aria-hidden','true');document.body.append(audio);
 const gated=()=>document.hidden||(document.body.classList.contains('intro-open')&&!revealing)||document.body.classList.contains('result-video-open');
 const duck=playing=>document.dispatchEvent(new CustomEvent('saebok:brand-sound',{detail:{playing}}));
 function stop(){run++;audio.pause();audio.currentTime=0;duck(false);}
 async function play(options={}){revealing=Boolean(options.entranceReveal&&document.querySelector('.entrance-player.is-blooming'));if(muted||gated())return;const token=++run;audio.pause();audio.currentTime=0;duck(true);try{await audio.play();}catch{if(token===run)duck(false);}}
 window.SaebokSound={get muted(){return muted;},playBrand(options){play(options);},setMuted(value){const next=Boolean(value);write(next);if(muted===next)return;muted=next;if(muted)stop();document.dispatchEvent(new CustomEvent('saebok:mute-change',{detail:{muted}}));}};
 audio.addEventListener('ended',()=>duck(false));audio.addEventListener('error',()=>duck(false));
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 new MutationObserver(()=>{if(gated())stop();}).observe(document.body,{attributes:true,attributeFilter:['class']});
 window.addEventListener('pagehide',stop);
})();
