(() => {
  const platforms = ['instagram','youtube','tiktok'];
  const home = document.getElementById('home');
  const feed = document.getElementById('feed');
  const panel = document.getElementById('feed-panel');
  const instagramProfile = document.getElementById('instagram-profile');
  const instagramGrid = document.getElementById('instagram-grid');
  const instagramPosts = window.INSTAGRAM_POSTS;
  function instagramPostUrl(post){return 'https://www.instagram.com/'+post.type+'/'+post.id+'/';}
  // Instagram 과 TikTok 이 함께 쓰는 그리드 한 칸: 썸네일 + 제목
  function gridTile({href,src,title,video}){
    const a=document.createElement('a');
    a.className='grid-item';a.href=href;
    a.setAttribute('aria-label',title+(video?' 영상 재생':' 게시물 보기'));
    const cover=document.createElement('span');cover.className='ig-grid-tile';
    const img=document.createElement('img');img.src=src;img.alt='';img.loading='lazy';img.decoding='async';
    const icon=document.createElement('span');icon.className='ig-type '+(video?'video':'photo');icon.setAttribute('aria-hidden','true');
    cover.append(img,icon);
    const name=document.createElement('span');name.className='grid-title';name.textContent=title;
    a.append(cover,name);return a;
  }
  function instagramGridTile(post){
    return gridTile({href:'?'+new URLSearchParams({platform:'instagram',reel:post.id}),src:'./media/instagram/'+post.id+'.webp',title:post.title,video:post.type==='reel'});
  }
  function tiktokGridTile(post){
    return gridTile({href:url('tiktok',post.id),src:post.thumbnail,title:post.title,video:true});
  }
  function instagramDetail(post){
    return {...post,demo:false,isInstagram:true,thumbnail:'./media/instagram/'+(post.videoSrc?'posters/':'')+post.id+'.webp',videoUrl:instagramPostUrl(post)};
  }
  function makeInstagramEmbed(node,post){
    node.className='ig-embed';
    const iframe=document.createElement('iframe');
    iframe.className='ig-embed-frame'+(post.type==='p'?' photo':'');
    iframe.src=instagramPostUrl(post)+'embed/';iframe.title=post.title+' · Instagram';
    iframe.allow='autoplay; fullscreen; encrypted-media; picture-in-picture';iframe.allowFullscreen=true;
    iframe.setAttribute('scrolling','yes');
    node.append(iframe);
    return {seek:null,dispose:()=>iframe.remove()};
  }
  const detail = document.getElementById('detail');
  const masthead = document.querySelector('.masthead');
  const tabs = Array.from(document.querySelectorAll('[role=tab]'));
  const data = window.CONTENT;
  const url = (platform, post) => '?' + new URLSearchParams(post ? {platform,post} : {platform});
  let disposePlayer = ()=>{};
  // 시험 중: ?player=mini | split | cards 로 들어온 사람에게만 켜진다. ?player=off 로 끈다.
  const PLAYER_MODES=['mini','split','cards'];
  let playerMode='';
  try{
    const asked=new URLSearchParams(location.search).get('player');
    if(asked==='off')sessionStorage.removeItem('player');
    else if(PLAYER_MODES.includes(asked))sessionStorage.setItem('player',asked);
    playerMode=sessionStorage.getItem('player')||'';
    if(!PLAYER_MODES.includes(playerMode))playerMode='';
  }catch{}
  function modeSwitch(){
    const box=document.createElement('div');box.className='mode-switch';box.setAttribute('role','group');box.setAttribute('aria-label','시험용 화면 바꾸기');
    PLAYER_MODES.forEach((mode,i)=>{
      const b=document.createElement('button');b.type='button';b.textContent=String(i+1);b.setAttribute('aria-pressed',String(mode===playerMode));
      b.addEventListener('click',()=>{playerMode=mode;try{sessionStorage.setItem('player',mode);}catch{} render();scrollTo(0,0);});
      box.append(b);
    });
    return box;
  }
  // 영상 바로 아래에서 옆으로 넘기는 제품 카드. 넘기면 그 장면으로 이동하고, 영상이 진행되면 카드도 따라간다.
  function makeCards(node,products,seek){
    const wrap=document.createElement('section');wrap.className='card-rail-wrap';wrap.setAttribute('aria-label','영상 속 제품 정보');
    const rail=document.createElement('div');rail.className='card-rail';rail.tabIndex=0;
    let current=-1,timer=0,hold=0;
    const cards=products.map((product,i)=>{
      const card=document.createElement('article');card.className='rail-card';
      const go=document.createElement('button');go.type='button';go.className='rail-go';
      const time=document.createElement('span');time.className='rail-time';time.textContent=(i+1)+'/'+products.length+' · '+fmt(product.start)+(product.brand?' · '+product.brand:'');
      const name=document.createElement('span');name.className='rail-name';name.textContent=product.name||product.brand||'상품명';
      go.append(time,name);go.addEventListener('click',()=>choose(i));card.append(go);
      if(product.url){const buy=document.createElement('a');buy.className='mini-buy';buy.href=product.url;buy.target='_blank';buy.rel='noopener noreferrer sponsored';buy.textContent='구매하기';buy.setAttribute('aria-label',(product.name||'상품')+' 구매 링크');card.append(buy);}
      else{const soon=document.createElement('span');soon.className='rail-soon';soon.textContent=product.note||'링크 준비 중';card.append(soon);}
      rail.append(card);return card;
    });
    function mark(i){current=i;cards.forEach((c,n)=>{c.dataset.current=String(n===i);});}
    function slide(i){rail.scrollTo({left:cards[i].offsetLeft-(rail.clientWidth-cards[i].offsetWidth)/2,behavior:'smooth'});}
    function choose(i){mark(i);hold=Date.now()+2500;slide(i);seek(products[i].start);}
    function nearest(){const mid=rail.scrollLeft+rail.clientWidth/2;let best=0,gap=1e9;cards.forEach((c,i)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<gap){gap=d;best=i;}});return best;}
    let touched=false;
    ['pointerdown','touchstart','wheel','keydown'].forEach(t=>rail.addEventListener(t,()=>{touched=true;},{passive:true}));
    rail.addEventListener('scroll',()=>{clearTimeout(timer);timer=setTimeout(()=>{
      if(!touched)return;touched=false;const i=nearest();
      if(i!==current){mark(i);hold=Date.now()+2500;seek(products[i].start);}
    },160);},{passive:true});
    wrap.append(rail);node.after(wrap);
    return {sync(time){
      const i=products.findIndex(p=>time>=p.start&&time<p.end);
      if(i===current){hold=0;return;}
      if(i<0||touched||Date.now()<hold)return;
      mark(i);slide(i);
    },dispose(){clearTimeout(timer);}};
  }
  // 세로 영상: 아래로 내리면 위쪽 바에 작은 영상 + 지금 나오는 제품을 보여준다.
  function makeMiniBar(node,post){
    const slot=document.createElement('div');slot.className='player-slot';
    if(post.thumbnail)slot.style.setProperty('--poster','url("'+new URL(post.thumbnail,location.href).href+'")');
    node.before(slot);slot.append(node);
    const bar=document.createElement('div');bar.className='mini-bar';bar.hidden=true;
    const info=document.createElement('div');info.className='mini-info';
    const label=document.createElement('p');label.className='mini-label';
    const name=document.createElement('p');name.className='mini-name';
    const actions=document.createElement('div');actions.className='mini-actions';
    const buy=document.createElement('a');buy.className='mini-buy';buy.target='_blank';buy.rel='noopener noreferrer sponsored';buy.textContent='구매하기';
    const big=document.createElement('button');big.type='button';big.className='mini-big';big.textContent='크게 보기';
    big.addEventListener('click',()=>slot.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
    actions.append(buy,big);info.append(label,name,actions);bar.append(info);slot.append(bar);
    let mini=false,shown;
    function show(product){
      if(product===shown)return;shown=product;
      label.textContent=product?[fmt(product.start)+' ~ '+fmt(product.end),product.brand].filter(Boolean).join(' · '):'영상 속 제품';
      name.textContent=product?product.name:'시간을 누르면 여기서 바로 보여요';
      buy.hidden=!product?.url;if(product?.url)buy.href=product.url;
    }
    const video=node.querySelector('video');
    function update(){
      const next=slot.getBoundingClientRect().bottom<Math.min(300,innerHeight*.42);
      if(next===mini)return;mini=next;
      slot.classList.toggle('is-mini',mini);bar.hidden=!mini;
      if(video)video.controls=!mini&&video.readyState>0;
    }
    video?.addEventListener('loadedmetadata',()=>{if(mini)video.controls=false;});
    video?.addEventListener('click',e=>{if(!mini)return;e.preventDefault();video.paused?video.play().catch(()=>{}):video.pause();});
    show(null);addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
    return {show,dispose(){removeEventListener('scroll',update);removeEventListener('resize',update);}};
  }
  let ytLoader;
  function fmt(sec) {
    return String(Math.floor(sec/60)).padStart(2,'0') + ':' + String(Math.floor(sec%60)).padStart(2,'0');
  }
  function placeholder(item) {
    if (item.thumbnail) {
      const img = document.createElement('img');
      img.src=item.thumbnail; img.alt=item.title; img.loading='lazy';
      return img;
    }
    const wrap=document.createElement('div'); wrap.className='placeholder';
    const span=document.createElement('span'); span.textContent=item.title+' · 썸네일 미등록';
    wrap.append(span);
    return wrap;
  }
  function tile(item, platform) {
    const a=document.createElement('a');a.className='tile';
    a.href=url(platform,item.id);
    a.setAttribute('aria-label',item.title+' 상세 보기');
    const cover=document.createElement('div');cover.className='cover '+(item.coverStyle||'');
    cover.append(placeholder(item));
    if(item.demo){
      const label=document.createElement('span');label.className='cover-label';label.textContent='미리보기';cover.append(label);
      if(platform==='youtube'&&item.coverStyle==='cutout'){const overlay=document.createElement('span');overlay.className='cover-title';overlay.textContent=item.title;cover.append(overlay);}
    }
    const meta=document.createElement('div');meta.className='card-meta';
    const title=document.createElement('span');title.className='card-title';title.textContent=item.title;
    const action=document.createElement('span');action.className='card-action';action.textContent='제품 정보';
    meta.append(title,action);a.append(cover,meta);return a;
  }
  function playerMessage(node,text) {
    const p=document.createElement('div');p.className='player-message';p.textContent=text;
    node.replaceChildren(p);
  }
  function parseYoutube(post) {
    if(post.youtubeId && /^[\w-]{11}$/.test(post.youtubeId))return post.youtubeId;
    try {
      const u=new URL(post.videoUrl);
      if(u.hostname==='youtu.be') return u.pathname.slice(1).split('/')[0];
      if(/(^|\.)youtube\.com$/.test(u.hostname)) return u.searchParams.get('v') || u.pathname.match(/\/(?:shorts|embed)\/([\w-]{11})/)?.[1];
    } catch {}
    return null;
  }
  function parseTiktok(post) {
    if(post.tiktokId && /^\d+$/.test(post.tiktokId))return post.tiktokId;
    try {const u=new URL(post.videoUrl);if(/(^|\.)tiktok\.com$/.test(u.hostname))return u.pathname.match(/\/video\/(\d+)/)?.[1];}catch{}
    return null;
  }
  function loadYouTube(){
    if(window.YT?.Player)return Promise.resolve(window.YT);
    if(!ytLoader)ytLoader=new Promise((resolve,reject)=>{
      const previous=window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady=()=>{previous?.();resolve(window.YT);};
      const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';
      script.onerror=()=>reject(new Error('YouTube unavailable'));document.head.append(script);
    }).catch(err=>{ytLoader=null;throw err;});
    return ytLoader;
  }
  function makePlayer(node,platform,post,onTime,errorStatus){
    const source=post.videoSrc || (post.demo ? './media/demo-'+(platform==='youtube'?'horizontal':'vertical')+'.mp4' : '');
    if(source){
      const v=document.createElement('video');
      v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');
      v.preload='auto';
      if(post.thumbnail)v.poster=post.thumbnail;
      v.setAttribute('aria-label',post.demo?'타임스탬프 무음 테스트 영상':post.title);
      node.append(v);

      // The private static host does not reliably provide a seekable byte range
      // for MP4s. Fetch local media once as a Blob so the browser can seek to
      // any timestamp (including on Safari/mobile) without server Range requests.
      const status=document.createElement('div');
      status.className='video-load-status';status.setAttribute('role','status');
      const action=document.createElement('button');
      action.type='button';action.className='video-play-action';action.hidden=true;
      node.append(status,action);
      let objectUrl=null,controller=null,disposed=false,ready=false,pending=null,failed=false;
      function showStatus(message){status.textContent=message;status.hidden=!message;}
      function showAction(label,retry=false){
        action.textContent=retry?'다시 불러오기':'▶';
        action.setAttribute('aria-label',label);action.dataset.retry=String(retry);action.hidden=false;
      }
      function fail(message){
        if(disposed)return;
        ready=false;failed=true;v.controls=false;
        showStatus(message);showAction('영상 다시 불러오기',true);
        errorStatus(message);
      }
      function play(){
        if(disposed||!ready)return;
        action.hidden=true;
        const promise=v.play();
        if(promise)promise.catch(()=>{
          if(disposed)return;
          showAction('영상 재생');errorStatus('가운데 재생 버튼을 눌러 계속 재생할 수 있어요.');
        });
      }
      function start(time){
        if(!ready){pending=time;if(failed)load();return;}
        const max=Number.isFinite(v.duration)?Math.max(0,v.duration-.1):time;
        try{v.currentTime=Math.max(0,Math.min(time,max));}
        catch{pending=time;return;}
        onTime(v.currentTime);
        play();
      }
      function release(){
        if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl=null;}
      }
      async function load(){
        if(disposed)return;
        controller?.abort();
        controller=new AbortController();
        const attempt=controller;
        ready=false;failed=false;v.controls=false;
        action.hidden=true;showStatus('영상 불러오는 중…');errorStatus('');
        v.removeAttribute('src');v.load();release();
        try{
          const response=await fetch(source,{credentials:'same-origin',signal:attempt.signal});
          if(!response.ok)throw new Error('Media '+response.status);
          const file=await response.blob();
          if(disposed||attempt!==controller)return;
          if(!file.size||(/html|json/.test(file.type)))throw new Error('Invalid media response');
          objectUrl=URL.createObjectURL(file.type==='video/mp4'?file:new Blob([file],{type:'video/mp4'}));
          v.src=objectUrl;v.load();
        }catch(err){
          if(disposed||attempt!==controller||err.name==='AbortError')return;
          fail('영상을 불러오지 못했어요. 다시 시도해 주세요.');
        }
      }
      v.addEventListener('loadedmetadata',()=>{
        if(disposed||!objectUrl)return;
        ready=true;failed=false;v.controls=true;
        showStatus('');errorStatus('');
        if(pending!==null){const time=pending;pending=null;start(time);}
        else showAction('영상 재생');
      });
      v.addEventListener('timeupdate',()=>{if(!v.seeking)onTime(v.currentTime);});
      v.addEventListener('seeked',()=>onTime(v.currentTime));
      v.addEventListener('playing',()=>{action.hidden=true;showStatus('');errorStatus('');});
      v.addEventListener('pause',()=>{if(ready&&!disposed)showAction('영상 재생');});
      v.addEventListener('ended',()=>{if(ready&&!disposed)showAction('영상 다시 재생');});
      v.addEventListener('error',()=>{if(objectUrl&&!disposed)fail('영상 재생에 문제가 생겼어요. 다시 시도해 주세요.');});
      action.addEventListener('click',()=>{if(failed)load();else play();});
      load();
      return {seek:start,dispose:()=>{disposed=true;controller?.abort();v.pause();v.removeAttribute('src');v.load();release();}};
    }
    const youtubeId=parseYoutube(post);
    if(youtubeId && /^[\w-]{11}$/.test(youtubeId)){
      let player=null, ready=false, pending=null, disposed=false, failed=false, poll=0, timeout=0, playCheck=0;
      const frame=document.createElement('iframe');
      frame.id='youtube-video-player';frame.title=post.title;
      frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';
      const embedUrl=new URL('https://www.youtube.com/embed/'+youtubeId);
      embedUrl.search=new URLSearchParams({enablejsapi:'1',playsinline:'1',rel:'0',origin:location.origin}).toString();
      frame.src=embedUrl.href;node.append(frame);
      const originalUrl=time=>'https://www.youtube.com/watch?v='+youtubeId+(time?'&t='+Math.floor(time)+'s':'');
      function fallback(message){
        if(disposed)return;
        failed=true;ready=false;errorStatus(message);
        if(pending!==null){
          const selected=pending;pending=null;
          const link=document.querySelector('.watch-original');
          if(link)link.href=originalUrl(selected);
        }
      }
      timeout=window.setTimeout(()=>{if(!ready&&!disposed)fallback('플레이어 연결이 지연되고 있어요. 아래 YouTube에서 보기로 재생할 수 있어요.');},10000);
      loadYouTube().then(YT=>{
        if(disposed)return;
        player=new YT.Player(frame,{
          events:{
            onReady(){
              if(disposed)return;
              clearTimeout(timeout);ready=true;failed=false;errorStatus('');
              poll=window.setInterval(()=>{try{const t=player.getCurrentTime();if(Number.isFinite(t))onTime(t);}catch{}},300);
              if(pending!==null){const t=pending;pending=null;seek(t);}
            },
            onError(){clearTimeout(playCheck);fallback('이 환경에서는 유튜브 내장 재생이 제한될 수 있어요. 아래 YouTube에서 보기로 이어서 시청할 수 있어요.');},
            onAutoplayBlocked(){errorStatus('영상의 재생 버튼을 눌러 계속 시청할 수 있어요.');}
          }
        });
      }).catch(()=>fallback('유튜브 플레이어에 연결하지 못했어요. 아래 YouTube에서 보기로 시청할 수 있어요.'));
      function seek(time){
        const original=document.querySelector('.watch-original');
        if(original){original.href=originalUrl(time);original.textContent='YouTube에서 '+fmt(time)+'부터 보기';}
        if(failed){window.open(originalUrl(time),'_blank','noopener,noreferrer');return;}
        if(!ready){pending=time;errorStatus('영상 준비 중이에요. 연결되면 선택한 구간으로 이동합니다.');return;}
        try{
          player.seekTo(time,true);player.playVideo();
          clearTimeout(playCheck);
          playCheck=window.setTimeout(()=>{
            if(disposed)return;
            try{
              const state=player.getPlayerState(),current=player.getCurrentTime();
              if(state===3||state===-1||!Number.isFinite(current)||current<time-2)errorStatus('내장 영상 재생이 지연되고 있어요. 위 YouTube에서 보기 링크를 누르면 선택한 구간을 바로 열 수 있어요.');
            }catch{errorStatus('YouTube에서 보기로 선택한 구간을 시청하세요.');}
          },7000);
        }catch{fallback('YouTube에서 보기로 선택한 구간을 시청하세요.');}
      }
      return {seek,dispose:()=>{disposed=true;clearTimeout(timeout);clearTimeout(playCheck);clearInterval(poll);player?.destroy();}};
    }
    const tiktokId=parseTiktok(post);
    if(tiktokId){
      const origin='https://www.tiktok.com';
      const frame=document.createElement('iframe');frame.src=origin+'/player/v1/'+tiktokId+'?autoplay=0&controls=1';frame.allow='autoplay; fullscreen';frame.allowFullscreen=true;frame.title=post.title;node.append(frame);
      let ready=false,pending=null;
      const timeout=window.setTimeout(()=>{if(!ready)errorStatus('영상이 열리지 않으면 TikTok에서 보기 링크를 이용해 주세요.');},9000);
      frame.addEventListener('error',()=>errorStatus('영상이 열리지 않으면 TikTok에서 보기 링크를 이용해 주세요.'));
      function message(type,value){frame.contentWindow?.postMessage({type,value,'x-tiktok-player':true},origin);}
      function seek(time){if(!ready){pending=time;return;}message('seekTo',time);message('play');}
      function receive(e){
        if(e.origin!==origin||e.source!==frame.contentWindow||!e.data||!e.data['x-tiktok-player'])return;
        if(e.data.type==='onPlayerReady'){ready=true;clearTimeout(timeout);errorStatus('');if(pending!==null){const t=pending;pending=null;seek(t);}}
        else if(e.data.type==='onCurrentTime')onTime(Number(e.data.value?.currentTime));
        else if(e.data.type==='onPlayerError')errorStatus('틱톡 영상 재생 상태를 확인해주세요.');
      }
      window.addEventListener('message',receive);
      return {seek,dispose:()=>{clearTimeout(timeout);window.removeEventListener('message',receive);}};
    }
    playerMessage(node,'원본 영상 파일을 연결하면 타임스탬프 이동 기능을 이용할 수 있어요.');
    return {seek:null,dispose:()=>{}};
  }
  function render() {
    disposePlayer(); disposePlayer=()=>{};
    const params=new URLSearchParams(location.search);
    const platform=platforms.includes(params.get('platform'))?params.get('platform'):'instagram';
    const posts=platform==='tiktok'?data[platform].filter(x=>!x.demo):data[platform];
    const reel=platform==='instagram'?instagramPosts.find(x=>x.id===params.get('reel')):null;
    const post=reel?instagramDetail(reel):posts.find(x=>x.id===params.get('post'));
    tabs.forEach(t=>{
      const active=t.dataset.platform===platform;
      t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;
    });
    if(!post){
      masthead.hidden=false;detail.hidden=true;home.hidden=false;
      feed.className=platform==='tiktok'?'instagram-grid':'feed '+platform;
      panel.setAttribute('aria-labelledby','tab-'+platform);
      instagramProfile.hidden=platform!=='instagram';
      instagramGrid.hidden=platform!=='instagram';
      document.getElementById('youtube-profile').hidden=platform!=='youtube';
      document.getElementById('tiktok-profile').hidden=platform!=='tiktok';
      feed.replaceChildren(...(platform==='instagram'?[]:posts.map(item=>platform==='tiktok'?tiktokGridTile(item):tile(item,platform))));
      if(platform==='instagram'){
        if(!instagramGrid.childElementCount)instagramGrid.replaceChildren(...instagramPosts.map(instagramGridTile));
      }
      document.title='cc.dohyeon';return;
    }
    masthead.hidden=true;home.hidden=true;detail.hidden=false;
    document.title=post.title+' | cc.dohyeon';
    const nav=document.createElement('div');nav.className='detail-nav';
    const back=document.createElement('a');back.className='back';back.href=url(platform);back.textContent='←';back.setAttribute('aria-label','목록으로 돌아가기');nav.append(back);
    const logo=document.createElement('a');logo.className='detail-brand';logo.href='./';logo.setAttribute('aria-label','cc.dohyeon 홈');
    logo.append(document.createTextNode('cc'));const dot=document.createElement('span');dot.className='brand-dot';dot.textContent='.';logo.append(dot,document.createTextNode('dohyeon'));nav.append(logo);
    const badge=document.createElement('span');badge.className='demo-badge';badge.textContent=post.demo?'테스트 영상':'';nav.append(badge);
    const title=document.createElement('h1');title.textContent=post.title;
    const playerNode=document.createElement('div');playerNode.className='player '+platform;
    const intro=document.createElement('div');intro.className='detail-intro';
    const hasTimed=(post.products||[]).some(p=>Number.isFinite(p.start)&&Number.isFinite(p.end)&&p.end>p.start);
    const hint=document.createElement('p');
    hint.textContent=hasTimed?'시간을 누르면 영상이 해당 장면으로 이동해요.':'';
    hint.hidden=!hasTimed;
    intro.append(title,hint);
    if(!post.demo&&post.videoUrl){
      const original=document.createElement('a');original.className='watch-original';original.href=post.videoUrl;
      original.target='_blank';original.rel='noopener noreferrer';original.textContent={instagram:'Instagram',youtube:'YouTube',tiktok:'TikTok'}[platform]+'에서 보기';
      intro.append(original);
    }
    const feedback=document.createElement('p');feedback.className='sr-only';feedback.setAttribute('role','status');
    const errorStatus=document.createElement('p');errorStatus.hidden=true;errorStatus.style.marginTop='12px';errorStatus.style.fontSize='13px';errorStatus.setAttribute('role','status');
    const list=document.createElement('section');list.className='product-list';list.setAttribute('aria-label','영상 속 제품 정보');
    detail.replaceChildren(nav,playerNode,intro,feedback,errorStatus,list);
    const entries=(post.products || []).filter(p=>p.name||p.brand);
    const extras=(post.extraProducts||[]).filter(p=>p.name||p.brand);
    let rows=[];
    let miniBar=null,cardRail=null;
    const syncProducts=time=>{
      if(!Number.isFinite(time))return;
      cardRail?.sync(time);
      miniBar?.show(rows.find(({product})=>time>=product.start&&time<product.end)?.product||null);
      for(const entry of rows){const active=time>=entry.product.start&&time<entry.product.end;entry.row.dataset.current=String(active);entry.button.setAttribute('aria-pressed',String(active));}
    };
    const adapter=post.isInstagram&&!post.videoSrc?makeInstagramEmbed(playerNode,post):makePlayer(playerNode,platform,post,syncProducts,msg=>{errorStatus.textContent=msg;errorStatus.hidden=!msg;});
    disposePlayer=adapter.dispose;
    const canFollow=Boolean(playerMode&&adapter.seek&&hasTimed);
    const wide=platform==='youtube';
    const cardMode=canFollow&&playerMode==='cards';
    const pinned=(canFollow&&(playerMode==='split'||(wide&&playerMode==='mini')))||cardMode;
    if(playerMode)nav.lastChild.replaceWith(modeSwitch());
    if(pinned){
      playerNode.classList.add(wide?'is-pinned':cardMode?'is-stage':'is-split');
      if(!wide&&post.thumbnail)playerNode.style.setProperty('--poster','url("'+new URL(post.thumbnail,location.href).href+'")');
    }
    if(cardMode){
      cardRail=makeCards(playerNode,entries.filter(p=>Number.isFinite(p.start)),time=>{errorStatus.hidden=true;adapter.seek(time);});
      hint.textContent='카드를 옆으로 넘기면 영상이 해당 장면으로 이동해요.';
      disposePlayer=()=>{cardRail.dispose();adapter.dispose();};
    }else if(canFollow&&playerMode==='mini'&&!wide){
      miniBar=makeMiniBar(playerNode,post);
      disposePlayer=()=>{miniBar.dispose();adapter.dispose();};
    }
    if(post.type==='p'&&!entries.length)list.hidden=true;
    if(!entries.length&&!extras.length){const empty=document.createElement('p');empty.className='empty-product';empty.textContent='제품 정보는 등록 후 제공됩니다.';list.append(empty);}
    function addProduct(product,container){
      const row=document.createElement('article');row.className='product';
      const timed=Number.isFinite(product.start)&&Number.isFinite(product.end)&&product.end>product.start;
      if(timed){
        const button=document.createElement('button');button.type='button';button.className='timestamp';button.textContent=fmt(product.start)+' ~ '+fmt(product.end);button.setAttribute('aria-label',fmt(product.start)+'부터 '+fmt(product.end)+'까지 영상 구간 재생');button.setAttribute('aria-pressed','false');button.disabled=!adapter.seek;
        button.addEventListener('click',()=>{
          errorStatus.hidden=true;
          adapter.seek(product.start);syncProducts(product.start);
          feedback.textContent=fmt(product.start)+' 재생 위치로 이동합니다.';
          if(!pinned&&!miniBar)playerNode.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
        });
        row.append(button);rows.push({product,row,button});
      }else row.classList.add('no-time');
      const copy=document.createElement('div');copy.className='product-copy';
      if(product.brand){const brand=document.createElement('p');brand.className='brand-name';brand.textContent=product.brand;copy.append(brand);}
      const name=document.createElement('p');name.className='product-name';name.textContent=product.name || product.brand || '상품명';copy.append(name);
      row.append(copy);
      if(product.url){
        const purchase=document.createElement('a');purchase.className='purchase';purchase.href=product.url;purchase.target='_blank';purchase.rel='noopener noreferrer sponsored';purchase.textContent='구매하기';purchase.setAttribute('aria-label',(product.name||product.brand||'상품')+' 구매 링크');row.append(purchase);
      }else{const pending=document.createElement('span');pending.className='purchase unavailable';pending.textContent=product.note||'구매 링크 등록 예정';row.append(pending);}
      container.append(row);
    }
    (cardMode?entries.filter(p=>!Number.isFinite(p.start)):entries).forEach(product=>addProduct(product,list));
    if(cardMode&&!list.childElementCount&&!extras.length)list.hidden=true;
    if(extras.length){
      const extraHeading=document.createElement('h2');extraHeading.className='extra-heading';extraHeading.textContent='함께 코디한 제품';
      list.append(extraHeading);
      extras.forEach(product=>addProduct(product,list));
    }
  }
  function navigate(next) {history.pushState({},'',next);render();window.scrollTo(0,0);}
  tabs.forEach(t=>{
    t.addEventListener('click',()=>navigate(url(t.dataset.platform)));
    t.addEventListener('keydown',e=>{
      let n=platforms.indexOf(t.dataset.platform);
      if(e.key==='ArrowRight')n=(n+1)%platforms.length;
      else if(e.key==='ArrowLeft')n=(n+platforms.length-1)%platforms.length;
      else if(e.key==='Home')n=0;
      else if(e.key==='End')n=platforms.length-1;
      else return;
      e.preventDefault();navigate(url(platforms[n]));tabs[n].focus();
    });
  });
  document.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target==='_blank')return;
    const target=new URL(a.href,location.href);
    if(target.origin===location.origin&&target.pathname===location.pathname){e.preventDefault();navigate(target.pathname+target.search);}
  });
  window.addEventListener('popstate',render);render();
})();
