// A nickname stays in this tab's session only; never add it to URLs or API payloads.
(() => {
 const key='saebok.nickname',clean=value=>String(value||'').trim().slice(0,80);
 let memory='';try{memory=clean(sessionStorage.getItem(key));}catch{}
 const save=value=>{memory=clean(value);try{if(memory)sessionStorage.setItem(key,memory);else sessionStorage.removeItem(key);}catch{}return memory;};
 window.SaebokName={get:()=>memory,set:save};
 const ko=document.documentElement.lang==='ko',form=document.querySelector('#welcome-name-form');
 if(form){
  const input=form.querySelector('input'),button=form.querySelector('[type=submit]'),change=form.querySelector('[data-change-name]');
  function display(){input.value=memory;button.textContent=memory?(ko?memory+'님으로 계속하기 ↓':'Continue as '+memory+' ↓'):(ko?'계속하기 ↓':'Continue ↓');change.hidden=!memory;}
  display();input.addEventListener('input',()=>{input.setCustomValidity('');button.textContent=ko?'계속하기 ↓':'Continue ↓';});
  change.addEventListener('click',()=>{save('');display();input.focus();});
  form.addEventListener('submit',event=>{event.preventDefault();if(!clean(input.value)){input.setCustomValidity(ko?'이름이나 별명을 입력해 주세요.':'Enter a name or nickname.');input.reportValidity();return;}save(input.value);display();location.hash='readings';});
 }
 // Forms are already initialized. Person 2 must always remain independent.
 const field=document.querySelector('#reading-name')||document.querySelector('#person-1-name');
 if(field){const note=document.createElement('small');note.className='field-note';note.textContent=ko?'이 이름/별명만 이 탭에서 기억합니다. 홈의 이름 변경으로 지울 수 있어요. 상대방 이름과 출생 정보는 저장하지 않습니다.':'Only this nickname is remembered in this tab. Clear it with Change name on the homepage. The other person’s name and birth details are not stored.';field.after(note);if(!field.value)field.value=memory;field.addEventListener('input',()=>save(field.value));}
})();
