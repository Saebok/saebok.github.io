// Local calculator UI. No third-party requests, browser storage, or HTML from results.
(() => {
 const get=id=>document.getElementById(id),ko=document.documentElement.lang==='ko';
 const form=get('birth-details');if(!form)return;
 const unavailable=()=>location.assign('../status/coming-soon_준비중.html');
 if(location.hostname==='saebok.github.io'&&!window.SaebokAPI?.ready){location.replace('../status/coming-soon_준비중.html');return;}
 const zones=get('birth-timezone'),country=get('birth-country'),status=get('consult-status'),result=get('live-reading'),button=document.querySelector('.consult-button');
 const occurrence=get('time-occurrence'),occurrenceField=get('time-occurrence-field');
 function resetOccurrence(){occurrenceField.hidden=true;occurrence.disabled=true;occurrence.required=false;occurrence.value='';}
 for(const id of ['birth-date','birth-time'])get(id).addEventListener('input',resetOccurrence);
 for(const id of ['unknown-time','birth-timezone','birth-country'])get(id).addEventListener('change',resetOccurrence);
 resetOccurrence();
 const names={wood:ko?'목':'Wood',fire:ko?'화':'Fire',earth:ko?'토':'Earth',metal:ko?'금':'Metal',water:ko?'수':'Water'};
 const colors={wood:'#91b89a',fire:'#d99c83',earth:'#d2ba83',metal:'#dedbd3',water:'#8bb2c8'};
 const stemNames=ko?['갑','을','병','정','무','기','경','신','임','계']:['Gap','Eul','Byeong','Jeong','Mu','Gi','Gyeong','Sin','Im','Gye'];
 const uniqueZones=[...new Set(['UTC',...(Intl.supportedValuesOf?Intl.supportedValuesOf('timeZone'):['Asia/Seoul','Asia/Tokyo','Asia/Shanghai','America/New_York','Europe/London'])])].sort();
 uniqueZones.forEach(zone=>zones.add(new Option(zone.replaceAll('_',' '),zone)));
 const singleZone={KR:'Asia/Seoul',JP:'Asia/Tokyo',CN:'Asia/Shanghai',TW:'Asia/Taipei',HK:'Asia/Hong_Kong',SG:'Asia/Singapore',PH:'Asia/Manila',TH:'Asia/Bangkok',VN:'Asia/Saigon',IN:'Asia/Calcutta',GB:'Europe/London',FR:'Europe/Paris',DE:'Europe/Berlin'};
 function countryZone(){zones.value=singleZone[country.value]||'';resetOccurrence();}
 country.addEventListener('change',countryZone);countryZone();
 const en={
 wood:{image:'growing wood',theme:'growth and patient development',strengths:['Exploring fresh possibilities','Learning through practice','Supporting shared growth','Returning to a long-term goal'],challenges:['Starting more than you can finish','Pushing growth before you are ready','Finding limits frustrating','Comparing your pace with others'],career:'Consider projects where you can learn, build, or help something develop over time.',love:'Share your hopes while giving the other person room to grow at their own pace.'},
 fire:{image:'light and warmth',theme:'expression and connection',strengths:['Sharing ideas with energy','Bringing warmth to a group','Showing enthusiasm openly','Helping others feel included'],challenges:['Overcommitting in a burst of energy','Reacting before pausing','Seeking reassurance through attention','Forgetting time to recharge'],career:'Consider whether communication, presenting ideas, or energizing a team feels rewarding.',love:'Warmth can invite closeness; a quiet check-in can matter as much as a grand gesture.'},
 earth:{image:'ground that supports growth',theme:'steadiness and care',strengths:['Building dependable routines','Offering practical support','Following through patiently','Creating a sense of stability'],challenges:['Taking on everyone’s responsibilities','Staying with a plan too long','Hesitating when change is needed','Putting your needs last'],career:'Reflect on whether coordinating, maintaining quality, or making a process reliable suits your interests.',love:'Care can feel grounding; ask what support is wanted rather than carrying every concern yourself.'},
 metal:{image:'metal shaped with care',theme:'clarity and refinement',strengths:['Staying true to your principles','Refining a task with care','Bringing structure to complexity','Speaking clearly about what matters'],challenges:['Holding a standard too tightly','Finding it hard to change course','Letting pressure become impatience','Offering solutions before listening'],career:'Consider whether analyzing, organizing, or refining work gives you satisfaction.',love:'Balance clear boundaries with warmth. Ask whether the other person wants listening or solutions.'},
 water:{image:'water finding its course',theme:'adaptability and reflection',strengths:['Considering different perspectives','Noticing subtle changes','Finding alternative routes','Thinking before making a choice'],challenges:['Thinking so long that action stalls','Keeping needs difficult to read','Changing direction without explanation','Taking on uncertainty from others'],career:'Reflect on whether researching, investigating, or adapting to new information engages you.',love:'Allow reflection to become conversation: share what you need rather than expecting it to be guessed.'}
 };
 const kr={
 wood:{image:'자라는 나무',theme:'성장과 꾸준한 발전',strengths:['새로운 가능성을 탐색하기','실천하며 배우기','함께 성장하도록 돕기','긴 목표를 꾸준히 돌아보기'],challenges:['마무리할 수 있는 것보다 많이 시작하기','준비되기 전에 성장을 서두르기','제약을 답답하게 느끼기','자신의 속도를 남과 비교하기'],career:'배우거나 만들고, 무언가를 오랫동안 발전시키는 프로젝트가 흥미로운지 돌아보세요.',love:'자신의 바람을 나누면서 상대도 자신의 속도로 성장할 여유를 주세요.'},
 fire:{image:'빛과 온기',theme:'표현과 연결',strengths:['생기 있게 생각을 나누기','모임에 따뜻함을 더하기','열정을 솔직하게 표현하기','다른 사람이 함께하도록 돕기'],challenges:['의욕이 생길 때 너무 많이 약속하기','잠시 멈추기 전에 반응하기','관심을 통해 안심하려 하기','재충전할 시간을 잊기'],career:'생각을 전하거나 발표하고, 팀에 활기를 더하는 일이 즐거운지 살펴보세요.',love:'따뜻함은 가까워지는 계기가 됩니다. 큰 표현만큼 조용히 안부를 묻는 일도 소중합니다.'},
 earth:{image:'성장을 받쳐 주는 땅',theme:'꾸준함과 돌봄',strengths:['안정적인 습관을 만들기','실질적인 도움을 건네기','인내하며 일을 마무리하기','편안한 기반을 마련하기'],challenges:['모두의 책임을 떠맡기','한 계획을 지나치게 오래 고수하기','변화가 필요할 때 망설이기','자신의 필요를 뒤로 미루기'],career:'일정을 조율하거나 품질을 지키고, 과정을 안정적으로 운영하는 일이 흥미로운지 생각해 보세요.',love:'돌봄은 안정감을 줄 수 있습니다. 모든 걱정을 떠안기 전에 상대가 바라는 도움을 물어보세요.'},
 metal:{image:'정성껏 다듬는 금속',theme:'명확함과 다듬음',strengths:['중요한 원칙을 지키기','맡은 일을 세심하게 다듬기','복잡한 일에 질서를 만들기','중요한 생각을 분명히 전하기'],challenges:['자신의 기준을 너무 엄격히 고수하기','방향을 바꾸기 어렵게 느끼기','부담감이 조급함으로 이어지기','듣기 전에 해결책부터 제시하기'],career:'분석하거나 정리하고, 결과물을 다듬는 일에서 보람을 느끼는지 돌아보세요.',love:'분명한 경계와 따뜻함의 균형을 살펴보세요. 들어 주기를 바라는지 해결책을 바라는지 물어보세요.'},
 water:{image:'흐를 길을 찾는 물',theme:'유연함과 성찰',strengths:['다양한 관점을 고려하기','작은 변화를 알아차리기','다른 길을 찾아보기','선택하기 전에 생각하기'],challenges:['생각이 길어져 행동을 미루기','자신의 필요를 알아보기 어렵게 표현하기','설명 없이 방향을 바꾸기','다른 사람의 불확실성까지 떠안기'],career:'자료를 살피거나 탐구하고, 새로운 정보에 맞추어 조정하는 일이 흥미로운지 생각해 보세요.',love:'성찰이 대화로 이어지도록 해 보세요. 상대가 알아주기를 기다리기보다 필요한 것을 나누어 보세요.'}
 };
 function node(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
 function render(data){
  result.replaceChildren();
  if(document.body.dataset.reading==='wealth'){window.SaebokWealth.render(data,result,node,ko);return;}
  result.append(node('p',ko?'당신의 명식':'YOUR FOUR PILLARS','eyebrow'));
  const heading=node('h2',(get('reading-name').value.trim()|| (ko?'당신':'Your'))+(ko?'님의 이야기':' · Your story'));heading.id='live-reading-title';heading.tabIndex=-1;result.append(heading);
  result.append(node('p',get('birth-date').value+' · '+(data.unknownTime?(ko?'시간 모름':'Time unknown'):get('birth-time').value)+' · '+data.method.timezone));
  const pillars=node('div',undefined,'pillars');
  for(const [key,label] of [['hour',ko?'시주':'Hour'],['day',ko?'일주':'Day'],['month',ko?'월주':'Month'],['year',ko?'년주':'Year']]){
   const p=data.pillars[key],card=node('article',undefined,'pillar');card.append(node('p',label),node('strong',p?p.hanja:'—'),node('h3',p?p.korean:'N/A'));
   card.append(node('small',p?names[p.stemElement]+' / '+names[p.branchElement]:(ko?'시간 확인 필요':'Birth time needed')));pillars.append(card);
  }result.append(pillars);
  result.append(window.SaebokZodiac(data,ko,node));
  const day=data.pillars.day,theme=(ko?kr:en)[day.stemElement],personal=window.SaebokChartStory?.read(data,ko?'ko':'en');
  const master=node('div',undefined,'sample-highlight');master.append(node('p',ko?'일간':'DAY MASTER','eyebrow'),node('h2',stemNames[day.stemIndex]+' · '+day.stem+' · '+names[day.stemElement]));result.append(master);
  if(data.unknownTime)result.append(node('p',ko?'시간을 몰라 시주는 생략했습니다. 대운의 시작 시점도 표시하지 않습니다. 절기가 바뀌는 날의 년주·월주는 미정으로 표시할 수 있습니다.':'The hour pillar and decade-cycle timing are omitted because the birth time is unknown. Year or month pillars may also be unresolved on a solar-term boundary day.','field-note'));
  result.append(node('h2',ko?'오행의 모습':'The elements at a glance'));
  const elements=node('div',undefined,'elements');for(const [key,count] of Object.entries(data.elements)){const row=node('div',undefined,'element'),track=node('div',undefined,'track'),bar=node('i');bar.style.width=(count/data.symbolCount*100)+'%';bar.style.background=colors[key];track.append(bar);row.append(node('span',names[key]),track,node('b',String(count)));elements.append(row);}result.append(elements,node('p',ko?'표시된 '+data.symbolCount+'글자의 단순 개수입니다. 지장간·계절·가중치를 반영한 오행 강도나 부족한 성격을 뜻하지 않습니다.':'Simple counts of the '+data.symbolCount+' visible symbols. These are not weighted strengths and do not establish personality deficits. Hidden stems and seasonal weighting are excluded.','field-note'));
  result.append(node('h2',ko?'대운의 흐름':'Decade Luck · 10-year cycles'));
  if(data.cycles){const c=data.cycles,start=c.start;result.append(node('p',ko?'첫 대운까지 출생 후 약 '+start.years+'년 '+start.months+'개월 '+start.days+'일 · '+(c.forward?'순행':'역행'):'First cycle begins approximately '+start.years+' years, '+start.months+' months, '+start.days+' days after birth · '+(c.forward?'Forward':'Reverse')));
   const cycles=node('ol',undefined,'cycles');for(const item of c.items){const li=node('li');li.append(node('small',ko?'약 '+item.offsetYears+'년 후':'About '+item.offsetYears+' years after birth'),node('strong',item.pillar.korean),node('small',item.pillar.hanja));cycles.append(li);}result.append(cycles,node('p',ko?'표시는 경과 연수의 정수 부분입니다. 첫 시작의 개월·일 오프셋은 이후 주기에도 이어집니다. 한국식 반올림 대운 나이와 다를 수 있습니다.':'Labels show the whole-year component of elapsed time, with the starting month/day offset retained for later cycles. This differs from rounded Korean age conventions.','field-note'));
  }else result.append(node('p',ko?'출생 시간을 확인하면 대운을 계산할 수 있습니다.':'A known birth time is needed to calculate decade-cycle timing.'));
  const explanations=node('section',undefined,'sample-explanations');explanations.append(node('p',ko?'명식에서 이야기로':'FROM SYMBOLS TO A STORY','eyebrow'),node('h2',ko?'상징을 통해 돌아보는 나':'A moment of reflection'));
  explanations.append(node('p',ko?'확인된 네 기둥의 관계와 계절, 반복되는 상징을 함께 읽습니다. 나의 경험과 닮은 부분을 골라 돌아보고, 다른 부분은 편하게 남겨 두세요.':'These reflections bring together the known pillars, seasonal setting, and recurring symbols. Explore the parts that fit your experience and leave the rest open.'));
  const grid=node('div',undefined,'traits-grid');for(const [title,items] of [[ko?'긍정적 특성 · 가능한 강점':'Positive traits · possible strengths',personal?personal.strengths:theme.strengths],[ko?'부정적 특성 · 돌아볼 과제':'Negative traits · possible challenges',personal?personal.challenges:theme.challenges]]){const card=node('article',undefined,'trait-card'),list=node('ul');items.forEach(x=>list.append(node('li',x)));card.append(node('h4',title),list);grid.append(card);}explanations.append(grid);
  const general=personal?personal.general+' '+personal.tension:ko?names[day.stemElement]+'은 전통적으로 '+theme.image+'에 비유됩니다. '+theme.theme+'이라는 이야기로 읽어 보고, 실제 자신의 경험과 비교해 보세요. 한 글자가 성격을 결정하지는 않습니다.':names[day.stemElement]+' is traditionally pictured as '+theme.image+'. Use its themes of '+theme.theme+' as a reflection prompt and compare them with your own experience. A single symbol does not determine your character.';
  const health=ko?'명식으로 건강 상태나 질병을 판단할 수 없습니다. 휴식, 규칙적인 식사, 움직임 등 일상의 돌봄을 돌아보세요. 증상이나 치료에 관한 질문은 의료 전문가와 상의하세요.':'A chart cannot assess health or diagnose illness. Reflect on ordinary routines such as rest, regular meals, and movement. Discuss symptoms or treatment questions with a qualified healthcare professional.';
  const other=personal?personal.resources+' '+personal.saving+' '+personal.step:ko?'표면 오행에서 0개인 항목이 있어도 능력이나 인품이 부족하다는 뜻이 아닙니다. 대운 역시 예정된 인생 사건이 아닙니다. 이번 주에 시도할 작고 현실적인 행동 하나를 골라 보세요.':'A zero visible element count does not mean you lack an ability or virtue. Decade cycles are not scheduled life events. Choose one small, practical action to try this week.';
  const sections=[[ko?'전반적인 성향':'General characteristics',general],[ko?'재능과 진로':'Talents & career',(personal?personal.career+' '+personal.plan:theme.career)+' '+(ko?'직업 선택은 실제 흥미·경험·역량을 바탕으로 판단하세요.':'Choose work based on real interests, experience, and skills.')],[ko?'사랑과 관계':'Love & relationships',(personal?personal.love:theme.love)+' '+(ko?'인연·결혼 시기를 예측하지 않습니다.':'This does not predict a partner or marriage timing.')],[ko?'건강과 일상의 돌봄':'Health & everyday wellbeing',health],[ko?'그 밖의 생각거리':'Other reflections',other]];
  sections.forEach(([title,text],i)=>{const d=node('details',undefined,'meaning-card reading-section'),summary=node('summary',title);summary.append(node('span','＋'));d.open=i===0;d.append(summary,node('p',text));explanations.append(d);});result.append(explanations);
  const method=node('details',undefined,'sample-provenance');method.append(node('summary',ko?'계산 기준과 한계':'Calculation method & limits'),node('p',ko?'양력 · 출생지 현지 시각 · 자정 일자 변경(sect 2), 23시 자시의 천간은 라이브러리 기준 · 출생 순간을 UTC+08로 변환해 절기 경계 확인 · 대운은 절기까지의 분 단위 간격(sect 2). 진태양시·경도 보정은 적용하지 않습니다. 전통 및 다른 계산기와 결과가 다를 수 있습니다.':'Gregorian date; birthplace civil time; midnight day boundary (sect 2), with the library’s late-Zi hour-stem convention. Solar-term boundaries use the birth instant converted to fixed UTC+08. Decade cycles use minute-based sect 2 elapsed time. No longitude or true-solar-time correction. Other traditions and calculators may differ.','method-note'),node('p','lunar-python 1.5.0 · '+data.method.timezone+' · UTC'+data.method.utcOffset));if(personal)method.append(node('p',personal.evidence));result.append(method,node('p',ko?'무료 오락 및 자기 성찰용 · 전문적 조언이나 미래의 보장이 아닙니다. 결과는 저장되지 않으며 새로고침하면 사라집니다.':'Free entertainment and reflection · Not professional advice or a promise about the future. Results are not saved and disappear on reload.','result-note'));
  window.SaebokSajuNarrative?.apply(result,data,ko?'ko':'en');
  window.SaebokReadingAccordion?.enhance(result);result.hidden=false;heading.focus();result.scrollIntoView({behavior:'smooth',block:'start'});
 }
 const errors={
 consent_required:ko?'약관에 동의한 뒤 다시 시도해 주세요.':'Please accept the terms before continuing.',
 invalid_date:ko?'1900년 이후 오늘까지의 올바른 양력 생년월일을 입력해 주세요.':'Enter a valid Gregorian birth date from 1900 through today.',
 invalid_time:ko?'올바른 출생 시간을 입력해 주세요.':'Enter a valid birth time.',
 invalid_gender:ko?'성별 설정을 선택해 주세요.':'Choose male or female for the calculation.',
 invalid_timezone:ko?'출생지의 올바른 시간대를 선택해 주세요.':'Choose a valid birthplace timezone.',
 ambiguous_time:ko?'이 시간은 서머타임 종료로 두 번 발생합니다. 입력 수정에서 첫 번째 또는 두 번째 시간을 선택해 주세요.':'This time occurred twice when clocks went back. Edit your details and choose first or second occurrence.',
 nonexistent_time:ko?'이 현지 시각은 서머타임 또는 시간대 변경으로 존재하지 않습니다. 출생 기록과 시간대를 확인해 주세요.':'This local time did not exist because clocks changed. Check the recorded time and birthplace timezone.'
 };
 let controller=null,requestId=0,completed=false;
 document.addEventListener('saebok:details-edit',()=>{requestId++;controller?.abort();controller=null;result.replaceChildren();result.hidden=true;status.textContent='';status.hidden=true;button.disabled=false;button.removeAttribute('aria-busy');});
 document.addEventListener('saebok:calculate',async()=>{
  if(button.disabled||completed)return;if(!form.reportValidity()||!get('agree-terms').checked)return;
  const id=++requestId;controller=new AbortController();const currentController=controller;const timer=setTimeout(()=>currentController.abort(),20000);
  button.disabled=true;button.setAttribute('aria-busy','true');result.hidden=true;status.hidden=false;status.textContent=ko?'당신의 명식을 계산하고 있어요…':'Calculating your Four Pillars…';
  const local=['localhost','127.0.0.1'].includes(location.hostname);
  const api=document.body.dataset.reading==='wealth'?'/api/fortune':'/api/saju';
  const endpoint=window.SaebokAPI?.endpoint(api)||(local&&location.port==='8000'?location.protocol+'//'+location.hostname+':8001'+api:api);
  try{const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',signal:controller.signal,body:JSON.stringify({birthDate:get('birth-date').value,birthTime:get('unknown-time').checked?null:get('birth-time').value,gender:get('birth-gender').value,timezone:zones.value,timeOccurrence:occurrence.value||'reject',consent:true})});if(response.status>=500||response.status===404){unavailable();return;}const data=await response.json();if(id!==requestId)return;if(data.error==='ambiguous_time'){
   document.querySelector('.edit-details').click();
   occurrenceField.hidden=false;occurrence.disabled=false;occurrence.required=true;occurrence.value='';
   let hint=get('time-occurrence-hint');if(!hint){hint=node('p',undefined,'field-note');hint.id='time-occurrence-hint';hint.setAttribute('role','status');occurrenceField.prepend(hint);occurrence.setAttribute('aria-describedby',hint.id);}
   hint.textContent=ko?'선택하신 출생지와 날짜에서는 시계가 뒤로 조정되어 이 시간이 두 번 발생합니다. 출생 기록을 확인하여 첫 번째 또는 두 번째 시간을 선택해 주세요. 모르면 임의로 선택하지 말고 출생 시간을 모름으로 설정할 수 있습니다.':'At this birthplace and date, clocks moved back and this time occurred twice. Check the birth record and choose the first or second occurrence. If you cannot confirm it, you can mark the birth time as unknown instead of guessing.';
   occurrence.focus();occurrenceField.scrollIntoView({behavior:'smooth',block:'center'});return;
  }if(!response.ok)throw new Error(errors[data.error]||(ko?'계산을 완료하지 못했습니다. 정보를 확인하고 다시 시도해 주세요.':'The calculation could not be completed. Check the details and try again.'));clearTimeout(timer);button.removeAttribute('aria-busy');
  await window.SaebokResultVideo.play();if(id!==requestId)return;
  completed=true;render(data);document.querySelector('#birth-review').hidden=true;
  const home=node('a',ko?'홈으로 돌아가기':'Back to home','result-home');home.href='../index.html';result.append(home);
  status.textContent='';status.hidden=true;
  }catch(error){if(id!==requestId)return;if(error instanceof TypeError||error instanceof SyntaxError||error.name==='AbortError'){unavailable();return;}status.textContent=error instanceof TypeError||error.name==='AbortError'?(ko?'계산 서버에 연결할 수 없습니다. 사무실 Wi-Fi 연결을 확인하고 다시 시도해 주세요.':'The calculation server is unavailable. Check your office Wi-Fi connection and try again.'):error.message;
  }finally{clearTimeout(timer);if(id===requestId){button.disabled=completed;button.removeAttribute('aria-busy');controller=null;}}
 });
})();
