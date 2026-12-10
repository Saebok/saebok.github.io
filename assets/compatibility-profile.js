(() => {
 const codes='AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
 const zoneList=[...new Set(['UTC',...(Intl.supportedValuesOf?Intl.supportedValuesOf('timeZone'):['Asia/Seoul','Asia/Tokyo','Asia/Shanghai','America/New_York','Europe/London'])])].sort();
 const defaults={KR:'Asia/Seoul',JP:'Asia/Tokyo',CN:'Asia/Shanghai',TW:'Asia/Taipei',SG:'Asia/Singapore',PH:'Asia/Manila',GB:'Europe/London',FR:'Europe/Paris',DE:'Europe/Berlin'};
 const make=(tag,cls)=>{const e=document.createElement(tag);if(cls)e.className=cls;return e;};
 window.SaebokCompatibilityProfile=(index,container,t,language)=>{
  const fields={},labels={},hints={},prefix='person-'+index+'-';
  const grid=make('div','field-grid');container.append(grid);
  function field(key,kind,hint){const wrap=make('div','field'),label=make('label'),input=make(kind==='select'?'select':'input');input.id=prefix+key;input.name=key;label.htmlFor=input.id;input.required=true;if(kind!=='select')input.type=kind;wrap.append(label,input);if(hint){const small=make('small');wrap.append(small);hints[hint]=small;}labels[key]=label;fields[key]=input;grid.append(wrap);return wrap;}
  field('name','text','nameHint');fields.name.maxLength=80;fields.name.autocomplete='off';
  field('gender','select','genderHint');fields.gender.append(new Option('',''),new Option('','female'),new Option('','male'));
  field('date','date','dateHint');fields.date.min='1900-01-01';const now=new Date();fields.date.max=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
  const timeWrap=field('time','time');const unknownLabel=make('label','check-label'),unknown=make('input');unknown.type='checkbox';unknown.id=prefix+'unknown';const unknownText=make('span');unknownLabel.append(unknown,unknownText);timeWrap.append(unknownLabel);fields.unknown=unknown;
  field('country','select');field('province','text','placeHint');fields.province.maxLength=100;fields.province.disabled=true;
  field('zone','select','zoneHint');fields.zone.append(new Option('',''));zoneList.forEach(z=>fields.zone.add(new Option(z.replaceAll('_',' '),z)));
  const occurrenceWrap=field('occurrence','select','dstHint');occurrenceWrap.classList.add('occurrence-field');fields.occurrence.append(new Option('',''),new Option('','earlier'),new Option('','later'));
  const error=make('p','profile-error');error.setAttribute('role','status');container.append(error);
  function resetOccurrence(){occurrenceWrap.hidden=true;fields.occurrence.disabled=true;fields.occurrence.required=false;fields.occurrence.value='';error.textContent='';}
  function updateUnknown(){fields.time.disabled=unknown.checked;fields.time.required=!unknown.checked;if(unknown.checked)fields.time.value='';resetOccurrence();}
  unknown.addEventListener('change',updateUnknown);
  fields.country.addEventListener('change',()=>{fields.province.disabled=!fields.country.value;fields.province.value='';fields.zone.value=defaults[fields.country.value]||'';resetOccurrence();});
  for(const key of ['date','time'])fields[key].addEventListener('input',resetOccurrence);
  fields.zone.addEventListener('change',resetOccurrence);
  fields.name.addEventListener('input',()=>fields.name.setCustomValidity(''));fields.province.addEventListener('input',()=>fields.province.setCustomValidity(''));
  function relabel(){
   for(const [key,label] of Object.entries(labels))label.textContent=t(key)+' *';
   labels.occurrence.textContent=t('occurrence');for(const [key,hint]of Object.entries(hints))hint.textContent=t(key);unknownText.textContent=t('unknown');
   fields.gender.options[0].text=t('choose');fields.gender.options[1].text=t('female');fields.gender.options[2].text=t('male');fields.zone.options[0].text=t('choose');
   fields.occurrence.options[0].text=t('choose');fields.occurrence.options[1].text=t('first');fields.occurrence.options[2].text=t('second');
   const selected=fields.country.value,display=new Intl.DisplayNames([language()],{type:'region'});fields.country.replaceChildren(new Option(t('choose'),''));codes.map(code=>({code,label:display.of(code)})).sort((a,b)=>a.label.localeCompare(b.label,language())).forEach(x=>fields.country.add(new Option(x.label,x.code)));fields.country.value=selected;
   fields.name.setCustomValidity('');fields.province.setCustomValidity('');
  }
  resetOccurrence();relabel();
  return {fields,relabel,validate(form){fields.name.setCustomValidity(fields.name.value.trim()?'':t('requiredName'));fields.province.setCustomValidity(fields.province.value.trim()?'':t('requiredProvince'));return form.reportValidity();},
   payload(){return {birthDate:fields.date.value,birthTime:unknown.checked?null:fields.time.value,gender:fields.gender.value,timezone:fields.zone.value,timeOccurrence:fields.occurrence.value||'reject'};},
   entries(){return [['name',fields.name.value.trim()],['gender',t(fields.gender.value)],['date',fields.date.value],['time',unknown.checked?t('unknown'):fields.time.value],['country',new Intl.DisplayNames([language()],{type:'region'}).of(fields.country.value)],['province',fields.province.value.trim()],['zone',fields.zone.value],...(occurrenceWrap.hidden?[]:[['occurrence',t(fields.occurrence.value==='earlier'?'first':'second')]])];},
   showError(code){error.textContent=code==='ambiguous_time'?t('dstHint'):code==='nonexistent_time'?t('gap'):code==='invalid_date'?t('invalidDate'):code==='invalid_time'?t('invalidTime'):code==='invalid_timezone'?t('zoneError'):t('invalid');if(code==='ambiguous_time'){occurrenceWrap.hidden=false;fields.occurrence.disabled=false;fields.occurrence.required=true;fields.occurrence.focus();occurrenceWrap.scrollIntoView({block:'center'});}else error.scrollIntoView({block:'center'});},
   name(){return fields.name.value.trim();},prefill(data){for(const [key,value] of Object.entries(data)){if(key==='unknown'){unknown.checked=value;updateUnknown();}else if(key==='country'){fields.country.value=value;fields.country.dispatchEvent(new Event('change'));}else fields[key].value=value;}}
  };
 };
})();
