(() => {
 const video=document.getElementById('availability-video');if(!video)return;
 const ko=document.documentElement.lang==='ko',play=document.getElementById('availability-play'),status=document.getElementById('availability-video-status');
 async function start(){
  play.hidden=true;
  try{await video.play();}
  catch(error){
   if(error.name==='NotAllowedError'&&!video.muted){video.muted=true;try{await video.play();status.textContent=ko?'자동 재생 중입니다. 영상에서 소리를 켤 수 있어요.':'Playing automatically. Use the video controls to turn sound on.';return;}catch{}}
   play.hidden=false;status.textContent=ko?'재생 버튼으로 소개 영상을 볼 수 있어요.':'Press Play introduction to watch the video.';
  }
 }
 video.addEventListener('error',()=>{status.textContent=ko?'지금은 영상을 불러올 수 없습니다. 홈으로 돌아가실 수 있어요.':'The video is unavailable right now. You can still return home.';play.hidden=true;});
 video.addEventListener('playing',()=>{play.hidden=true;});
 play.addEventListener('click',start);start();
})();
