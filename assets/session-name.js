// A nickname stays in this tab's session only; never add it to URLs or API payloads.
(() => {
 const key='saebok.nickname',clean=value=>String(value||'').trim().slice(0,80);
 let memory='';try{memory=clean(sessionStorage.getItem(key));}catch{}
 const save=value=>{memory=clean(value);try{if(memory)sessionStorage.setItem(key,memory);else sessionStorage.removeItem(key);}catch{}return memory;};
 window.SaebokName={get:()=>memory,set:save};
 const ko=document.documentElement.lang==='ko',form=document.querySelector('#welcome-name-form');
 if(form){
  const input=form.querySelector('input'),button=form.querySelector('[type=submit]');
  function display(){input.value=memory;button.textContent=ko?'시작하기':'Let’s begin';}
  display();input.addEventListener('input',()=>{input.setCustomValidity('');save(input.value);});
  form.addEventListener('submit',event=>{event.preventDefault();if(!clean(input.value)){input.setCustomValidity(ko?'이름이나 별명을 입력해 주세요.':'Enter a name or nickname.');input.reportValidity();return;}save(input.value);display();history.replaceState(null,'',location.pathname+location.search+'#readings');const first=document.querySelector('.scroll-card');if(first){first.focus({preventScroll:true});first.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});}});
 }
 // Forms are already initialized. Person 2 must always remain independent.
 const field=document.querySelector('#reading-name')||document.querySelector('#person-1-name');
 if(field){const note=document.createElement('small');note.className='field-note';note.textContent=ko?'이 이름/별명만 이 탭에서 기억합니다. 홈에서 이름을 수정하거나 비워 지울 수 있어요. 상대방 이름과 출생 정보는 저장하지 않습니다.':'Only this nickname is remembered in this tab. Edit or clear the name on the homepage. The other person’s name and birth details are not stored.';field.after(note);if(!field.value)field.value=memory;field.addEventListener('input',()=>save(field.value));}
})();
