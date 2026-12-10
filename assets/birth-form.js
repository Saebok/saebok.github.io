// Review and consent UI. Calculation is handled by calculation.js on the local backend.
(() => {
 const form=document.querySelector('#birth-details');if(!form)return;
 const ko=document.documentElement.lang==='ko',locale=ko?'ko':'en';
 const t=ko?{province:'시·도, 주 또는 지역을 입력해 주세요',first:'국가를 먼저 선택해 주세요',help:'추천 목록에서 선택하거나 직접 입력하세요. 도시국가는 도시 이름을 입력해 주세요.',firstHelp:'태어난 국가를 먼저 선택해 주세요.',value:'내용을 입력해 주세요.',unknown:'모름',labels:['이름','생년월일','태어난 시간','국가 / 지역','시·도 / 주 / 지역','성별','출생지 시간대']}:{province:'Type your province, state, or region',first:'Choose a country first',help:'Choose a suggestion or type your own. For a city-state, enter its name.',firstHelp:'Select your birth country first.',value:'Please enter a value.',unknown:'Unknown',labels:['Name','Date of birth','Time of birth','Country / region','Province / state / region','Male / female','Birthplace timezone']};
 const country=document.querySelector('#birth-country'),province=document.querySelector('#birth-province');
 const date=document.querySelector('#birth-date'),time=document.querySelector('#birth-time'),unknown=document.querySelector('#unknown-time');
 const review=document.querySelector('#birth-review'),values=document.querySelector('#review-values');
 const termsBox=document.querySelector('#agree-terms');
 const codes='AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
 const display=new Intl.DisplayNames([locale],{type:'region'});
 codes.map(code=>({code,label:display.of(code)})).sort((a,b)=>a.label.localeCompare(b.label,locale)).forEach(item=>country.add(new Option(item.label,item.code)));
 const suggestions={KR:['Seoul','Busan','Daegu','Incheon','Gwangju','Daejeon','Ulsan','Sejong','Gyeonggi','Gangwon','North Chungcheong','South Chungcheong','North Jeolla','South Jeolla','North Gyeongsang','South Gyeongsang','Jeju'],CA:['Alberta','British Columbia','Manitoba','New Brunswick','Newfoundland and Labrador','Northwest Territories','Nova Scotia','Nunavut','Ontario','Prince Edward Island','Quebec','Saskatchewan','Yukon'],AU:['Australian Capital Territory','New South Wales','Northern Territory','Queensland','South Australia','Tasmania','Victoria','Western Australia'],US:['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','District of Columbia','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming']};

 if(ko)suggestions.KR=['서울특별시','부산광역시','대구광역시','인천광역시','광주광역시','대전광역시','울산광역시','세종특별자치시','경기도','강원특별자치도','충청북도','충청남도','전북특별자치도','전라남도','경상북도','경상남도','제주특별자치도'];
 country.addEventListener('change',()=>{province.value='';province.disabled=!country.value;province.placeholder=country.value?t.province:t.first;document.querySelector('#province-options').replaceChildren(...(suggestions[country.value]||[]).map(name=>new Option(name,name)));document.querySelector('#province-help').textContent=country.value?t.help:t.firstHelp;});
 unknown.addEventListener('change',()=>{time.disabled=unknown.checked;time.required=!unknown.checked;if(unknown.checked)time.value='';});
 const now=new Date();date.max=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
 for(const id of ['reading-name','birth-province']){const input=document.getElementById(id);input.addEventListener('input',()=>input.setCustomValidity(input.value.trim()?'':t.value));}
 form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity()||!termsBox.checked)return;const entries=[document.querySelector('#reading-name').value.trim(),date.value,unknown.checked?t.unknown:time.value,display.of(country.value),province.value.trim(),document.querySelector('#birth-gender').selectedOptions[0].text,document.querySelector('#birth-timezone').value];values.replaceChildren(...entries.flatMap((value,i)=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=t.labels[i];dd.textContent=value;return [dt,dd];}));if(document.getElementById('wealth-focus')){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=ko?'관심 주제':'Reading focus';dd.textContent=document.getElementById('wealth-focus').selectedOptions[0].text;values.append(dt,dd);}form.hidden=true;review.hidden=false;document.querySelector('#review-heading').focus();});
 document.querySelector('.edit-details').addEventListener('click',()=>{review.hidden=true;form.hidden=false;document.querySelector('#consult-status').hidden=true;document.dispatchEvent(new Event('saebok:details-edit'));document.querySelector('#reading-name').focus();});
 document.querySelector('.consult-button').addEventListener('click',()=>{if(!termsBox.checked){review.hidden=true;form.hidden=false;termsBox.focus();return;}document.dispatchEvent(new Event('saebok:calculate'));});
 const dialog=document.querySelector('#terms-dialog'),scroller=dialog.querySelector('.terms-scroll'),agree=dialog.querySelector('.terms-agree'),hint=dialog.querySelector('.scroll-hint');
 let pending=null,dialogLanguage=locale,reachedBottom=false;
 function checkBottom(){if(scroller.scrollHeight-scroller.scrollTop-scroller.clientHeight<=5)reachedBottom=true;agree.disabled=!reachedBottom;hint.textContent=dialogLanguage==='ko'?(reachedBottom?'내용을 확인하셨다면 동의하기를 눌러 주세요.':'아래로 끝까지 내려 확인한 후 동의해 주세요.'):(reachedBottom?'You can now choose Agree.':'Scroll to the bottom to agree.');}
 function showTerms(lang){
  dialogLanguage=lang;const content=window.SaebokTerms[lang];dialog.lang=lang;reachedBottom=false;agree.disabled=true;
  document.querySelector('#terms-title').textContent=lang==='ko'?'이용약관 및 출생 정보 수집·이용 안내':'Terms of Use & Birth-Details Privacy Notice';
  document.querySelector('#terms-intro').textContent=content.intro;
  const body=document.querySelector('#terms-body');body.replaceChildren();
  const sections=[...content.sections,[content.privacyTitle,''],...content.privacy];
  sections.forEach(([heading,text])=>{const h=document.createElement('h3'),p=document.createElement('p');h.textContent=heading;p.textContent=text;body.append(h,p);});
  dialog.querySelector('.terms-close').setAttribute('aria-label',lang==='ko'?'약관 닫기':'Close terms');
  agree.textContent=lang==='ko'?'동의하기':'Agree';
  dialog.querySelectorAll('[data-terms-lang]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.termsLang===lang)));
  if(!dialog.open)dialog.showModal();scroller.scrollTop=0;requestAnimationFrame(checkBottom);
 }
 for(const box of [termsBox])box.addEventListener('click',event=>{if(!box.checked)return;event.preventDefault();pending=box;showTerms(locale);});
 scroller.addEventListener('scroll',checkBottom);window.addEventListener('resize',()=>{if(dialog.open)checkBottom();});
 dialog.querySelectorAll('[data-terms-lang]').forEach(button=>button.addEventListener('click',()=>showTerms(button.dataset.termsLang)));
 agree.addEventListener('click',()=>{checkBottom();if(agree.disabled||!pending)return;pending.checked=true;pending=null;dialog.close();});
 dialog.querySelector('.terms-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{if(pending){pending.checked=false;pending=null;}});
})();
