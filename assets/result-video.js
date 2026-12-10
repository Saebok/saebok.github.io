// A local, language-matched video step. No skip control or third-party player.
(() => {
 const assetBase=new URL('.',document.currentScript.src);
 if(['localhost','127.0.0.1'].includes(assetBase.hostname)&&assetBase.port==='8000')assetBase.port='8001';
 let active=false;
 window.SaebokResultVideo={play(options={}){
  let ko=(options.language||document.documentElement.lang)==='ko';
  if(active)return Promise.reject(new Error('Video already active'));
  active=true;
  return new Promise(resolve=>{
   const dialog=document.createElement('dialog');dialog.className='result-video-dialog';dialog.setAttribute('aria-labelledby','result-video-heading');
   const shell=document.createElement('div');shell.className='result-video-shell';
   const heading=document.createElement('h2');heading.id='result-video-heading';heading.textContent=ko?'잠시 후, 당신의 이야기가 열립니다.':'Your story will appear after this video.';
   const label=document.createElement('p');label.className='eyebrow';label.textContent=ko?'장비천국 · 30초 소개 영상':'JANGBI CHEONGUK · 30-SECOND INTRODUCTION';
   const video=document.createElement('video');video.id='result-gate-video';video.muted=Boolean(window.SaebokSound?.muted);video.playsInline=true;video.preload='auto';video.controls=false;video.disablePictureInPicture=true;video.disableRemotePlayback=true;video.setAttribute('controlslist','nodownload noremoteplayback noplaybackrate');video.setAttribute('aria-label',ko?'장비천국 한국어 소개 영상':'Jangbi Cheonguk English introduction');video.src=new URL('media/jangbi-cheonguk-'+(ko?'ko':'en')+'-30s.mp4',assetBase).href;
   const status=document.createElement('p');status.className='result-video-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
   const controls=document.createElement('div');controls.className='result-video-actions';
   const start=document.createElement('button');start.type='button';start.hidden=true;start.textContent=ko?'영상 재생':'Play video';
   const sound=document.createElement('button');sound.type='button';
   const progress=document.createElement('progress');progress.max=30;progress.value=0;progress.setAttribute('aria-label',ko?'영상 재생 진행률':'Video playback progress');
   function syncSound(){const label=video.muted?(ko?'소리 켜기':'Turn sound on'):(ko?'소리 끄기':'Mute sound');sound.textContent=video.muted?'🔇':'🔊';sound.setAttribute('aria-label',label);sound.title=label;sound.classList.add('sound-toggle');sound.setAttribute('aria-pressed',String(!video.muted));}
   let furthest=0,finished=false,failed=false,mediaRun=0;
   function loading(){status.textContent=ko?'영상을 불러오고 있습니다…':'Loading video…';}
   async function play(){
    if(document.hidden||finished)return;
    const token=mediaRun;start.hidden=true;loading();
    try{await video.play();}
    catch(error){
     if(token!==mediaRun||finished)return;
     if(error.name==='NotAllowedError'&&!video.muted){video.muted=true;syncSound();try{await video.play();return;}catch{}}
     start.hidden=false;status.textContent=ko?'재생 버튼을 눌러 영상을 시작해 주세요.':'Press Play video to begin.';
    }
   }
   video.addEventListener('playing',()=>{failed=false;start.hidden=true;status.textContent=ko?'영상이 끝나면 결과가 표시됩니다.':'Your result will appear when the video finishes.';});
   video.addEventListener('waiting',loading);
   video.addEventListener('timeupdate',()=>{if(!video.seeking)furthest=Math.max(furthest,video.currentTime);progress.value=video.currentTime;});
   video.addEventListener('seeking',()=>{if(video.currentTime>furthest+.75)video.currentTime=furthest;});
   video.addEventListener('ratechange',()=>{if(video.playbackRate!==1)video.playbackRate=1;});
   video.addEventListener('error',()=>{if(finished)return;failed=true;start.hidden=false;start.textContent=ko?'영상 다시 불러오기':'Retry video';status.textContent=ko?'영상을 불러오지 못했습니다. 연결을 확인하고 다시 시도해 주세요.':'The video could not load. Check the connection and retry.';});
   function visibility(){if(document.hidden)video.pause();else if(!failed)play();}
   document.addEventListener('visibilitychange',visibility);
   dialog.addEventListener('cancel',event=>event.preventDefault());
   start.addEventListener('click',()=>{if(failed){video.load();start.textContent=ko?'영상 재생':'Play video';}play();});
   sound.addEventListener('click',()=>{video.muted=!video.muted;window.SaebokSound?.setMuted(video.muted);syncSound();if(video.paused&&!failed)play();});
   video.addEventListener('ended',()=>{
    if(finished||!Number.isFinite(video.duration)||video.currentTime<video.duration-.25)return;
    finished=true;document.removeEventListener('visibilitychange',visibility);video.pause();video.removeAttribute('src');video.load();dialog.close();dialog.remove();document.body.classList.remove('result-video-open');active=false;resolve();
   });
   if(options.allowLanguageChange){
    const languageLabel=document.createElement('label');languageLabel.className='result-video-language';
    const languageText=document.createElement('span'),select=document.createElement('select');select.id='result-video-language';select.add(new Option('English','en'));select.add(new Option('한국어','ko'));select.value=ko?'ko':'en';
    const updateText=()=>{languageText.textContent=ko?'영상과 결과 언어':'Video and result language';heading.textContent=ko?'잠시 후, 당신의 이야기가 열립니다.':'Your story will appear after this video.';label.textContent=ko?'장비천국 · 30초 소개 영상':'JANGBI CHEONGUK · 30-SECOND INTRODUCTION';video.setAttribute('aria-label',ko?'장비천국 한국어 소개 영상':'Jangbi Cheonguk English introduction');progress.setAttribute('aria-label',ko?'영상 재생 진행률':'Video playback progress');start.textContent=ko?'영상 재생':'Play video';syncSound();};
    select.addEventListener('change',()=>{mediaRun++;video.pause();ko=select.value==='ko';furthest=0;failed=false;progress.value=0;video.src=new URL('media/jangbi-cheonguk-'+(ko?'ko':'en')+'-30s.mp4',assetBase).href;video.load();updateText();options.onLanguageChange?.(select.value);play();});
    updateText();languageLabel.append(languageText,select);shell.append(languageLabel);
   }
   controls.append(start,sound);shell.append(label,heading,video,progress,status,controls);dialog.append(shell);document.body.append(dialog);document.body.classList.add('result-video-open');syncSound();dialog.showModal();sound.focus();play();
  });
 }};
})();
