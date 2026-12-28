// Add real posts here. Use actual thumbnail URLs, video URLs and product information once available.
window.CONTENT = {
  instagram: [
    {id:"knit-reels",title:"겨울 니트 추천",thumbnail:"",videoUrl:"",products:[]},
    {id:"winter-outfits",title:"겨울 코디",thumbnail:"",videoUrl:"",products:[]},
    {id:"winter-haul",title:"겨울 하울",thumbnail:"",videoUrl:"",products:[]}
  ],
  youtube: [
    {id:"knit-haul",title:"겨울 니트 하울",thumbnail:"",videoUrl:"",products:[]},
    {id:"uniqlo-haul",title:"유니클로 하울",thumbnail:"",videoUrl:"",products:[]},
    {id:"zara-haul",title:"자라 하울",thumbnail:"",videoUrl:"",products:[]}
  ],
  tiktok: [
    {id:"knit-tiktok",title:"겨울 니트 추천",thumbnail:"",videoUrl:"",products:[]},
    {id:"winter-look",title:"겨울 데일리룩",thumbnail:"",videoUrl:"",products:[]},
    {id:"styling",title:"겨울 스타일링",thumbnail:"",videoUrl:"",products:[]}
  ]
};

// Demonstration data only. Replace each demo flag and each product's metadata with
// the creator's actual file or video ID and actual product links.
const SAMPLE_PRODUCTS = [
  {start:235,end:295,brand:"브랜드 A (예시)",name:"아이보리 라펠 니트",url:""},
  {start:295,end:315,brand:"브랜드 B (예시)",name:"애쉬 브라운 슬랙스",url:""},
  {start:315,end:335,brand:"브랜드 C (예시)",name:"블랙 부클레 재킷",url:""}
];
for (const posts of Object.values(window.CONTENT)) {
  for (const [index, post] of posts.entries()) {
    post.demo = true;
    post.thumbnail = './media/covers/' + ['knit','look','jacket'][index] + '.webp';
    post.coverStyle = index === 2 ? 'photo' : 'cutout';
    post.products = SAMPLE_PRODUCTS.map(product=>({...product}));
  }
}

// Actual creator-provided reel. The six look descriptions are visual labels;
// confirmed brand/product names and purchase links can be added later.
Object.assign(window.CONTENT.instagram[0], {
  demo: false,
  title: "스트레이트 체형 추천 · 여리여리 연말룩",
  thumbnail: "./media/covers/real-reel.webp",
  coverStyle: "photo",
  videoSrc: "./media/reel-01.mp4",
  products: [
    {start:5,end:15,brand:"",name:"블랙 홀터넥 상의 · 미니스커트",url:""},
    {start:15,end:26,brand:"",name:"스트라이프 오프숄더 니트 · 미니스커트",url:""},
    {start:26,end:36,brand:"",name:"핑크 시스루 상의 · 데님",url:""},
    {start:36,end:44,brand:"",name:"블랙 볼레로 · 레이어드 탑 · 롱스커트",url:""},
    {start:44,end:52,brand:"",name:"민트 레이어드 반팔 상의 · 데님",url:""},
    {start:52,end:64,brand:"",name:"레드 리본 상의 · 그레이 쇼츠",url:""}
  ]
});

// Additional creator-provided Instagram videos.
Object.assign(window.CONTENT.instagram[1], {
  demo: false,
  title: "예쁜 니트",
  thumbnail: "./media/covers/reel-02.webp",
  coverStyle: "photo",
  videoSrc: "./media/reel-02.mp4",
  products: []
});
Object.assign(window.CONTENT.instagram[2], {
  demo: false,
  title: "겨울 내내 뽕뽑는 니트",
  thumbnail: "./media/covers/reel-03.webp",
  coverStyle: "photo",
  videoSrc: "./media/reel-03.mp4",
  products: []
});
