(() => {
 const root=document.querySelector('.compatibility-main');if(!root)return;
 const fallback=()=>location.assign('../status/coming-soon_준비중.html');
 if(location.hostname==='saebok.github.io'&&!window.SaebokAPI?.ready){fallback();return;}
 let lang=document.documentElement.lang==='ko'?'ko':'en',step=1,completed=false,pending=false,requestId=0,controller=null;
 const get=id=>document.getElementById(id),t=key=>window.SaebokCompatibilityText[lang][key];
 const form1=get('person-1-form'),form2=get('person-2-form'),review=get('compatibility-review'),result=get('compatibility-result'),status=get('compatibility-status'),consult=get('compatibility-consult'),consent=get('agree-terms');
 const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;};
 const profiles=[1,2].map(i=>window.SaebokCompatibilityProfile(i,get('person-'+i+'-fields'),t,()=>lang));
 const terms=window.SaebokCompatibilityConsent(consent,get('terms-dialog'),t,()=>lang);
 function cancelPending(){requestId++;controller?.abort();controller=null;pending=false;consult.disabled=false;consult.removeAttribute('aria-busy');status.textContent='';status.hidden=true;result.replaceChildren();result.hidden=true;}
 function showStep(value){step=value;form1.hidden=step!==1;form2.hidden=step!==2;review.hidden=step!==3;document.querySelectorAll('.compatibility-steps li').forEach((li,i)=>{if(i===step-1)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current');});const heading=get(step===3?'compatibility-review-heading':'person-'+step+'-heading');heading.focus();heading.scrollIntoView({block:'start',behavior:'smooth'});}
 function edit(person){if(completed)return;cancelPending();showStep(person);}
 function renderReview(){const output=get('compatibility-review-values');output.replaceChildren();profiles.forEach((profile,index)=>{const article=make('article'),heading=make('h3',profile.name()),dl=make('dl');profile.entries().forEach(([key,value])=>dl.append(make('dt',t(key)),make('dd',value)));article.append(heading,dl);output.append(article);});}
 function setLanguage(value){if(!['en','ko'].includes(value))return;lang=value;document.documentElement.lang=lang;document.title=t('title')+' · New Luck';
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));profiles.forEach(p=>p.relabel());
  const summary=document.querySelector('.language summary');summary.textContent=lang==='ko'?'◎ 한국어 ⌄':'◎ English ⌄';document.querySelectorAll('.language a[lang]').forEach(a=>{if(a.lang===lang)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  const path=location.pathname.replace(/\/homepage\/(en|kr)\//,'/homepage/'+(lang==='ko'?'kr':'en')+'/');history.replaceState(null,'',path+location.search+location.hash);
  terms.update();if(step===3&&!completed)renderReview();if(pending)status.textContent=t('loading');
 }
 document.querySelectorAll('.language a[lang]').forEach(a=>a.addEventListener('click',event=>{event.preventDefault();setLanguage(a.lang);document.querySelector('.language').open=false;}));
 form1.addEventListener('submit',event=>{event.preventDefault();if(profiles[0].validate(form1))showStep(2);});
 form2.addEventListener('submit',event=>{event.preventDefault();if(!profiles[1].validate(form2)||!consent.checked)return;renderReview();showStep(3);});
 get('back-person-1').addEventListener('click',()=>edit(1));document.querySelectorAll('[data-edit-person]').forEach(b=>b.addEventListener('click',()=>edit(Number(b.dataset.editPerson))));
 function element(value){return (lang==='ko'?{wood:'목',fire:'화',earth:'토',metal:'금',water:'수'}:{wood:'Wood',fire:'Fire',earth:'Earth',metal:'Metal',water:'Water'})[value];}
 function renderResult(data){
  result.replaceChildren();result.append(make('p',t('resultEyebrow'),'eyebrow'));const title=make('h2',t('resultTitle'));title.id='compatibility-result-title';title.tabIndex=-1;result.append(title,make('p',t('limit'),'compatibility-note'));
  if(data.people.some(chart=>chart.unknownTime))result.append(make('p',lang==='ko'?'태어난 시간을 모르는 분이 있어 확인할 수 있는 정보로만 읽었어요. 자세한 내용은 아래 명식에서 확인할 수 있습니다.':'A birth time is unknown, so this reading uses the information available. You can see what was left open in the chart details.','field-note'));
  if(window.SaebokCompatibilityVisuals)result.append(window.SaebokCompatibilityVisuals.render(data,profiles.map(p=>p.name()),lang,make));
  const chartDetails=make('details',undefined,'compatibility-chart-details');chartDetails.append(make('summary',lang==='ko'?'두 사람의 명식과 자세한 해석 보기':'See your charts and detailed interpretation'));
  const labels=['hour','day','month','year'];data.people.forEach((chart,index)=>{
   const card=make('article',undefined,'pair-chart');card.append(make('p',t(index===0?'person1':'person2'),'eyebrow'),make('h3',profiles[index].name()));
   const sub=make('p',profiles[index].fields.date.value+' · '+(chart.unknownTime?t('unknown'):profiles[index].fields.time.value)+' · '+chart.method.timezone);card.append(sub);
   const pillars=make('div',undefined,'pillars');labels.forEach(key=>{const p=chart.pillars[key],column=make('div',undefined,'pillar');column.append(make('p',t(key)),make('strong',p?p.hanja:'—'),make('h3',p?p.korean:t('unknownPillar')),make('small',p?element(p.stemElement)+' / '+element(p.branchElement):t('unknownPillar')));pillars.append(column);});
   card.append(pillars,make('p',t('dayMaster')+': '+chart.pillars.day.stem+' · '+element(chart.pillars.day.stemElement)));
   if(chart.unknownTime)card.append(make('p',t('unknownLimit'),'field-note'));
   const detail=make('details'),summary=make('summary',t('elements'));detail.append(summary,make('p',Object.entries(chart.elements).map(([e,n])=>element(e)+' '+n).join(' · ')),make('p',t('countsHint'),'field-note'));card.append(detail);chartDetails.append(card);
  });
  const animals=make('div',undefined,'traits-grid');data.people.forEach((chart,i)=>animals.append(window.SaebokZodiac(chart,lang==='ko',make,profiles[i].name())));result.append(animals);
  result.append(window.SaebokCompatibilityReading({data,names:profiles.map(p=>p.name()),lang,create:make,element,t}));
  chartDetails.append(window.SaebokCompatibilityDetails({data,names:profiles.map(p=>p.name()),lang,create:make,element,t}));result.append(chartDetails);
  const limits=make('details',undefined,'meaning-card');limits.append(make('summary',t('health')),make('p',t('healthText')));result.append(limits);
  const method=make('details',undefined,'sample-provenance');method.append(make('summary',t('method')),make('p',t('methodText'),'method-note'));const source=make('a',lang==='ko'?'계산 규칙 표: lunar-python (MIT) ↗':'Rule tables: lunar-python (MIT) ↗');source.href='https://github.com/6tail/lunar-python/blob/master/lunar_python/util/LunarUtil.py';source.target='_blank';source.rel='noopener noreferrer';method.append(source);const practices=make('p',lang==='ko'?'대화 실천법은 명식 계산과 별개인 일반적인 제안입니다. 더 읽기: ':'The conversation practices are general suggestions, separate from chart calculations. Further reading: ');for(const [label,url] of [[lang==='ko'?'갈등 속 대화 회복':'Repair during conflict','https://www.gottman.com/blog/make-repair-attempts-partner-feels-loved/'],[lang==='ko'?'일상의 작은 연결':'Everyday connection','https://www.gottman.com/blog/respond-and-engage/']]){const a=make('a',label+' ↗ ');a.href=url;a.target='_blank';a.rel='noopener noreferrer';practices.append(a);}method.append(practices);result.append(method,make('p',t('notSaved'),'result-note'));
  const home=make('a',t('home'),'result-home');home.href='../index.html';result.append(home);if(lang==='ko')window.SaebokKoreanReading?.applyCouple(result,data,profiles.map(p=>p.name()));window.SaebokReadingAccordion?.enhance(result);result.hidden=false;title.focus();result.scrollIntoView({block:'start',behavior:'smooth'});
 }
 consult.addEventListener('click',async()=>{
  if(pending||completed)return;if(!consent.checked){showStep(2);consent.focus();return;}
  pending=true;consult.disabled=true;consult.setAttribute('aria-busy','true');status.hidden=false;status.textContent=t('loading');
  const token=++requestId,current=new AbortController();controller=current;const timeout=setTimeout(()=>current.abort(),20000);
  const endpoint=window.SaebokAPI?.endpoint('/api/compatibility')||(['localhost','127.0.0.1'].includes(location.hostname)&&location.port==='8000'?location.protocol+'//'+location.hostname+':8001/api/compatibility':'/api/compatibility');
  try{
   const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',signal:current.signal,body:JSON.stringify({people:profiles.map(p=>p.payload()),consent:true})});
   if(response.status>=500||response.status===404){fallback();return;}
   const data=await response.json();if(token!==requestId)return;
   if(!response.ok){if(data.person===1||data.person===2){const person=data.person;edit(person);profiles[person-1].showError(data.error);return;}status.textContent=t('invalid');return;}
   clearTimeout(timeout);consult.removeAttribute('aria-busy');status.hidden=true;
   await window.SaebokResultVideo.play({language:lang});
   if(token!==requestId)return;completed=true;pending=false;review.hidden=true;form1.hidden=true;form2.hidden=true;renderResult(data);
   document.querySelector('.language').hidden=true;
  }catch(error){if(token!==requestId)return;if(error instanceof TypeError||error instanceof SyntaxError||error.name==='AbortError'){fallback();return;}status.hidden=false;status.textContent=t('invalid');}
  finally{clearTimeout(timeout);if(token===requestId){pending=false;consult.disabled=completed;consult.removeAttribute('aria-busy');controller=null;}}
 });
 if(new URLSearchParams(location.search).get('sample')==='1'){
  profiles[0].prefill({name:'Sample One',gender:'male',date:'1990-01-15',time:'12:00',country:'KR',province:lang==='ko'?'서울특별시':'Seoul',zone:'Asia/Seoul'});
  profiles[1].prefill({name:'Sample Two',gender:'female',date:'1985-12-02',time:'07:20',country:'KR',province:lang==='ko'?'부산광역시':'Busan',zone:'Asia/Seoul'});
 }
 setLanguage(lang);showStep(1);
})();
