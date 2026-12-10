// Optional fictional prefill only. All consultations now use the local calculator.
(() => {
 if(new URLSearchParams(location.search).get('sample')!=='1')return;
 const ko=document.documentElement.lang==='ko',get=id=>document.getElementById(id);
 get('reading-name').value=ko?'가상 방문자':'Sample Guest';get('birth-date').value='1990-01-15';get('birth-time').value='12:00';get('birth-country').value='KR';get('birth-country').dispatchEvent(new Event('change'));get('birth-province').value=ko?'서울특별시':'Seoul';
 const note=get('sample-flow-note');note.hidden=false;note.textContent=ko?'가상 정보가 미리 입력되었습니다. 자유롭게 수정한 뒤 성별을 선택하고 약관에 동의해 주세요.':'Fictional details are prefilled. You can change them, choose male or female, and review the terms.';
})();
