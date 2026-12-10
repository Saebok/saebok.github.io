(() => {
 const params=new URLSearchParams(location.search),male=params.get('gender')==='male',ko=document.documentElement.lang==='ko';
 if(!male)return;
 const intro=document.querySelector('.detail-hero > p:last-child');intro.textContent=ko?'가상 인물 · 1990년 1월 15일 · 낮 12:00 · 남성 설정':'Fictional guest · January 15, 1990 · 12:00 noon · Male setting';
 const cycles=document.querySelector('.cycles');cycles.previousElementSibling.textContent=ko?'계산기에 표시된 대운 시작 나이: 3세. 아래 나이는 원본 계산기의 표기입니다.':'The calculator reports a decade-cycle starting age of 3. Ages below follow its displayed convention.';
 cycles.replaceChildren(...['병자','을해','갑술','계유','임신','신미','경오','기사','무진','정묘'].map((pillar,index)=>{const li=document.createElement('li'),age=document.createElement('small'),value=document.createElement('strong');age.textContent=ko?(3+10*index)+'세':'Age '+(3+10*index);value.textContent=pillar;li.append(age,value);return li;}));
 document.querySelectorAll('.language a').forEach(a=>{a.href+='?gender=male';});
})();
