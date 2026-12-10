window.SaebokCompatibilityConsent=(box,dialog,t,language)=>{
 const scroller=dialog.querySelector('.terms-scroll'),agree=dialog.querySelector('.terms-agree'),hint=dialog.querySelector('.scroll-hint');
 let pending=false,bottom=false,termsLanguage=language();
 const text=key=>window.SaebokCompatibilityText[termsLanguage][key];
 function check(){if(scroller.scrollHeight-scroller.scrollTop-scroller.clientHeight<=5)bottom=true;agree.disabled=!bottom;hint.textContent=text(bottom?'ready':'scroll');}
 function fill(lang){termsLanguage=lang;dialog.lang=lang;bottom=false;agree.disabled=true;
  const terms=window.SaebokTerms[lang];dialog.querySelector('#terms-title').textContent=text('termsTitle');dialog.querySelector('#terms-intro').textContent=terms.intro;
  const body=dialog.querySelector('#terms-body');body.replaceChildren();
  [[text('extraTitle'),text('extraTerms')],...terms.sections.map((section,index)=>index===0?[section[0],text('extraTerms')]:section),[terms.privacyTitle,''],...terms.privacy].forEach(([title,value])=>{const h=document.createElement('h3'),p=document.createElement('p');h.textContent=title;p.textContent=value;body.append(h,p);});
  agree.textContent=text('agree');dialog.querySelector('.terms-close').setAttribute('aria-label',text('close'));
  dialog.querySelectorAll('[data-terms-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.termsLang===lang)));
  if(!dialog.open)dialog.showModal();scroller.scrollTop=0;requestAnimationFrame(check);
 }
 box.addEventListener('click',event=>{if(!box.checked)return;event.preventDefault();pending=true;fill(language());});
 scroller.addEventListener('scroll',check);window.addEventListener('resize',()=>{if(dialog.open)check();});
 dialog.querySelectorAll('[data-terms-lang]').forEach(b=>b.addEventListener('click',()=>fill(b.dataset.termsLang)));
 agree.addEventListener('click',()=>{check();if(!bottom||!pending)return;box.checked=true;pending=false;dialog.close();});
 dialog.querySelector('.terms-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{if(pending)box.checked=false;pending=false;});
 return {update(){if(dialog.open)fill(language());}};
};
