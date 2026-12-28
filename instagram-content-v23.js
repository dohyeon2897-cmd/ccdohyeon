window.INSTAGRAM_POSTS = [
  {
    "id": "DhVAWehShi8",
    "title": "스트레이트 체형 니트 추천",
    "type": "reel"
  },
  {
    "id": "DhU-024S8Gk",
    "title": "핏 예쁜 겨울 니트 추천",
    "type": "reel"
  },
  {
    "id": "DgkpDT6g_Gr",
    "title": "스트레이트 체형 여리여리 연말룩",
    "type": "reel"
  },
  {
    "id": "DgkpFWugNoq",
    "title": "Winter Daily Look",
    "type": "reel"
  },
  {
    "id": "DgkossFAPfj",
    "title": "겨울 데일리 코디",
    "type": "reel"
  },
  {
    "id": "Df606HKSqlj",
    "title": "겨울 신상 쇼핑 · 실제 착용 후기",
    "type": "reel"
  },
  {
    "id": "Df60ChISI_M",
    "title": "겨울 퍼 아우터 착용 후기",
    "type": "reel"
  },
  {
    "id": "Df6y_olyL58",
    "title": "겨울 아우터 추천",
    "type": "reel"
  },
  {
    "id": "DfnHVeOkvoe",
    "title": "브랜드 첫 제품 함께 골라주세요",
    "type": "p"
  },
  {
    "id": "DfSC-apyNi1",
    "title": "Getting Ready in a Hurry",
    "type": "reel"
  },
  {
    "id": "DfRxUfpSdxf",
    "title": "스트레이트 체형 절대 안 입는 옷 TOP 3",
    "type": "reel"
  },
  {
    "id": "DfRxShHSBVy",
    "title": "허리 스트랩 블라우스 추천",
    "type": "reel"
  }
];

// 영상 아래에 보이는 제품 정보.
// 추가 방법: 게시물 id 아래에 {start:시작초, end:끝초, brand, name, url} 을 넣는다.
// videoSrc 가 있으면 영상만 재생되고 시간 이동이 된다. 없으면 인스타그램 임베드로 열린다.
// url 이 없으면 '구매 링크 등록 예정', note 가 있으면 그 문구가 대신 보인다.
(() => {
  const clovis = no => 'https://clovis.elandmall.co.kr/i/item?itemNo='+no;
  const whoau = no => 'https://whoau.elandmall.co.kr/i/item?itemNo='+no;
  // 브랜드와 제품명은 영상 속 제품 화면에 적힌 그대로.
  const knit = {
    cardigan:{brand:'온즈',name:'Asta cardigan (레이스 브이넥 가디건)',url:'https://zigzag.kr/catalog/products/173337821'},
    flag:{brand:'후아유',name:'USA 아메리칸 플래그 케이블 풀오버 (WHKAG4925F)',url:whoau('2608525141')},
    fur:{brand:'후아유',name:'퍼 오프숄더 풀오버 (WHKAG4V69F)',url:whoau('2610610769')},
    collar:{brand:'클라비스',name:'카라변형 풀오버 (CVKRG4V37Q)',url:clovis('2611650905')},
    raglan:{brand:'클라비스',name:'래글런 니트 (CVKRG4V39Q)',url:clovis('2611651900')},
    vneck:{brand:'클라비스',name:'V넥 레이어드 풀오버 (CVKRG4V38Q)',url:'https://brand.naver.com/clovis/products/13869438885'},
    argyle:{brand:'클라비스',name:'아가일 카라 풀오버 (CVKRG4V16Q)',url:'https://www.elandmall.co.kr/i/item?itemNo=2611649184&lowerVendNo=LV16003596'}
  };
  const at = (start,end,product) => ({start,end,...product});
  const details = {
    'DhVAWehShi8':{videoSrc:'./media/reel-03.mp4',products:[
      at(8,29,knit.vneck),at(29,42,knit.collar),at(42,54,knit.raglan),at(54,66,knit.argyle),
      at(66,77,knit.fur),at(77,98,knit.flag),at(98,118,knit.cardigan)]},
    'DhU-024S8Gk':{videoSrc:'./media/reel-02.mp4',products:[
      at(6,17,knit.cardigan),at(17,23,knit.flag),at(23,32,knit.fur),
      at(32,39,knit.collar),at(39,47,knit.raglan),at(47,58,knit.vneck)]},
    'DgkpDT6g_Gr':{videoSrc:'./media/reel-01.mp4',products:window.CONTENT.instagram[0].products}
  };
  for(const post of window.INSTAGRAM_POSTS)Object.assign(post,{products:[]},details[post.id]);
})();
