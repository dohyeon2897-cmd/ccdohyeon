// Actual public videos and product metadata from the creator's YouTube descriptions.
// End time is the next creator-provided chapter (or the video duration).
(() => {
  const product = (start,end,brand,name,url='') => ({start,end,brand,name,url});
  const linked = (brand,name,url) => ({brand,name,url});
  const zz = id => 'https://zigzag.kr/catalog/products/'+id;
  const cm = id => 'https://www.29cm.co.kr/products/'+id;
  const ohou = id => 'https://store.ohou.se/goods/'+id;
  const modern = id => 'https://modernhouse.elandmall.co.kr/i/item?itemNo='+id;
  const zara = path => 'https://www.zara.com/kr/ko/'+path;
  const post = (id,title,thumbnail,duration,products,extraProducts=[]) => ({
    id:'yt-'+id,youtubeId:id,videoUrl:'https://www.youtube.com/watch?v='+id,
    title,thumbnail,coverStyle:'photo',demo:false,duration,products,extraProducts
  });
  window.CONTENT.youtube = [
    post('_2YDAjBv-Io',
      '옆광대 완벽 커버하는 고급미 뿜뿜✨ 여신머리 고데기법🩷 (뿌리볼륨, 옆머리볼륨)',
      'https://i.ytimg.com/vi/_2YDAjBv-Io/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLB7SLF-JxJnNx88jyfvum6YK-2yvw',
      743,[]),
    post('ZppUNxs_Mxg',
      '스트레이트 체형 여리여리핏 겨울옷❄️ | 지그재그 하울, 체형 보완, 꾸꾸템, 연말룩',
      'https://i.ytimg.com/vi/ZppUNxs_Mxg/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLB3xpIvf5puzWDrZFb2_8t9hJlaWQ',
      829,[
        product(17,132,'블러핏','비비안 하트넥 쉬폰 홀터 오프숄더',zz('172604035')),
        product(132,204,'아이레브','노트 스트라이프 오프숄더 티',zz('173151030')),
        product(204,238,'아이레브','하이틴 플리츠 테니스 스커트',zz('164836558')),
        product(238,324,'아이레브','시어링 시스루 유넥티',zz('172794909')),
        product(324,395,'로스트체리','사키나 레이스 브이넥 배색 7부',zz('165574727')),
        product(395,438,'로스트체리','피네 플로럴 레이스 스퀘어넥 5부 버튼',zz('170123643')),
        product(438,500,'로스트체리','라엘 잔꽃 플로럴 레이스',zz('170585059')),
        product(500,568,'로스트체리','클란드 레이스 트리밍 브이넥',zz('168625926')),
        product(568,608,'로스트체리','글렌다 딥 유넥 크롭 볼레로 가디건 & 튜브탑 셋업',zz('172361456')),
        product(608,674,'오프윤','토미 홀인원 나그랑티 버튼 롤업티셔츠',zz('172173900')),
        product(674,743,'로스트체리','테리사 리본 타이 셔링 스트랩 슬림 긴팔 티셔츠',zz('173052241')),
        product(743,829,'온즈','Odel tee',zz('171860356'))
      ],[
        linked('더예뻐','밴딩 버클스트랩 슬링백힐 스틸레토슬링백 8cm 구두','https://www.coupang.com/vp/products/7878841581?vendorItemId=88595449457'),
        linked('미쏘','폴디드 밴딩 셔링 스커트','https://www.mixxo.com/i/item?itemNo=2611006411&lowerVendNo=LV26000285&pageId=1796205875753'),
        linked('히니크','웨일즈 볼륨업 골반패드 부츠컷 롱 팬츠',zz('165453898')),
        linked('티데일리','여성용 푸린 울 니트 팬던트 숏팬츠','https://www.coupang.com/vp/products/9103676064?vendorItemId=93734682919')
      ]),
    post('s1CO-_CiIgs',
      '크리스마스 기념 방꾸미기♫•*¨*오늘의 집 · 모던하우스 세일 추천템',
      'https://i.ytimg.com/vi/s1CO-_CiIgs/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLB4YyMnS4L4K8FL0uC30YPpDD5RcQ',
      435,[
        linked('','레트로 버섯 단스텐드 무선 충전 터치 테이블 무드등 조명',ohou('1754286')),
        linked('','감성 컬러풀 벨벳 쿠션커버',ohou('198258')),
        linked('','크리스마스트리 더티트리 더벅트리 PE 무장식트리',ohou('4251623')),
        linked('모던하우스','컴피 소프트 러그 아이보리',modern('2508023610')),
        linked('모던하우스','소프트워싱 극세사 싱글 차렵이불 조이풀타탄',modern('2609563941')),
        linked('모던하우스','스웰 알러지케어 베개커버 라크레드',modern('2608548196'))
      ]),
    post('bIdPMEd_1KI',
      '(이구위크🖤) 29cm 블프 기간 꼭 봐야하는! 겨울 세일템 4가지🎄 데일리룩 • 출근룩 | 겨울 아우터, 패션하울, 겨울 룩북, 겨울 코디, 스트레이트 체형 코트, 하객룩',
      'https://i.ytimg.com/vi/bIdPMEd_1KI/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLBtOqSRReaJC1OGy97uv4dZObb1aQ',
      678,[
        product(26,191,'틸아이다이','Fur Reversible Jumper',cm('4259692')),
        product(191,386,'구호플러스','하이넥 벨트 디테일 숏 코트 (라이트 그레이)',cm('4304654')),
        product(386,547,'시스티나','벨티드 핸드메이드 하프 자켓',cm('4278854')),
        product(547,678,'레이브','High-neck Shearling Mustang',cm('3583244'))
      ]),
    post('AY1Sl80zd2A',
      '스트레이트 체형 -5kg 말라보이는 자라 겨울 룩북 총정리.zip 🔥',
      'https://i.ytimg.com/vi/AY1Sl80zd2A/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLBiDOL3uuylmLba8a9YDUgWDCA6rQ',
      617,[
        product(11,151,'ZARA','하이넥 더블 페이스 재킷',zara('high-collar-double-faced-jacket-p03046368.html?v1=610075859')),
        product(151,234,'ZARA','레이스 헴라인 스커트 팬츠',zara('lace-combined-skort-p01165140.html?v1=596820704')),
        product(234,266,'ZARA','페이크 스웨이드 벨트 재킷',zara('-p08490720.html?v1=605502542')),
        product(266,378,'ZARA','골지 긴소매 티셔츠',zara('ribbed-long-sleeve-t-shirt-p03253804.html?v1=547524926')),
        product(378,437,'ZARA','리브 V네크라인 티셔츠',zara('rib-v-neck-t-shirt-p01044638.html?v1=581702172')),
        product(437,509,'ZARA','레이어드 재킷 탑',zara('double-effect-jacket-top-p05644811.html?v1=603363628')),
        product(509,537,'ZARA','레이스 탑 콤비 재킷',zara('combined-lace-top-jacket-p05644315.html?v1=548574475')),
        product(537,617,'ZARA','페이크 레더 뒷면 플리츠 재킷',zara('leather-effect-jacket-with-back-pleats-p05854229.html?v1=603363306'))
      ])
  ];
})();
