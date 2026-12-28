// 홈 화면에 추가 안내. 휴대폰에서만, 이미 추가했거나 최근에 닫은 사람에게는 보이지 않는다.
(() => {
  const ua=navigator.userAgent;
  const ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  const android=/Android/.test(ua);
  if(!ios&&!android)return;
  if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;
  const KEY='home-add-until',DAYS=14;
  // 카카오톡에서 넘어온 경우(?add=1): 기다리지 않고 바로 추가 방법을 보여준다.
  const params=new URLSearchParams(location.search),arrived=params.get('add')==='1';
  if(arrived){params.delete('add');const q=params.toString();history.replaceState(history.state,'',location.pathname+(q?'?'+q:''));}
  let snoozed=false;
  try{snoozed=!arrived&&Number(localStorage.getItem(KEY))>Date.now();}catch{}
  const kakao=/KAKAOTALK/i.test(ua);
  const inApp=kakao||/Instagram|FBAN|FBAV|Threads|Barcelona|NAVER\(inapp|Line\/|TikTok|musical_ly|BytedanceWebview|; wv\)/i.test(ua);
  const browser=ios?'Safari':'브라우저';
  let installEvent=null,bar=null;
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;});
  addEventListener('appinstalled',()=>snooze(3650));
  function snooze(days){try{localStorage.setItem(KEY,String(Date.now()+days*864e5));}catch{} bar?.remove();bar=null;}
  function el(tag,cls,html){const n=document.createElement(tag);if(cls)n.className=cls;if(html)n.innerHTML=html;return n;}
  const share='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-label="공유"><path d="M12 15V3m-4 4 4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
  function steps(){
    if(inApp)return ['먼저 '+(ios?'Safari':'Chrome')+'에서 열어주세요',['화면 구석의 <b>⋯</b> 메뉴를 눌러요','<b>외부 브라우저에서 열기</b>를 골라요<small>앱마다 이름이 조금 다를 수 있어요</small>','열린 화면에서 <b>홈 화면에 추가</b>를 다시 눌러요']];
    if(ios)return ['홈 화면에 추가하는 방법',['공유 버튼 '+share+' 을 눌러요<small>안 보이면 ⋯ 버튼 안에 있어요</small>','목록을 내려 <b>홈 화면에 추가</b>를 눌러요','오른쪽 위 <b>추가</b>를 누르면 끝이에요']];
    return ['홈 화면에 추가하는 방법',['브라우저의 <b>⋮</b> 메뉴를 눌러요','<b>홈 화면에 추가</b>를 눌러요','<b>추가</b> 또는 <b>설치</b>를 누르면 끝이에요']];
  }
  function sheet(){
    const [title,list]=steps(),from=document.activeElement;
    const back=el('div','ha-back'),box=el('div','ha-sheet');
    box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',title);
    const h=el('h2');h.textContent=title;const ol=el('ol');list.forEach(t=>ol.append(el('li','','<div>'+t+'</div>')));
    const ok=el('button','ha-go');ok.type='button';ok.textContent='확인';
    const close=()=>{back.remove();removeEventListener('keydown',key);from?.focus?.();};
    const key=e=>{if(e.key==='Escape')close();};
    ok.addEventListener('click',close);back.addEventListener('click',e=>{if(e.target===back)close();});addEventListener('keydown',key);
    box.append(h,ol,ok);back.append(box);document.body.append(back);ok.focus();
  }
  async function go(){
    if(kakao){location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.origin+location.pathname+'?add=1');return;}
    if(installEvent){const e=installEvent;installEvent=null;e.prompt();const r=await e.userChoice;if(r.outcome==='accepted')snooze(3650);return;}
    sheet();
  }
  function show(){
    bar=el('aside','ha-bar');bar.setAttribute('aria-label','홈 화면에 추가 안내');
    const img=el('img');img.src='./icons/icon-192.png';img.alt='';
    const copy=el('div','ha-copy','<strong>cc.dohyeon 바로가기</strong>'+(kakao?browser+'에서 열면 추가할 수 있어요':'홈 화면에서 옷 정보를 바로 보세요'));
    const add=el('button','ha-go');add.type='button';add.textContent=kakao?'열기':'추가';add.setAttribute('aria-label',kakao?browser+'에서 열기':'홈 화면에 추가');add.addEventListener('click',go);
    const x=el('button','ha-x','×');x.type='button';x.setAttribute('aria-label','닫기');x.addEventListener('click',()=>snooze(DAYS));
    bar.append(img,copy,add,x);document.body.append(bar);
  }
  // 닫은 뒤에도 다시 찾을 수 있도록 페이지 맨 아래에 항상 두는 버튼.
  const link=el('button','ha-link','홈 화면에 추가');link.type='button';link.addEventListener('click',go);
  document.getElementById('home').append(link);
  if(snoozed)return;
  if(arrived&&!inApp){show();if(ios)sheet();}
  else setTimeout(show,5000);
})();
