'use strict';
const $=s=>document.querySelector(s);
const groups=[
 {id:'all',name:'全部航空公司',short:'全部',en:'All airlines'},
 {id:'star',name:'星空聯盟',en:'Star Alliance',about:'1997 年由五家航空公司共同成立。韓亞航空於 2026 年 12 月 16 日退出，其沿革及會員轉換資訊可搜尋「韓亞」。',link:'https://www.evaair.com/zh-tw/about-eva-air/news/star-alliance-press-releases/2026-06-23-oz-news.html'},
 {id:'sky',name:'天合聯盟',en:'SkyTeam',about:'2000 年成立，華航於 2011 年加入，成為台灣首家加入國際航空聯盟的航空公司。',link:'https://www.vietnamairlines.com/tw/zh-tw/skyteam'},
 {id:'one',name:'寰宇一家',en:'oneworld',about:'聯盟列有 15 個正式成員。阿拉斯加航空與夏威夷航空合列為一個成員，圖鑑保留兩個品牌供查詢，合計 16 筆。',link:'https://www.oneworld.com/news/its-a-wrap-oneworld-recaps-a-year-of-growth-innovation-and-industry-recognition'},
 {id:'indie',name:'獨立航空',en:'Independent',about:'本區收錄未加入三大聯盟的航空公司，區域及低成本業者另列。「航空夥伴」列出其他可累積的計畫，「共用計畫」代表使用同一個會員帳戶。點計畫名稱可查看限制。'},
 {id:'regional',name:'區域航空',en:'Regional',about:'選列各國主要區域航空，涵蓋城際、離島及鄰近國家的定期客運。集團接駁航班的承運資訊可在所屬航空公司的「基本資料」查詢。'},
 {id:'low',name:'廉價航空',en:'Low-cost carriers',about:'以低成本模式營運的航空公司，常把行李、餐點與選位分開計價。母公司的聯盟資格不會自動延伸到旗下廉航。'}
];
const regions={台灣:'Taiwan TW',日本:'Japan JP',香港:'Hong Kong HK',新加坡:'Singapore SG',泰國:'Thailand TH',美國:'United States USA US',法國:'France FR',荷蘭:'Netherlands NL',越南:'Vietnam VN',英國:'UK United Kingdom GB',卡達:'Qatar QA',澳洲:'Australia AU',阿拉伯聯合大公國:'阿聯 阿聯酋 UAE United Arab Emirates AE',菲律賓:'Philippines PH'};
Object.assign(regions,{'中國大陸':'中國 China CN 大陸',加拿大:'Canada',印度:'India',紐西蘭:'New Zealand',奧地利:'Austria',哥倫比亞:'Colombia',比利時:'Belgium',巴拿馬:'Panama',克羅埃西亞:'Croatia 克羅地亞',埃及:'Egypt',衣索比亞:'Ethiopia',義大利:'Italy 意大利',波蘭:'Poland',德國:'Germany',南非:'South Africa',瑞士:'Switzerland',葡萄牙:'Portugal',土耳其:'Türkiye Turkey',阿根廷:'Argentina',墨西哥:'Mexico',西班牙:'Spain',印尼:'Indonesia 印度尼西亞',肯亞:'Kenya',韓國:'Korea 南韓',黎巴嫩:'Lebanon',沙烏地阿拉伯:'Saudi Arabia',羅馬尼亞:'Romania',斐濟:'Fiji',芬蘭:'Finland',馬來西亞:'Malaysia',阿曼:'Oman',摩洛哥:'Morocco',約旦:'Jordan',斯里蘭卡:'Sri Lanka',愛爾蘭:'Ireland',希臘:'Greece','丹麥／挪威／瑞典':'Denmark Norway Sweden'});
const icons={
past:'<path d="M3 4v6h6M3.5 9.3a9 9 0 1 1 .8 7.3M12 7v5l3 2"/>',
carry:'<rect x="3" y="9" width="18" height="11" rx="3"/><path d="M8 9V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3M7.5 9v11m9-11v11"/>',
case:'<rect x="5" y="6" width="14" height="14" rx="3"/><path d="M9 6V2h6v4M9 10v6m6-6v6M8 20v2m8-2v2"/>',
card:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',
regional:'<g stroke="#127a98"><circle cx="5" cy="16" r="2.4"/><circle cx="19" cy="6" r="2.4"/><path d="M7.4 16h8a3 3 0 1 0 0-6H9a2 2 0 0 1 0-4h7.6"/></g>',
all:'<g fill="currentColor" stroke="none"><rect x="3" y="3" width="7.9" height="7.9" rx="1.6"/><rect x="13.1" y="3" width="7.9" height="7.9" rx="1.6"/><rect x="3" y="13.1" width="7.9" height="7.9" rx="1.6"/><rect x="13.1" y="13.1" width="7.9" height="7.9" rx="1.6"/></g>',
star:Array.from({length:5},(_,i)=>'<g transform="rotate('+(72*i)+' 12 12)" stroke="none"><path d="M12 0.6 8.1 7.1 12 8.9Z" fill="#263548"/><path d="M12 0.6 15.9 7.1 12 8.9Z" fill="#8494a7"/></g>').join(''),
sky:'<circle cx="12" cy="12" r="10.6" fill="#174da2" stroke="none"/><path d="M4 12C10 1 14 21 20 10M4 14C10 3 14 23 20 12M5 16C10 7 14 23 19 15" stroke="#fff" stroke-width="1.05"/>',
one:'<circle cx="12" cy="12" r="10.8" fill="#5645b4" stroke="none"/><path d="M4.5 11.5a8 8 0 0 1 14-4" stroke="#b8b5ff" stroke-width="1.2"/><text x="12" y="15.4" text-anchor="middle" fill="#fff" stroke="none" font-size="8.5" font-weight="600" letter-spacing="-.2">one</text>',
indie:'<path d="m21 3-7 17-3.7-6.4L4 10Z" stroke="#067965" stroke-width="1.8"/><path d="m11 13 9-9" stroke="#067965"/>',
low:'<g stroke="#c46323"><path d="M3 12V4h8l10 10-8 8Z"/><circle cx="7.5" cy="8.3" r="1.2"/><path d="m11 16 6-2"/></g>',
down:'<path d="m6 9 6 6 6-6"/>',
add:'<path d="M5 12h14M12 5v14"/>',
pin:'<path d="M19.5 10c0 5-7.5 11-7.5 11S4.5 15 4.5 10A7.5 7.5 0 1 1 19.5 10Z"/><circle cx="12" cy="10" r="2.5"/>'
};
function icon(id){return '<svg class="ic '+id+'" aria-hidden="true" viewBox="0 0 24 24">'+icons[id]+'</svg>'}
function esc(s){return String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))}
const findGroup=id=>groups.find(g=>g.id===id);
const primary=a=>a.category||a.alliance||(a.lcc?'low':a.regional?'regional':'indie');
const matchGroup=(a,id)=>id==='all'||primary(a)===id;
const input=$('#search'),sel=$('#country'),dlg=$('#detail');
const compact=globalThis.matchMedia?.('(max-width: 660px)');
const filterSheet=$('#filterSheet');
const params=new URLSearchParams(location.search);
const linkKey=params.get('airline')?.trim().toUpperCase();
const deepLink=profileById.get(linkedBrandId(linkKey));
const legacyOperator=formerOperators.has(linkKey);
const regionalStart=params.get('group')==='regional'||params.get('view')==='brief'||localOnlyIds.has(linkKey);
const requested=params.get('topic')||(params.has('airline')||params.has('view')?'membership':'brand');
let section=deepLink?'all':regionalStart?'regional':params.get('group')==='indie'?'indie':'all';
let topic=Math.max(0,['membership','baggage','lounge','brand'].indexOf(requested));
let brandView=deepLink?.category==='past'||(!deepLink&&!regionalStart&&params.get('view')==='archive')?'past':'live';
if(legacyOperator||localOnlyIds.has(linkKey)||brandView==='past'||params.get('view')==='brief')topic=3;
if(deepLink&&topic!==1&&topic!==2&&(introOnly(deepLink)||(deepLink.category&&(topic!==0||!deepLink.program))))topic=3;
let memberView=requested==='cross'||params.get('view')==='cross'?'cross':
 requested==='upgrade'||params.get('view')==='upgrade'?'upgrade':'program';
let creditTarget='';
const expandedGroups=new Set();
let showMemberBags=params.get('view')==='member';
const bagCabins={all:'代表票價',premium:'豪華經濟艙',business:'商務艙',first:'頭等艙',special:'特色票種'};
// Preserve the chosen tab when a temporary search for a different cabin is cleared.
const cabinNames={premium:/豪華經濟艙|豪經艙?|優選經濟艙|特選經濟艙|premium economy/i,business:/商務艙|公務艙|business class/i,first:/頭等艙|first class/i,special:/特色票種/i};
const requestedCabin=text=>Object.keys(cabinNames).find(key=>cabinNames[key].test(text));
let selectedCabin=Object.hasOwn(bagCabins,params.get('cabin'))?params.get('cabin'):'all';
let bagCabin=selectedCabin;
const comparingCabin=()=>topic===1&&!showMemberBags&&bagCabin!=='all';
const closed=new Set();
const terms=s=>s.normalize('NFKC').replaceAll('臺','台').replaceAll('托運','託運').replaceAll('公斤','kg').replaceAll('星盟金卡','星空聯盟金卡').replace(/star alliance gold/gi,'星空聯盟金卡').toLowerCase().replace(/(\d)\s*kg/g,'$1kg').trim();
const collator=new Intl.Collator('zh-Hant-TW');
Object.assign(regions,{'澳門':'Macau Macao','冰島':'Iceland','汶萊':'Brunei','巴西':'Brazil','智利':'Chile','拉脫維亞':'Latvia','巴林':'Bahrain','盧安達':'Rwanda','模里西斯':'Mauritius','法屬玻里尼西亞':'French Polynesia Tahiti','新喀里多尼亞':'New Caledonia','哈薩克':'Kazakhstan','科威特':'Kuwait'});
$('#coverage').textContent=directoryBrands.length;
function menuItem(g){
 return '<button type="button" data-group="'+g.id+'" aria-pressed="false">'+icon(g.id)+'<span class="navlabel"><b>'+(g.short?'<span class="mob">'+g.short+'</span><span class="desk">'+g.name+'</span>':g.name)+'</b>'+(g.id==='all'?'':'<small>'+g.en+'</small>')+'</span><span class="count">'+directoryBrands.filter(a=>matchGroup(a,g.id)).length+'</span></button>'
}
$('#menu').innerHTML=menuItem(groups[0])+'<h3>三大航空聯盟</h3>'+groups.slice(1,4).map(menuItem).join('')+'<h3>其他分類</h3>'+groups.slice(4).map(menuItem).join('');
let optionKey='';
function options(){
 const available=brandScope()?archivedBrands:topic===1&&!showMemberBags?bagCarriers:activeList();
 const key=[section,topic,brandView,available.length,compact?.matches].join('/');
 if(optionKey===key)return;
 optionKey=key;
 const previous=sel.value;const values=[...new Set(available.filter(a=>compact?.matches||matchGroup(a,section)).flatMap(a=>a.country.split('／')))].sort((a,b)=>a==='台灣'?-1:b==='台灣'?1:collator.compare(a,b));sel.replaceChildren(new Option('所有國家／地區',''),...values.map(v=>new Option(v,v)));if(values.includes(previous))sel.value=previous}
// Artwork and reference notes are keyed by editorial brand ID, never by the booking code.
const markings = {
 "BR":{"tail":"BR","note":"綠色尾翼上，八角羅盤星外圍有橘色的地球經緯線。立榮則以白色羅盤星為主。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/eva-air"]]},
 "NH":{"tail":"NH","note":"深藍底上的白色 ANA 字樣沿著尾翼斜邊排列，後緣留有一條淺藍色窄帶。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/all-nippon-airways"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/ana/modern.svg"]]},
 "SQ":{"tail":"SQ","note":"深藍底襯著金色飛鳥，三道平行線從翼尖折向鳥身。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/singapore-airlines"]]},
 "TG":{"tail":"TG","note":"紫色底上的金邊圖案有三個圓弧，中央點綴桃紅色。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/thai-airways-international"]]},
 "UA":{"tail":"UA","note":"藍色尾翼上只露出地球的一部分，淺藍色弧線沿著球面交錯。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/united-airlines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/united/modern.svg"]]},
 "CI":{"tail":"CI","note":"白底淡藍漸層上有一朵粉紅色梅花，花瓣以水墨般的深淺變化呈現。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/china-airlines"]]},
 "AF":{"tail":"AF","note":"紅、白、藍色帶沿前緣向下延伸，接近機身處轉為弧線。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/air-france"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/air-france/modern.svg"]]},
 "KL":{"tail":"KL","note":"白色尾翼上的藍色皇冠由十字、圓點和橫線組成，下方是 KLM 字樣。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/klm"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/klm/modern.svg"]]},
 "DL":{"tail":"DL","note":"深藍色尾翼上的紅色三角形分成深淺兩面，沿著前緣展開。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/delta-air-lines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/delta/modern.svg"]]},
 "VN":{"tail":"VN","note":"藍綠色的尾翼上有一朵金色蓮花，中央花瓣最高，兩側逐漸展開。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/vietnam-airlines"]]},
 "CX":{"tail":"CX","note":"墨綠底上的白色筆觸勾勒出展翅的鳥，筆鋒末端留有刷痕。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/cathay-pacific"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/cathay-pacific/modern.svg"]]},
 "JL":{"tail":"JL","note":"白底上有紅色的鶴丸，丹頂鶴的雙翼向上圍成圓形，下方留白寫著 JAL。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/japan-airlines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/japan-airlines/modern.svg"]]},
 "BA":{"tail":"BA","note":"紅、白、藍色帶呈波浪狀，取自飄動的英國國旗局部。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/british-airways"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/british-airways/modern.svg"]]},
 "QR":{"tail":"QR","note":"淺灰色橫紋上有酒紅色的羚羊側臉，細長的角一直延伸到尾翼上方。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/qatar-airways"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/qatar-airways/modern.svg"]]},
 "QF":{"tail":"QF","note":"紅色底上是一隻白色袋鼠，長尾巴沿著尾翼斜邊延伸。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/qantas"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/qantas/modern.svg"]]},
 "JX":{"tail":"JX","note":"白色尾翼上，兩道金棕色弧形排成斜向的 S，右側點綴一枚星芒。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/starlux-airlines"],["塗裝設計","https://www.daikido.com.tw/portfolio-daikido/str-corporate-identity-aircraft-livery"]]},
 "EK":{"tail":"EK","note":"紅、綠、白、黑四色來自阿聯國旗，色帶在尾翼上彎成波浪。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/emirates"]]},
 "EY":{"tail":"EY","note":"由金、沙褐與米白色的三角形拼接，遠看像不同方向的切面。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/etihad-airways"]]},
 "PR":{"tail":"PR","note":"紅藍色塊斜向交會，黃色日光從交界處向藍色區域放射。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/philippine-airlines"]]},
 "PG":{"tail":"PG","note":"白底上有藍、紅、金色的弧線，向上收束成細長的尖端。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/bangkok-airways"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/bangkok-airways/modern.svg"]]},
 "IT":{"tail":"IT","note":"橙黃色尾翼兩側交錯伸出黑色虎紋，遠看也能靠條紋辨認。","links":[["品牌標誌","https://github.com/spydogenesis/airlines-logo/blob/main/airlines-logo/200x200/IT.png"]]},
 "MM":{"tail":"MM","note":"紫紅色尾翼上有斜排的白色 peach 小寫字樣，跨過尾翼前後緣。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/peach-aviation"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/peach-aviation/modern.svg"]]},
 "TR":{"tail":"TR","note":"黃色底搭配放大的黑邊白色字母，只呈現 scoot 字樣的一部分。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/scoot"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/scoot/modern.svg"]]},
 "UO":{"tail":"UO","note":"紫色底搭配白色小寫 e，右下方有一小塊亮藍色。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/hk-express"]]},
 "JQ":{"tail":"JQ","note":"銀灰色底上露出黑色 Jet 字樣，橘色星形的一角落在下緣。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/jetstar"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/jetstar/modern.svg"]]},
 "A3":{"tail":"A3","note":"深藍底上的兩道淺色弧線上下相對，像一對並飛的鳥翼。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/aegean-airlines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/aegean-airlines/modern.svg"]]},
 "AC":{"tail":"AC","note":"黑色尾翼下方有紅色楓葉，外圍以同色細圓環圈起。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/air-canada"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/air-canada/modern.svg"]]},
 "CA":{"tail":"CA","note":"白色尾翼上是以紅色曲線勾勒的鳳凰，長長的尾羽向上捲起。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/air-china"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/air-china/modern.svg"]]},
 "AI":{"tail":"AI","note":"白底與紅色色塊之間有一道金色折線，尾翼下方還能看到紫色和暗紅色花紋。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/air-india"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/air-india/modern.svg"]]},
 "NZ":{"tail":"NZ","note":"黑底上有白色的螺旋紋，取自紐西蘭銀蕨捲曲的嫩芽。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/air-new-zealand"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/air-new-zealand/modern.svg"]]},
 "OS":{"tail":"OS","note":"紅、白、紅三道色塊橫向排列，中央白帶帶有紅色箭形標誌。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/austrian-airlines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/austrian-airlines/modern.svg"]]},
 "AV":{"tail":"AV","note":"紅色尾翼以不同深淺的弧形疊出層次，最上方有一面小國旗。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/avianca"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/avianca/modern.svg"]]},
 "SN":{"tail":"SN","note":"白色尾翼上以大小不同的紅點和灰點排出斜向圖案。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/brussels-airlines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/brussels-airlines/modern.svg"]]},
 "CM":{"tail":"CM","note":"深藍色尾翼上，多道弧線向外展開，構成地球經緯線的局部。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/copa-airlines"]]},
 "OU":{"tail":"OU","note":"紅白相間的棋盤格取自克羅埃西亞國徽，方塊向尾翼兩側延伸。","links":[["品牌標誌","https://github.com/spydogenesis/airlines-logo/blob/main/airlines-logo/200x200/OU.png"]]},
 "MS":{"tail":"MS","note":"藍色漸層中可以看見荷魯斯的鷹首側面，羽毛延伸成一排曲線。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/egyptair"]]},
 "ET":{"tail":"ET","note":"白底上的綠、黃、紅三道弧形色帶，沿著尾翼向下方收攏。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/ethiopian-airlines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/ethiopian-airlines/modern.svg"]]},
 "AZ":{"tail":"AZ","note":"藍色底上沿著後緣排列綠、白、紅三色，呼應義大利國旗。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/ita-airways"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/ita-airways/modern.svg"]]},
 "LO":{"tail":"LO","note":"深藍底的白色圓框中是一隻線條簡潔的飛鳥，兩翼橫跨圓框。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/lot-polish-airlines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/lot-polish-airlines/modern.svg"]]},
 "LH":{"tail":"LH","note":"深藍色尾翼上有白色圓環，圓內是向前伸頸的飛鶴。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/lufthansa"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/lufthansa/modern.svg"]]},
 "ZH":{"tail":"ZH","note":"紅色底上有金黃色的飛鳥圖案，頭部上方另有一道獨立的彎線。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/shenzhen-airlines"]]},
 "SA":{"tail":"SA","note":"南非國旗的綠色 Y 字橫過尾翼，兩側分別是紅色和藍色。","links":[["品牌標誌","https://github.com/spydogenesis/airlines-logo/blob/main/airlines-logo/200x200/SA.png"]]},
 "LX":{"tail":"LX","note":"紅底中央是白色等臂十字，近看可以看到四邊留出的紅色空間。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/swiss-international-air-lines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/swiss-air/modern.svg"]]},
 "TP":{"tail":"TP","note":"紅、綠色塊組成放大的 TAP 字母，葡萄牙國名以白字直排。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/tap-air-portugal"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/tap-air-portugal/modern.svg"]]},
 "TK":{"tail":"TK","note":"紅底上的白色圓環內有一隻向上飛的雁，鳥翼和尾羽延伸到圓環。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/turkish-airlines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/turkish-airlines/modern.svg"]]},
 "AR":{"tail":"AR","note":"藍色漸層尾翼上有一隻白色飛鳥，翼尖水平向後拉長。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/aerolineas-argentinas"]]},
 "AM":{"tail":"AM","note":"深藍色尾翼上有戴著鷹形頭飾的武士側影，頂端另有一小塊紅色。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/aeromexico"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/aeromexico/modern.svg"]]},
 "UX":{"tail":"UX","note":"藍色尾翼的中央是連寫的白色小寫 ae，兩個字母共用一段筆畫。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/air-europa"]]},
 "MU":{"tail":"MU","note":"白底上，紅色外弧與深藍色內弧組成一隻飛燕。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/china-eastern-airlines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/china-eastern/modern.svg"]]},
 "GA":{"tail":"GA","note":"深藍、淺藍和青綠色帶從尾翼頂端展開，形成層疊的扇形。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/garuda-indonesia"]]},
 "KQ":{"tail":"KQ","note":"紅底的白色圓環內嵌有斜體 K，下緣另有一道綠色弧帶。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/kenya-airways"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/kenya-airways/modern.svg"]]},
 "KE":{"tail":"KE","note":"新版塗裝以淺藍色尾翼搭配深藍色太極圖案，中央留出一條彎曲的淺色帶。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/korean-air"]]},
 "ME":{"tail":"ME","note":"一棵綠色雪松位於白色區域中央，上下兩端各有一道紅色橫帶。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/middle-east-airlines"]]},
 "SK":{"tail":"SK","note":"深藍底下方有白色斜體 SAS 字樣，三個字母緊密相連。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/scandinavian-airlines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/sas/modern.svg"]]},
 "SV":{"tail":"SV","note":"新版塗裝使用綠色尾翼，白色棕櫚樹下方有兩把交叉的劍。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/saudia"]]},
 "RO":{"tail":"RO","note":"深藍底上的白色圓框中，有一隻由尖角與弧線構成的飛鳥。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/tarom"]]},
 "VS":{"tail":"VS","note":"紅色尾翼以白色手寫體寫著 Virgin，字樣下方帶有一道斜線。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/virgin-atlantic"]]},
 "MF":{"tail":"MF","note":"藍色底上有一隻展翅的白鷺，兩翼從身體向左右延伸。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/xiamenair"]]},
 "AS":{"tail":"AS","note":"深藍色底上有一張白色微笑人像，頭巾邊緣帶有藍綠色條紋。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/alaska-airlines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/alaska-airlines/modern.svg"]]},
 "AA":{"tail":"AA","note":"多條紅、白、藍橫線組成美國國旗的局部，色帶在中央斜向交會。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/american-airlines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/american-airlines/modern.svg"]]},
 "FJ":{"tail":"FJ","note":"白底以深褐色幾何圖紋裝飾，中央方格中有一朵放射狀花紋。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/fiji-airways"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/fiji-airways/modern.svg"]]},
 "AY":{"tail":"AY","note":"白色尾翼上有深藍色斜體 F，兩道橫線像向後延伸的機翼。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/finnair"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/finnair/modern.svg"]]},
 "HA":{"tail":"HA","note":"紫紅漸層底上是一位側臉朝前的女子，髮間別著一朵紅花。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/hawaiian-airlines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/hawaiian-airlines/modern.svg"]]},
 "IB":{"tail":"IB","note":"紅、黃兩塊弧形色帶之間留有一道白色斜線。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/iberia"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/iberia/modern.svg"]]},
 "MH":{"tail":"MH","note":"白底上的紅藍圖案取自馬來西亞傳統月亮風箏，上下兩半以細白線分隔。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/malaysia-airlines"]]},
 "WY":{"tail":"WY","note":"藍綠色尾翼上有金白雙色的弧形標誌，數道金色細線向上延伸。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/oman-air"]]},
 "AT":{"tail":"AT","note":"白底上的紅色弧線環繞綠色五芒星，弧線末端逐漸變細。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/royal-air-maroc"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/royal-air-maroc/modern.svg"]]},
 "RJ":{"tail":"RJ","note":"深灰色尾翼上有金色皇冠，最上方另有一道紅色帶。","links":[["品牌標誌","https://github.com/spydogenesis/airlines-logo/blob/main/airlines-logo/200x200/RJ.png"],["尾翼圖案","https://github.com/spydogenesis/airlines-logo/blob/main/airlines-logo/200x200_v2/RJ.png"]]},
 "UL":{"tail":"UL","note":"白色尾翼上以紅、綠、橘三色勾勒孔雀的頭部和尾羽。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/srilankan-airlines"]]},
 "B7":{"tail":"B7","note":"綠底、白色八角羅盤星與橘色邊線是立榮的辨識重點。長榮則多了地球經緯線。","links":[["品牌標誌","https://github.com/spydogenesis/airlines-logo/blob/main/airlines-logo/200x200/B7.png"],["塗裝報導","https://tw.news.yahoo.com/%E7%AB%8B%E6%A6%AE%E5%B6%84%E6%96%B0%E6%A8%99%E8%AA%8C-%E6%AF%94%E7%85%A7%E9%95%B7%E6%A6%AE%E9%9B%86%E5%9C%98-090611170.html"]]},
 "AE":{"tail":"AE","note":"深藍色尾翼上的金色海東青，由兩個相連的弧形組成，輪廓近似字母 M。","links":[["品牌標誌","https://github.com/spydogenesis/airlines-logo/blob/main/airlines-logo/200x200/AE.png"],["尾翼圖案","https://github.com/spydogenesis/airlines-logo/blob/main/airlines-logo/200x200_v2/AE.png"],["品牌設計","https://www.odcdesign.com/%E8%8F%AF%E4%BF%A1%E8%88%AA%E7%A9%BA%E4%BC%81%E6%A5%AD%E8%AD%98%E5%88%A5%E9%80%B2%E5%8C%96-x-odc%E6%AD%90%E5%8E%9F%E5%93%81%E7%89%8C%E5%BD%A2%E8%B1%A1%E8%A8%AD%E8%A8%88/"]]},
 "HD":{"tail":"HD","note":"AIR DO 黑色字樣位在天藍與黃色之間的白色弧帶上。","links":[["品牌標誌","https://github.com/spydogenesis/airlines-logo/blob/main/airlines-logo/200x200/HD.png"],["尾翼圖案","https://github.com/spydogenesis/airlines-logo/blob/main/airlines-logo/200x200_v2/HD.png"]]},
 "6J":{"tail":"6J","note":"黃綠色尾翼上有兩個白色圓點和一道彎線，組成微笑的表情。","links":[["品牌標誌","https://github.com/spydogenesis/airlines-logo/blob/main/airlines-logo/200x200/6J.png"],["尾翼圖案","https://github.com/spydogenesis/airlines-logo/blob/main/airlines-logo/200x200_v2/6J.png"]]},
 "EN":{"tail":"EN","note":"藍綠色尾翼上有白色的幾何圖案，中央的箭頭兩側各有一道斜角。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/air-dolomiti"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/air-dolomiti/modern.svg"]]},
 "WA":{"tail":"KL","note":"與荷蘭皇家航空共用藍色皇冠及 KLM 尾標。可從機身上的 Cityhopper 字樣分辨。","links":[["品牌標誌","https://github.com/spydogenesis/airlines-logo/blob/main/airlines-logo/200x200/WA.png"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/klm/modern.svg"]]},
 "JC":{"tail":"JL","note":"與日本航空共用紅色鶴丸尾標，機身上的 JAPAN AIR COMMUTER 字樣才是辨識線索。","links":[["品牌標誌","https://github.com/spydogenesis/airlines-logo/blob/main/airlines-logo/200x200/JC.png"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/japan-airlines/modern.svg"]]},
 "HC":{"tail":"JL","note":"機尾採日航集團的紅色鶴丸。頁首顯示共用標誌，機身另有 HOKKAIDO AIR SYSTEM 字樣。","links":[["集團標誌","https://github.com/soaring-symbols/soaring-symbols/blob/main/airlines/japan-airlines/icon.svg"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/japan-airlines/modern.svg"],["日航集團公告","https://www.jal.com/ja/press/backnumber/areanews/attaches/pdf/cts_210903.pdf"]]},
 "QL":{"tail":"QF","note":"與澳洲航空共用紅底白袋鼠。機身上的 QANTASLINK 字樣可以辨別區域品牌。","links":[["品牌標誌","https://github.com/Jxck-S/airline-logos/blob/main/radarbox_banners/QLK.png"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/qantas/modern.svg"]]},
 "CZ":{"tail":"CZ","note":"藍色尾翼上是一朵紅色木棉花，花瓣和花蕊以白線勾邊。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/china-southern-airlines"]]},
 "HU":{"tail":"HU","note":"紅色尾翼上，金色圖案頂端有一個圓點，下方的兩道弧線向外捲起。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/hainan-airlines"]]},
 "AK":{"tail":"AK","note":"紅色底上有白色的 AirAsia 手寫字樣，沿著尾翼斜向排列。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/airasia"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/air-asia/modern.svg"]]},
 "5J":{"tail":"5J","note":"黃色底上有一道白色弧形，從尾翼頂端一路延伸到下緣。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/cebu-pacific"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/cebu-pacific/modern.svg"]]},
 "7C":{"tail":"7C","note":"亮橘色底上有白色 JEJUair 字樣，周圍點綴大小不同的黃橘色與藍色圓點。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/jeju-air"]]},
 "VJ":{"tail":"VJ","note":"紅色底上有白色 VietjetAir.com 字樣，尾翼後緣帶有黃色和橘色色帶。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/vietjet-air"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/vietjet-air/modern.svg"]]},
 "FR":{"tail":"FR","note":"深藍色尾翼上有一把黃色豎琴，琴弦之間露出藍色底色。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/ryanair"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/ryanair/modern.svg"]]},
 "U2":{"tail":"U2","note":"橘色底上的白色 easyJet 字樣沿著機尾斜邊排列。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/easyjet"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/easyjet/modern.svg"]]},
 "WN":{"tail":"WN","note":"黃、紅、藍色帶沿著機尾斜排，各色之間留出白色細線。","links":[["品牌標誌","https://github.com/soaring-symbols/soaring-symbols/tree/main/airlines/southwest-airlines"],["尾翼圖繪","https://github.com/abbyfour/airline-tails/blob/main/src/southwest/modern.svg"]]}
};
function tail(a,inline=false){
 const m=markings[a.id];
 if(!m)return sketch(a);
 return '<span class="tail painted" aria-hidden="true">'+
  '<img alt="" decoding="async" '+(inline?'':'loading="lazy" ')+'class="fin" width="128" height="115" src="marks/tail/'+m.tail+'.png">'+
  sketch(a)+'</span>'
}
function brandMark(a){
 const m=markings[a.id];
 if(!m)return tail(a,true);
 return '<img class="brandMark" src="marks/logo/'+a.id+'.png" alt="'+
  (a.id==='HC'?'日航集團共用的鶴丸標誌':esc(a.zh)+'標誌')+'">';
}
function fieldNote(a){
 const m=markings[a.id];if(!m)return '';
 return '<section class="fieldNote" aria-label="機尾辨識">'+tail(a,true)+
 '<div><h3>機尾辨識</h3><p>'+esc(m.note)+'</p><div class="artRefs"><span>圖源</span>'+
 m.links.map(([label,url])=>'<a href="'+esc(sourceAddress(url)||'#')+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>').join('')+'</div></div></section>';
}
document.addEventListener('error',e=>{
 const img=e.target;
 if(img?.classList?.contains('fin'))img.parentElement.classList.add('unavailable');
 if(img?.classList?.contains('brandMark'))img.hidden=true;
},true);
function sketch(a){return '<span class="tail" aria-hidden="true"><svg viewBox="0 0 62 48"><path fill="#'+esc(a.hues[0])+'" d="M2 41c7-.8 11-5 17-13L35 6q2.3-3 5.3-3h13q2.1 0 1.5 2l-6.3 33c2.4 0 8 2 11 4H2z"/><path d="M12 36Q27 19 53.2 14l-1.9 10Q33 21 8 40Z" fill="#'+esc(a.hues[1])+'"/><path d="M6 40q24-16 45.2-14.5l-.8 4.7Q30 27 6 40Z" fill="#fff" opacity=".96"/><path d="M2 42h57" stroke="#132c54" stroke-width="1.6" opacity=".16"/></svg></span>'}

// The selected view changes the list summary and the initial tab of each profile.
const shortNames={BR:'長榮',CI:'華航',JX:'星宇',IT:'台灣虎航 虎航',AE:'華信',B7:'立榮',JL:'日航',NH:'全日空',SQ:'新航',CX:'國泰',KE:'大韓',TG:'泰航',PR:'菲航',BI:'汶航 汶萊皇家',VN:'越航',UA:'聯航',DL:'達美',AC:'加航',AF:'法航',KL:'荷航',QF:'澳航',NZ:'紐航',BA:'英航',UO:'香港快運',MM:'樂桃',TR:'酷航',MH:'馬航',EK:'阿聯酋 阿聯酋航空',EY:'阿提哈德 阿提哈德航空',HO:'吉祥 吉祥航空',PG:'曼谷航空',QR:'卡達航空',CA:'國航',MU:'東航',CZ:'南航',MF:'廈航',HU:'海航',ZH:'深航',AY:'芬航',VJ:'越捷',GJ:'長龍',RF:'可依','6E':'靛藍',BT:'波羅的海',AA:'美航',AS:'阿拉斯加 阿拉斯加航空',JQ:'捷星'};
function upgradeTerms(grid){
 if(!grid)return [];
 return [grid.period,grid.label,...grid.columns,...grid.rows.flat(),grid.note,...upgradeTerms(grid.supplement)];
}
// Airport and carrier are independent. An airport match never confers lounge access.
const {airports,records:loungesByCarrier,links:loungeRefs}=loungeGuide;
const bagCarriers=directoryBrands.filter(a=>travel[a.id]||serviceNotes[a.id]);
const memberBagsFor=id=>travel[id]?.memberBags||serviceNotes[id]?.memberBags;
const memberBagCarriers=bagCarriers.filter(a=>memberBagsFor(a.id));
const loungeCarriers=directoryBrands.filter(a=>loungeSections.has(a.id)||serviceNotes[a.id]?.access);
const roomList=id=>loungesByCarrier[id]?.stations||[];
const loungeHub={EY:'AUH',EK:'DXB',QR:'DOH'};
const stationCodes=id=>{
 const codes=[...new Set(roomList(id).map(r=>r.code))],hub=loungeHub[id];
 return hub&&codes.includes(hub)?[hub,...codes.filter(code=>code!==hub)]:codes;
};
const stationAdvisories=loungeGuide.advisories||{};
function noticeCodes(id){
 const codes=stationCodes(id);
 return Object.keys(stationAdvisories[id]||{}).filter(c=>!codes.includes(c));
}
function stationInfo(id,code,date=localToday){
 const info=stationAdvisories[id]?.[code];
 // An announced end date does not establish that a lounge has reopened.
 if(!info?.through||date<=info.through)return info;
 return {...info,title:info.afterTitle,text:info.afterText};
}
function roomArea(r,date=localToday){
 const temp=r.temporaryArea;
 if(!temp||date<temp.start)return r.area;
 return date<=temp.end?temp.location:(temp.after||r.area);
}
function stationNotice(id,code,open=false){
 const info=stationInfo(id,code);
 if(!info)return '';
 const title=profileById.get(id).zh+' · '+code+' '+airports[code]+' · '+info.title;
 return '<details class="stationNotice"'+(open?' open':'')+'><summary>'+esc(title)+icon('down')+
 '</summary><p>'+esc(info.text)+'</p>'+travelLinks(info.links.map(i=>loungeRefs[i]))+'</details>';
}
// An airport notice is searchable but does not imply an eligible lounge or an invitation.
function airportAdvisories(){
 if(!airport)return '';
 const raw=queryInfo().q,q=matchAirport(raw).rest;
 const name=raw.replace(/\s+lounge$/,'').match(loungeSuffix)?.[1];
 const list=loungeCarriers.filter(a=>{
  const info=stationInfo(a.id,airport);
  if(!info||!matchGroup(a,section)||(sel.value&&!a.country.split('／').includes(sel.value)))return false;
  const text=terms(info.title+' '+info.text);
  if(name&&!text.includes(name))return false;
  return !q||matchesStationCarrier(a,q)||q===name;
 });
 return list.map(a=>stationNotice(a.id,airport,!!q||list.length===1)).join('');
}
const stationParam=(params.get('airport')||'').toUpperCase();
let selectedAirport=(Object.hasOwn(airports,stationParam)||Object.hasOwn(cardLoungeGuide.airports,stationParam))?stationParam:'',airport=selectedAirport;
if(airport&&!legacyOperator&&!localOnlyIds.has(linkKey)&&(!deepLink||loungeCarriers.includes(deepLink)))topic=2;
const roomTerms=r=>terms([r.code,airports[r.code],r.name,r.kind,roomArea(r),
 r.name.startsWith('United Polaris')?'United Polaris Lounge':'',r.name.includes('SilverKris')?'銀刃':'',r.name.includes('Sakura')?'櫻花':'',r.name.includes('Flagship Lounge')?'旗艦':'',
 /Plaza Premium|環亞/.test(r.name)?'Plaza Premium 環亞':''].join(' '));
const airportRank=['TPE','TSA','KHH','RMQ','HKG','NRT','HND','KIX','ICN','SIN','BKK','LAX','SFO','LHR'];
const sortAirport=(a,b)=>(airportRank.indexOf(a)+1||100)-(airportRank.indexOf(b)+1||100)||a.localeCompare(b);
const airportCodes=Object.keys(airports).filter(code=>loungeCarriers.some(a=>stationCodes(a.id).includes(code)||stationAdvisories[a.id]?.[code])).sort(sortAirport);
const airportShortNames={桃園:'TPE',台灣桃園:'TPE',台北桃園:'TPE',松山:'TSA',台北松山:'TSA',台灣松山:'TSA',台灣台北松山:'TSA',日本松山:'MYJ',高雄:'KHH',小港:'KHH',台中:'RMQ',台南:'TNN',虹橋:'SHA',浦東:'PVG',歸仁:'UIH',大叻:'DLI',昆明:'KMG',金浦:'GMP',甘迺迪:'JFK',名古屋:'NGO',河內:'HAN',胡志明:'SGN',胡志明市:'SGN',新山一:'SGN',芽莊:'CXR',杭州:'HGH',青島:'TAO',大連:'DLC',武漢:'WUH',瀋陽:'SHE',斯德哥爾摩:'ARN',關西:'KIX',成田:'NRT',羽田:'HND',仁川:'ICN',新千歲:'CTS',樟宜:'SIN',曼谷:'BKK',希斯洛:'LHR',紐華克:'EWR',歐海爾:'ORD',雅加達:'CGK',戴高樂:'CDG',
 北京首都:'PEK',大興:'PKX',天府:'TFU',雙流:'CTU',深圳:'SZX',廣州:'CAN',南寧:'NNG',長沙:'CSX',福州:'FOC',廈門:'XMN',海口:'HAK',南京:'NKG',長春:'CGQ',
 呼和浩特:'HET',盛樂:'HET',三亞:'SYX',哈爾濱:'HRB',新山:'JHB',珠海:'ZUH',溫州:'WNZ',重慶:'CKG',烏魯木齊:'URC',貴陽:'KWE',拉薩:'LXA',鄭州:'CGO',天津:'TSN',太原:'TYN',揭陽:'SWA'};
const airportByName=new Map(airportCodes.map(code=>[terms(airports[code]),code]));
const airportFromQuery=q=>{
 q=q.replace(/(?:國際)?機場$/,'').trim();
 if(Object.hasOwn(airportShortNames,q))return airportShortNames[q];
 const code=q.toUpperCase();
 if(Object.hasOwn(airports,code))return code;
 return airportByName.get(q)||'';
};
const loungeSuffix=/(聯合|環亞|銀刃|silverkris)(?:機場)?$/;
function matchAirport(q){
 const value=q.replace(/\s+lounge$/,'').replace(/\s*(?:航空公司)?(?:聯合|環亞|銀刃|silverkris)(?:機場)?$/,'').trim().replace(/\s+/g,' ');
 const direct=airportFromQuery(value);
 if(direct)return {code:direct,rest:''};
 // Require two complete names or codes. Both Chinese and multi-word
 // carrier names can touch the airport name in either order.
 const miss={code:'',rest:q};
 if(stationCarriers.has(value)||value.length>longestStationQuery)return miss;
 let found;
 for(let i=2;i<=value.length-2;i++){
  if(value[i-1]===' ')continue;
  const left=value.slice(0,i),right=value.slice(i).trimStart();
  for(const [station,rest] of [[left,right],[right,left]]){
   if(!stationCarriers.has(rest))continue;
   const code=airportFromQuery(station);
   if(!code)continue;
   // An ambiguous abbreviation should not pick an arbitrary airport.
   if(found&&(found.code!==code||found.rest!==rest)){
    const listed=(c,name)=>loungeCarriers.some(a=>(stationCodes(a.id).includes(c)||stationAdvisories[a.id]?.[c])&&stationFields(a).includes(name));
    const current=listed(code,rest),previous=listed(found.code,found.rest);
    if(current===previous)return miss;
    if(previous)continue;
   }
   found={code,rest};
  }
 }
 return found||miss;
}
const nameHint=/(?:北極星|銀刃|旗艦貴賓室|櫻花貴賓室|環亞貴賓室|delta sky club|admirals club|skyteam lounge|qantas first|寰宇堂|玉衡堂|玲瓏堂|逸連堂|貴賓廳|polaris|united club|silverkris|delta one lounge|貴賓室|環亞|galactic lounge|the private room|梅苑|sakura lounge|clubhouse|concorde room|flagship lounge|al mourjan)/i;
function airportLabel(code){
 const name=airports[code]||cardLoungeGuide.airports[code]?.[0];
 return name?code+' · '+name:code;
}
function airportOptions(codes,chosen){
 return codes.map(code=>'<option value="'+code+'" '+(code===chosen?'selected':'')+'>'+esc(airportLabel(code))+'</option>').join('');
}
function pickerValue(text){
 return '<span class="pickerValue" aria-hidden="true">'+esc(text)+'</span>';
}
function airportPicker(id,codes,chosen,global=false,notices=[]){
 return '<label class="airportPick">'+icon('pin')+'<select id="'+id+'" aria-label="'+(global?'依機場查貴賓室':'選擇貴賓室機場')+'">'+
 (global?'<option value="">全部機場</option>':'')+airportOptions(codes,chosen)+
 (notices.length?'<optgroup label="服務說明（未列入館別）">'+airportOptions(notices,chosen)+'</optgroup>':'')+'</select>'+
 pickerValue(chosen?airportLabel(chosen):'全部機場')+
 icon('down')+'</label>';
}
function loungeSearchHeader(onlyNotices){
 const codes=airport&&!airportCodes.includes(airport)?[airport,...airportCodes]:airportCodes;
 return topicControls(airportPicker('airportFilter',codes,airport,true),
  onlyNotices?'請查看各航空公司的機場服務說明。':airport?'選擇航空公司查看館別、入場資格和攜伴限制。':'依航空會員卡級比較，或選機場查詢館別。「機場另購」須自費，不代表機票含入場。','stationBar');
}
function queryRooms(id){
 const rows=roomList(id);
 if(topic!==2||!input.value.trim())return [];
 const q=queryInfo().q.replace(/\s*貴賓室$/,'').trim();
 if(!q)return [];
 const exact=rows.filter(r=>terms(r.name)===q);
 if(exact.length)return exact;
 const text=q.split(/\s+/).filter(term=>term&&!travelTerms.get(id)[0].includes(term));
 if(!text.length)return [];
 return rows.filter(r=>text.every(w=>roomTerms(r).includes(w)));
}
function roomHeading(r){return '<span class="roomKind" data-kind="'+r.kind+'">'+r.kind+'</span><b>'+esc(r.name)+'</b>'}
function loungeShortcut(a){
 const codes=stationCodes(a.id);
 if(!codes.length&&serviceNotes[a.id])return '';
 if(!codes.length)return '<span class="noRoom">'+(stationAdvisories[a.id]?'查看機場服務說明':'館別請查航空公司公告')+'</span>';
 const best=queryRooms(a.id)[0];
 return '<button type="button" class="stationJump" data-station="'+(best?.code||codes[0])+'" aria-haspopup="dialog">'+icon('pin')+
 (best?esc(best.code+' · '+best.name):'各地貴賓室 · '+codes.length+' 座機場')+icon('down')+'</button>';
}
function airportRow(a){
 const name=matchAirport(queryInfo().q).code?queryInfo().q.replace(/\s+lounge$/,'').match(loungeSuffix)?.[1]:null;
 const rows=roomList(a.id).filter(r=>r.code===airport&&(!name||roomTerms(r).includes(name)));
 return '<section class="loungeEntry airportRow" data-code="'+a.id+'" data-station="'+airport+'">'+
 '<button type="button" class="loungeHeading" aria-haspopup="dialog" aria-label="查看'+esc(a.zh+airports[airport])+'貴賓室">'+indexMark(a)+
 '<span class="loungeTitle"><b>'+esc(a.zh)+' <span class="bagCode">'+esc(a.code)+'</span></b><span>'+esc(airport+' · '+airports[airport])+'</span></span>'+
 '<span class="open">'+icon('add')+'</span></button><div class="stationPreview">'+rows.map(r=>
 '<div><div class="roomTitle">'+roomHeading(r)+'</div><span class="where">'+esc(roomArea(r)||airports[r.code])+'</span></div>').join('')+'</div></section>';
}
function roomCard(r,id){
 const network=r.kind==='聯盟'?loungeSections.get(id).find(part=>part.kind==='alliance'):null;
 const memberLabel=network&&id==='BR'?'長榮會員':network&&id==='CI'?'華航會員':'會員／票種';
 let rows=r.rules;
 if(!rows&&id==='BR'&&r.kind==='聯盟'){
  const places=['LAX','CDG'].includes(r.code)?'1 人':'2 人';
  rows=[['長榮銀卡','持豪經艙票或已用哩程、電子憑證確認升等，限本人'],['長榮金卡','1 人，同班機'],['長榮鑽石卡',places+'，同班機']];
 }
 // The invitation at this airport belongs to the airline. The link
 // below leads to the same alliance table used in the other two views.
 const skyMember=network?.icon==='sky'&&r.access.includes('Elite Plus');
 const status=skyMember?'<span>Elite Plus 可攜伴 '+esc(elitePlusGuest)+'</span>':'';
 const reciprocal=network?'<div class="stationNetwork">'+status+
  '<button type="button" data-network-rules>'+icon(network.icon)+'查看'+esc(network.network)+'通則</button></div>':'';
 const rules=rows?.length?'<table class="guestRows" aria-label="'+esc(r.name)+'入場與攜伴"><thead><tr><th scope="col">'+memberLabel+'</th><th scope="col">攜伴與限制</th></tr></thead><tbody>'+
 rows.map(([label,v])=>'<tr><th scope="row">'+esc(label)+'</th><td>'+esc(v)+'</td></tr>').join('')+'</tbody></table>':
 '<table class="guestRows singleRule" aria-label="'+esc(r.name)+'入場與攜伴"><tbody><tr><th scope="row">入場條件</th><td>'+esc(r.access)+'</td></tr><tr><th scope="row">攜伴</th><td>'+esc(r.guest)+'</td></tr></tbody></table>';
 const note=id==='BR'&&r.kind==='聯盟'&&rows?.length&&r.code!=='ICN'?'':r.note;
 const links=r.links.map(i=>loungeRefs[i]);
 if(network){
  const more=[...network.sources,...(id==='BR'?travel[id].loungeSources.filter(([n])=>n.includes('銀卡')):[])];
  for(const entry of more)if(!links.some(link=>link[1]===entry[1]))links.push(entry);
 }
 // A card benefit is independent of the airline's own guest allowance.
 const byCard=id==='BR'?'eva':id==='DL'&&r.name==='Delta Sky Club'?'delta':'';
 const cardRoom=byCard&&cardLoungeGuide.rooms.find(room=>room.amexNetwork===byCard&&room.code===r.code&&
   (room.name===r.name||room.name==='長榮航空 · '+r.name));
 const cardLink=(program,label)=>'<a href="?topic=lounge&amp;view=cards&amp;airport='+encodeURIComponent(r.code)+'&amp;program='+program+'&amp;terminal='+encodeURIComponent(cardRoom.terminal)+'">'+label+' →</a>';
 const routes=[];
 if(cardRoom&&byCard==='eva'){
  if(['TPE','KHH'].includes(r.code))routes.push(esc(evaBoardingNotice));
  if(cardRoom.methods.amexblack)routes.push(esc(evaBlackAccess(cardRoom))+' '+cardLink('amexblack','查 Centurion 黑卡'));
  if(cardRoom.methods.amexeva)routes.push('長榮簽帳白金卡限本人，須另查航班、艙等及票種。 '+cardLink('amexeva','查長榮簽帳白金卡'));
 }else if(cardRoom&&byCard==='delta'){
  routes.push('美運簽帳白金卡另有航班及票種限制。 '+cardLink('amex','查信用卡入場規定'));
 }
 const cardRoute=routes.map(route=>'<p class="roomNote">'+route+'</p>').join('');
 return '<section class="roomCard"><div class="roomTitle">'+roomHeading(r)+'</div>'+
 (roomArea(r)?'<div class="roomWhere">'+icon('pin')+esc(roomArea(r))+'</div>':'')+
 '<details class="roomAccess"><summary aria-label="'+esc(r.name+'・入場與攜伴規定')+'">入場與攜伴規定'+icon('down')+'</summary>'+
 (rows?.length?'<p class="roomWho">'+esc(r.access)+'</p>':'')+rules+(note?'<p class="roomNote">'+esc(note)+'</p>':'')+
 cardRoute+'</details>'+reciprocal+'<details class="roomDetails"><summary>查閱來源'+icon('down')+'</summary>'+travelLinks(links)+'</details></section>';
}
function airportBody(id,code){
 const codes=stationCodes(id),rows=roomList(id).filter(r=>r.code===code);
 const picker=airportPicker('chooseStation',codes.sort(sortAirport),code,false,noticeCodes(id).sort(sortAirport));
 if(!rows.length&&stationInfo(id,code))return '<div class="inStation">'+picker+'<span>服務說明</span></div>'+stationNotice(id,code,true);
 const polaris=id==='UA'?'<div class="polarisStrip"><b>Polaris 北極星貴賓室</b><div>'+roomList(id).filter(r=>r.name.startsWith('United Polaris')).map(r=>
 '<button type="button" data-airport="'+r.code+'" aria-label="'+esc(airports[r.code])+'北極星貴賓室" aria-pressed="'+(code===r.code)+'">'+r.code+'</button>').join('')+'</div></div>':'';
 let guidance='';
 if(id==='BR'&&rows.every(r=>r.kind==='聯盟')){
  guidance='<p class="stationPolicy">適用 BR 班號、長榮自營國際線。同行者須搭同一航班，孩童計入名額。</p>';
 }else if(id==='BR'&&code==='PVG'){
  guidance='<p class="stationPolicy">長榮指定兩館的入場資格不同。長榮銀卡持豪經艙機票請前往 77 號東航館。以星盟金卡入場請查看 71 號國航館。</p>';
 }else if(id==='BR'&&!['TPE','KHH','BKK'].includes(code)){
  guidance='<p class="stationPolicy">搭長榮自營 BR 班號出境，金卡可帶 1 人，鑽石卡可帶 2 人。須搭同班機，孩童計入名額。銀卡須持豪經艙票或以哩程、電子憑證確認升等。以長榮指定館別為準。</p>';
 }
 if(id==='JX'&&!['TPE','RMQ','KHH'].includes(code))guidance='<p class="stationPolicy">外站會員指定館須搭星宇自營同一航班。EXPLORER 可帶未滿 13 歲孩童，INSIGHTER 可再帶 1 人。頭等艙專用館另按艙等邀請。</p>';
 return polaris+'<div class="inStation">'+picker+'<span>'+rows.length+' 筆</span></div>'+guidance+stationNotice(id,code)+
 '<div class="roomSet" aria-live="polite">'+rows.map(r=>roomCard(r,id)).join('')+'</div>';
}
function stationPanel(id,initial){
 const {guide}=loungesByCarrier[id],codes=stationCodes(id);
 if(!codes.length&&stationAdvisories[id])return '';
 if(!codes.length)return '<p class="stationMissing">指定館別請洽當班航空公司。</p>'+
 (travel[id].loungeSources.some(r=>r[1]===loungeRefs[guide][1])?'':travelLinks([loungeRefs[guide]]));
 return '<div id="airportContent">'+airportBody(id,initial)+'</div><div class="stationMore"><p>入場依當班邀請、營業時間及現場容量而定。</p>'+
 '<a target="_blank" rel="noopener noreferrer" href="'+esc(sourceAddress(loungeRefs[guide][1])||'#')+'">'+esc(loungeRefs[guide][0])+' ↗</a></div>';
}
function stationView(id,pick){
 const codes=stationCodes(id);
 if(serviceNotes[id]&&!codes.length)return stationNotice(id,pick,true)+lounges(id);
 // A notice-only airport is a valid selection even without a room card.
 const mode=!!(codes.length&&pick&&(codes.includes(pick)||stationInfo(id,pick)));
 const initial=mode?pick:codes[0];
 const notices=codes.length?'':noticeCodes(id).map(c=>stationNotice(id,c,c===pick)).join('');
 const switcher='<div class="bagSwitch stationSwitch" role="group" aria-label="貴賓室查詢方式">'+
 [['benefits',serviceNotes[id]?'入場條件':'卡別與艙等'],['airports','各地貴賓室 · '+codes.length+' 座']].map(([view,label],i)=>'<button type="button" data-lounge-view="'+view+'" aria-pressed="'+(!!i===mode)+'" aria-controls="lounge-'+view+'">'+label+'</button>').join('')+'</div>';
 return (codes.length?switcher:'')+'<div id="lounge-benefits" '+(mode?'hidden':'')+'>'+notices+lounges(id)+'</div>'+
 '<div id="lounge-airports" '+(!mode&&codes.length?'hidden':'')+'>'+stationPanel(id,initial)+'</div>';
}
// A dialog can show a different station from the directory behind it.
function syncLoungeLink(){
 if(topic!==2||cardView)return;
 const panel=dlg.open&&$('#panel2');
 if(!panel||panel.hidden||!panel.dataset.loungeCarrier){
  loungeUrl({airport});
  return;
 }
 const picker=$('#chooseStation');
 const code=picker?($('#lounge-airports').hidden?'':picker.value):panel.dataset.notice;
 loungeUrl({airline:panel.dataset.loungeCarrier,airport:code});
}
function attachStations(id,place){
 const panel=$('#panel2'),pick=code=>{
  if(!stationCodes(id).includes(code)&&!stationInfo(id,code))return;
  $('#airportContent').innerHTML=airportBody(id,code);
  syncLoungeLink();
 };
 panel.dataset.loungeCarrier=id;
 panel.dataset.notice=stationInfo(id,place)?place:'';
 syncLoungeLink();
 $('#detailContent').querySelectorAll('.policyToggle').forEach(btn=>btn.onclick=togglePolicy);
 $('#detailContent').querySelectorAll('.policyCodes [data-station]').forEach(btn=>{
  btn.onclick=()=>{
   $('#detail [data-index="2"]').click();
   panel.querySelector('[data-lounge-view="airports"]').click();
   pick(btn.dataset.station);
   $('#chooseStation').focus({preventScroll:true});
  };
 });
 panel.addEventListener('change',e=>{
  if(e.target.id!=='chooseStation')return;
  pick(e.target.value);$('#chooseStation').focus({preventScroll:true});
 });
 panel.addEventListener('click',e=>{
  if(e.target.closest('[data-network-rules]')){
   panel.querySelector('[data-lounge-view="benefits"]').click();
   const toggle=panel.querySelector('.policyPart.alliance .policyToggle');
   if(toggle.getAttribute('aria-expanded')==='false')toggle.click();
   toggle.focus({preventScroll:true});
   toggle.scrollIntoView({block:'start'});
   return;
  }
  const target=e.target.closest('[data-airport]'),view=e.target.closest('[data-lounge-view]');
  if(target){
   pick(target.dataset.airport);
   panel.querySelector('[data-airport][aria-pressed="true"]').focus({preventScroll:true});
  }else if(view){
   for(const b of panel.querySelectorAll('[data-lounge-view]')){
    b.setAttribute('aria-pressed',String(b===view));$('#'+b.getAttribute('aria-controls')).hidden=b!==view;
   }
   syncLoungeLink();
  }
 });
}

const travelTerms=new Map();
for(const a of listedAirlines){
 const v=travel[a.id];
 const luggage=terms([v.scope,...v.summary,...v.cabin.flat(),v.cabinNote,...v.table.flat(),...(v.exception||[]).flat(),v.checked,v.memberBags.scope,...v.memberBags.columns,...v.memberBags.rows.flat(),v.memberBags.pieceLabel,v.memberBags.pieceNote,v.memberBags.note,v.memberBags.carry,...v.bagSources.map(([name])=>name),'行李額度 手提行李 託運行李 baggage carry-on'].join(' '));
 const access=terms([v.venue,...roomList(a.id).map(roomTerms),...loungeSections.get(a.id).flatMap(p=>[p.title,p.network,p.scope,...(p.groups||[]).map(g=>g.label),...p.rows.flat(),p.note,p.exception]),...v.loungeSources.map(([name])=>name),'貴賓室 攜伴 lounge'].join(' '));
 const g=findGroup(primary(a));
 const identity=terms([a.zh,a.en,a.country,regions[a.country],a.code,a.icao,a.port,a.airport,a.aliases,shortNames[a.id],a.keywords,a.parent,a.relation,a.program.name,a.program.tiers,a.program.type,...upgradeTerms(a.program.upgrades),a.program.accountRule,markings[a.id]?.note,a.history.flat().join(' '),g.name,g.en,a.lcc?'低成本航空 廉航 LCC':''].join(' '));
 travelTerms.set(a.id,[identity,luggage,access]);
}
// Match a carrier first when the query joins a name, tier and 行李 without spaces.
function memberSearch(raw){
 const q=raw.trim();
 const suffix=/(?:^|\s*)(晶鑽卡|白金卡|翡翠卡|銀卡|金卡|鑽石卡|金卡會員|銀卡會員|gold|silver|platinum|diamond|first|vip|executive|emerald)$/i;
 const grade=q.match(suffix);
 const prefix=grade?q.slice(0,grade.index).trim():q;
 const carrier=prefix&&memberBagCarriers.find(a=>identityFields(a).includes(prefix));
 return {q:carrier?terms(carrier.code):q,intent:1,member:true};
}
// Keep the requested tier when opening a carrier from a qualification search.
const upgradeSuffix=/(?:會員|會籍|卡級)?\s*(?:升等|晉級|晉升|續卡)(?:門檻|資格|條件|標準)?$/;
function requestedGrade(scheme){
 const raw=terms(input.value);
 if(!raw||!upgradeSuffix.test(raw))return -1;
 const prefix=raw.replace(upgradeSuffix,'').trim().replace(/會員$/,'');
 const matches=scheme.cards.map(({name},index)=>({name:terms(name),index}))
   .filter(card=>prefix.endsWith(card.name)).sort((a,b)=>b.name.length-a.name.length);
 if(matches.length)return matches[0].index;
 const grade=prefix.match(/(白金卡|銀卡|金卡|鑽石卡)$/)?.[0];
 const word=({白金卡:'platinum',銀卡:'silver',金卡:'gold',鑽石卡:'diamond'})[grade];
 return word?scheme.cards.findIndex(c=>terms(c.name).split(' ').includes(word)):-1;
}
// The first code names the operating airline, the second the receiving account.
// Keep both directions independent, even if only one of them exists.
function creditPair(q){
 const match=/^([a-z0-9]{2})(?:\s*(?:→|->|>|累積到|累積至)\s*|\s+)([a-z0-9]{2})$/i.exec(q);
 if(!match)return;
 const fly=match[1].toUpperCase(),to=match[2].toUpperCase();
 if(!profileById.has(fly)||!profileById.has(to))return;
 // A second brand can represent the same account (e.g. KL and AF).
 const program=accountKey(profileById.get(to));
 return {fly,to:(program&&planTargets.get(terms(program)))||to};
}
function queryInfo(){
 const raw=terms(input.value);
 const cross=raw.match(/(跨聯盟|航空夥伴|夥伴航空|夥伴|共用計畫)(?:\s*(?:哩程|里程|點數))?(?:\s*(?:累積|累計))?/);
 if(cross)return {q:raw.replace(cross[0],' ').trim(),intent:0,cross:true,creditScope:cross[1]};
 const marketed=/^([a-z0-9]{2})\s*共掛班號$/.exec(raw);
 if(marketed)return {q:raw,intent:0,cross:true,marketing:marketed[1].toUpperCase()};
 if(creditPair(raw))return {q:raw,intent:0,cross:true};
 const redemption=raw.match(/(?:哩程|里程)?(?:座艙升等|艙位升等|機票升等|升艙|免費票兌換|免費機票|免費票|酬賓機票|獎勵機票|換票)$|(?:哩程|里程)(?:升等|兌換)$/);
 if(redemption)return {q:raw.slice(0,redemption.index).trim(),intent:0,award:/升/.test(redemption[0])?'upgrade':'ticket'};
 const statusBags=/(?:會員|卡別|卡級|會籍|額外)\s*(?:託運)?行李(?:額度|禮遇)?|(?:會員)?行李(?:加額|禮遇)|行李卡別/;
 if(statusBags.test(raw))return memberSearch(raw.replace(statusBags,' '));
 if(/(?:金卡|銀卡|白金卡|鑽石卡|晶鑽卡|翡翠卡|gold|silver|platinum|diamond|first|vip|executive|emerald)\s*行李(?:額度)?$/.test(raw))return memberSearch(raw.replace(/行李(?:額度)?$/,''));
 if(upgradeSuffix.test(raw)){
  const prefix=raw.replace(upgradeSuffix,'').trim();
  const request=memberSearch(prefix);
  if(prefix&&request.q===prefix){
   for(const a of listedAirlines){
    const scheme=tierScheme(a),idx=requestedGrade(scheme);
    if(idx<0)continue;
    const carrier=prefix.slice(0,-scheme.cards[idx].name.length).trim();
    if(carrier&&[a.zh,a.en,a.code,a.icao,...(shortNames[a.id]||'').split(' '),...a.aliases.split(' ')].some(n=>n&&terms(n)===carrier)){
     request.q=terms(a.code);break;
    }
   }
  }
  return {q:request.q,intent:0,upgrades:true};
 }
 const end=raw.match(/手提行李|託運行李|行李額度|貴賓室|攜伴|行李|^託運$|^手提$|\bbaggage\b|\blounge\b/g);
 const keyword=end?.at(-1)||(nameHint.test(raw)?'貴賓室':'')||(/^(the garden|the star|the club|the infinity|silverkris|貴賓室|環亞|galactic|clubhouse)$/i.test(raw)?'貴賓室':'');
 const intent=keyword?(/貴賓室|攜伴|lounge/.test(keyword)?2:1):null;
 // Keep named lounges and fare products searchable in full.
 const q=raw.replace(/(手提行李|託運行李|行李額度|貴賓室|攜伴|行李|^託運$|^手提$)$/,'').trim();
 return {q,intent}
}
// Directory and service views have different coverage. Search remains local to the selected list.
const archiveGroup={id:'past',name:'停航與歷史',en:'Airline archive',about:'暫停客運、已停止營運或併入其他公司的品牌。'};
const serviceCarriers=listedAirlines.filter(a=>!introOnly(a));
const programCarriers=serviceCarriers.concat(catalogAdditions.filter(a=>a.program&&!introOnly(a)));
// Eligibility belongs to a specific flight → programme pair. Shared accounts
// can also be looked up from another brand, even outside the major alliances.
const creditByFlight=new Map(),creditByAccount=new Map();
const earningRules=[...crossAccruals,...partnerAccruals].filter(r=>!r.until||localToday<=r.until);
const accountKey=a=>a.program?.name;
const addRule=(map,key,r)=>{
 if(!map.has(key))map.set(key,[]);
 map.get(key).push(r);
};
for(const r of earningRules){
 addRule(creditByFlight,r.fly,r);
 addRule(creditByAccount,accountKey(profileById.get(r.to)),r);
}
const creditCarriers=programCarriers.filter(a=>creditByFlight.has(a.id));
const creditMode=()=>topic===0&&memberView==='cross'&&!queryInfo().award;
const creditIntro='輸入「GA → SQ」可查搭印尼鷹航累積到新航。請核對班號、航線及訂位艙等。';
const creditTerms='每航段限選一個計畫。會籍與兌換規則另計。';
function creditKind(r){
 if(r.shared)return '共用計畫';
 return profileById.get(r.fly).alliance&&profileById.get(r.to).alliance?'跨聯盟':'航空夥伴';
}
// An exact programme query must not match other programmes mentioned in a note.
const planTargets=new Map();
for(const [id,label] of Object.entries(creditPrograms)){
 for(const name of [label,profileById.get(id).program.name])planTargets.set(terms(name),id);
}
for(const [name,id] of Object.entries({'asia miles':'CX','亞洲萬里通':'CX','無限萬哩遊':'BR','infinity mileagelands':'BR','lotusmiles':'VN','velocity':'VA','phoenixmiles':'CA','sky pearl club':'CZ','fortune wings club':'HU','eastern miles':'MU'}))planTargets.set(name,id);
function creditMatches(a,q){
 const rules=creditByFlight.get(a.id)||[];
 const pair=creditPair(q);
 const targetId=pair?.to||planTargets.get(q);
 const direct=pair?.fly||(targetId?undefined:creditIdentities.get(q));
 if(direct&&direct!==a.id)return [];
 const fields=[...identityFields(a),a.country,regions[a.country],findGroup(primary(a)).name].filter(Boolean);
 const parts=q.split(/\s+/).filter(Boolean);
 const {creditScope:scope,marketing}=queryInfo();
 return rules.filter(r=>{
  if(creditTarget&&creditTarget!==r.to)return false;
  if(marketing)return r.marketing===marketing||r.alsoMarketing===marketing;
  if(targetId&&targetId!==r.to)return false;
  if(scope==='跨聯盟'&&creditKind(r)!=='跨聯盟'&&section!=='indie'&&!(direct&&!a.alliance))return false;
  if(scope==='共用計畫'&&!r.shared)return false;
  if(direct||targetId||!q)return true;
  const target=profileById.get(r.to);
  const haystack=terms([...fields,creditPrograms[r.to],target.program.name,r.to==='CX'?'Asia Miles':'',r.limit,r.note].join(' '));
  return parts.every(word=>{
   if(word.length===2&&profileById.has(word.toUpperCase())){
    return terms(a.code)===word||terms(a.id)===word||terms(r.marketing||'')===word||terms(r.alsoMarketing||'')===word;
   }
   return haystack.includes(word);
  });
 });
}
function creditHeader(rows,q){
 const count=rows.reduce((n,a)=>n+creditMatches(a,q).length,0);
 const opts=Object.entries(creditPrograms).filter(([id])=>earningRules.some(r=>r.to===id)).sort((a,b)=>collator.compare(a[1],b[1])).map(([id,name])=>
  '<option value="'+id+'"'+(creditTarget===id?' selected':'')+'>'+esc(name)+'</option>').join('');
 return '<div class="creditTools"><label for="creditTarget">累積到</label><span class="airportPick">'+icon('card')+
  '<select id="creditTarget"><option value="">全部會員計畫</option>'+opts+'</select>'+
  pickerValue(creditPrograms[creditTarget]||'全部會員計畫')+icon('down')+'</span>'+
  '<span class="creditCount" role="status">'+count+' 組累積規則</span></div>'+
  '<p class="creditHint">'+creditIntro+creditTerms+'</p>';
}
function creditSource(r){
 const link=(url,guide)=>'<a href="'+esc(sourceAddress(url)||'#')+'" target="_blank" rel="noopener noreferrer" aria-label="'+
  esc(profileById.get(r.fly).zh+'與'+creditPrograms[r.to]+'的'+guide)+'">'+guide+'</a>';
 return link(r.url,r.url.includes('.pdf')?'官網規則（PDF）':'官網規則')+(r.more?' '+link(r.more,r.moreLabel):'');
}
// Keep these disclosures outside the airline button so they never open a profile.
function creditPreview(a,show=false){
 const choices=creditByFlight.get(a.id);
 if(!choices){
  if(primary(a)!=='indie'||a.program?.name==='未設飛行常客計畫')return '';
  return '<p class="earnPending">其他可累積的會員計畫尚待確認</p>';
 }
 const first=creditKind(choices[0]);
 const mixed=choices.some(r=>creditKind(r)!==first);
 const badge=mixed?'航空夥伴':first;
 const prompt=badge==='共用計畫'?'哩程累積到':'哩程也可累積到'+(choices.length>1?'（擇一）':'');
 return '<div class="earnInline" role="group" aria-label="'+esc('搭乘'+a.zh+'可累積的會員計畫')+'">'+
  '<div class="earnCaption"><span class="creditBadge">'+badge+'</span>'+prompt+'</div>'+
  '<div class="earnChoices">'+choices.map(r=>{
   const dest=profileById.get(r.to),group=primary(dest);
   const plan=creditPrograms[r.to];
   const kind=creditKind(r);
   const marker=mixed&&kind!=='航空夥伴'?'<small class="earnScope">'+kind+'</small>':'';
   return '<details class="earnChoice"'+(show?' open':'')+'>'+
    '<summary aria-label="'+esc(a.zh+'可累積到'+plan+'，'+r.limit+'，查看條件')+'">'+
    '<span class="earnName">'+icon(r.shared?'card':group)+'<strong>'+esc(plan)+marker+'</strong></span>'+
    '<span class="earnWhen">'+esc(r.limit)+'</span>'+icon('down')+'</summary>'+
    '<div class="earnTerms"><p>'+esc(r.note)+'</p><div><span>'+esc(r.shared?'共用會員帳戶':findGroup(group).name)+'</span>'+creditSource(r)+'</div></div></details>';
  }).join('')+'</div></div>';
}
function creditEmpty(q){
 const pair=creditPair(q)||{fly:creditIdentities.get(q),to:creditTarget};
 const exception=creditExceptions.find(r=>r.fly===pair.fly&&r.to===pair.to);
 const info=exception?'<b>'+exception.fly+' → '+exception.to+' 不適用</b><p>'+esc(exception.note)+' '+creditSource(exception)+'</p>':
  '<b>目前沒有符合的夥伴累積資料</b><p>尚未收錄的組合，請向會員計畫確認。</p>';
 return '<div class="empty">'+info+'<button type="button" id="showAll">清除篩選</button></div>';
}
function creditLine(r,incoming=false){
 const other=profileById.get(incoming?r.fly:r.to),group=primary(other);
 const name=incoming?other.zh+' '+other.code:creditPrograms[r.to];
 const label=r.shared?'共用計畫':findGroup(group).name;
 return '<div class="creditLine"><div class="creditTitle">'+icon(r.shared?'card':group)+
  '<strong>'+esc(name)+'</strong><span class="creditAlliance">'+esc(label)+'</span></div>'+
  '<p><span class="creditLimit">'+esc(r.limit)+'</span>'+esc(r.note)+' '+creditSource(r)+'</p></div>';
}
function creditEntry(a,q){
 return '<section class="creditEntry"><button type="button" class="creditCarrier" data-code="'+a.id+'" aria-haspopup="dialog">'+indexMark(a)+
  '<span>'+esc(a.zh)+' <span class="bagCode">'+esc(a.code)+'</span></span><span class="open">'+icon('add')+'</span></button>'+
  '<div class="creditDestinations">'+creditMatches(a,q).map(r=>creditLine(r)).join('')+'</div></section>';
}
function incomingCredit(a,show=false){
 if(!a.program||introOnly(a)||primary(a)==='past')return '';
 const incoming=(creditByAccount.get(accountKey(a))||[]).filter(r=>r.fly!==a.id);
 if(!incoming.length)return '';
 const account=creditPrograms[incoming[0].to];
 return '<details class="creditDetails"'+(show?' open':'')+'><summary>'+
  '<span>哪些航班能累積到 '+esc(account)+'？</span>'+icon('down')+'</summary>'+
  incoming.map(r=>creditLine(r,true)).join('')+'<p class="creditHint">'+creditTerms+'</p></details>';
}
function creditDetails(a,show=false,includeIncoming=true){
 const content=creditPreview(a,show)+(includeIncoming?incomingCredit(a,show):'');
 const choices=creditByFlight.get(a.id);
 // Keep explicit partner searches expanded. In a regular list or profile
 // use a single disclosure per carrier at every viewport size.
 if(show||!choices?.length)return content;
 const count=new Set(choices.map(r=>creditPrograms[r.to])).size;
 const cross=choices.some(r=>creditKind(r)==='跨聯盟');
 const label=cross?'含跨聯盟':'夥伴累積';
 return '<details class="partnerFold"><summary><span class="creditBadge">'+label+'</span>'+
  '<span>'+count+' 個計畫與適用條件</span>'+icon('down')+'</summary>'+content+'</details>';
}
function brandIntro(content){
 return content?'<details class="brandIntro"><summary>品牌介紹'+icon('down')+'</summary>'+content+'</details>':'';
}
// Filters reveal matching rows immediately. Each topic keeps its own manual expansions.
function revealMatches(){
 return !!(comparingCabin()||input.value.trim()||sel.value||airport||(creditMode()&&creditTarget)||(compact?.matches&&brandScope()));
}
function familyKey(id){
 return [topic,topic===0?memberView:'',id].join('/');
}
function familyOpen(id){
 if(revealMatches())return true;
 return section==='all'?expandedGroups.has(familyKey(id)):!closed.has(id);
}

const brandScope=()=>topic===3&&brandView==='past';
const activeList=()=>topic===3?directoryBrands:
  topic===1?(showMemberBags?memberBagCarriers:comparingCabin()?bagCarriers.filter(a=>cabinBags[a.id]?.[bagCabin]):bagCarriers):topic===2?loungeCarriers:
  creditMode()?creditCarriers:
  topic===0&&memberView==='program'&&!queryInfo().award?programCarriers:serviceCarriers;
const mainPort=a=>a.category?a.port:[a.port,a.airport].filter(Boolean).join(' · ');
const needsDirectoryProfile=a=>Boolean(a.category)||introOnly(a);
const identityFields=a=>[a.zh,a.en,a.code,a.icao,a.display,...(a.aliases||'').split(' '),...(shortNames[a.id]||'').split(' '),...(a.program?.pps?['PPS Club','Solitaire PPS Club','PPS Value']:[])].filter(Boolean).map(terms);
for(const a of directoryBrands){
 const note=serviceNotes[a.id];
 if(!note)continue;
 travelTerms.set(a.id,[
  terms([...identityFields(a),a.country,regions[a.country],a.port,a.program?.name].join(' ')),
  terms([...note.summary,note.memberBags?.scope,...(note.memberBags?.rows.flat()||[]),note.memberBags?.pieceLabel,note.memberBags?.pieceNote,note.memberBags?.note,'行李額度 手提行李 託運行李 baggage carry-on'].join(' ')),
  terms([note.label,note.access,note.guest,...roomList(a.id).map(roomTerms),'貴賓室 攜伴 lounge'].join(' '))
 ]);
}
// Only ticket data belong in the cabin filter. Lounge eligibility and upgrades
// often mention cabins for which the carrier has no published baggage entry.

for(const [id,byCabin] of Object.entries(cabinBags)){
 const names=Object.entries(byCabin).map(([key,row])=>[bagCabins[key],...row].join(' '));
 const words=terms(names.join(' '));
 travelTerms.get(id)[1]+=' '+words;
}
// Regional brands share the parent airline's lounge list. Skip internal two-letter IDs.
const stationFields=a=>[...identityFields(a),...(regionalOperators[a.id]?.terms||[]).filter(t=>t.length>2).map(terms)];
const stationCarriers=new Set(loungeCarriers.flatMap(stationFields));
// Prefer an airline's own abbreviation over the same text in a partner's aliases.
const stationNames=new Map();
for(const a of loungeCarriers){
 for(const name of [a.zh,a.en,a.code,a.icao,...(shortNames[a.id]||'').split(' ')].filter(Boolean)){
  const word=terms(name);
  if(!stationNames.has(word))stationNames.set(word,new Set());
  stationNames.get(word).add(a.id);
 }
}
const matchesStationCarrier=(a,q)=>stationNames.get(q)?.has(a.id)??stationFields(a).includes(q);
const maxTextLength=items=>Math.max(...Array.from(items,item=>item.length));
const longestStationQuery=maxTextLength(stationCarriers)+
 maxTextLength([...airportByName.keys(),...Object.keys(airportShortNames),...airportCodes])+' 國際機場 '.length;
// Resolve aliases against eligible operators first (澳航 can mean QF or NX).
const creditIdentities=new Map();
for(const a of [...creditCarriers,...directoryBrands]){
 for(const key of identityFields(a))if(!creditIdentities.has(key))creditIdentities.set(key,a.id);
}
function brandSearch(rows,q){
 const data=rows.filter(a=>matchGroup(a,section)&&(!sel.value||a.country.split('／').includes(sel.value)));
 if(!q)return data;
 // Give an airline's own identifier precedence over references in other brands' stories.
 const parent=formerOperators.get(q.toUpperCase());
 if(topic===3&&parent)return data.filter(a=>a.id===parent);
 const direct=data.filter(a=>[a.zh,a.en,a.code,a.icao,a.display].filter(Boolean).some(s=>terms(s)===q));
 if(direct.length)return direct;
 const named=data.filter(a=>identityFields(a).includes(q));
 if(named.length)return named;
 const samePlace=data.filter(a=>a.country.split('／').some(c=>terms(c)===q));
 if(samePlace.length)return samePlace;
 const parts=q.split(/\s+/);
 return data.filter(a=>{
  const g=findGroup(primary(a))||archiveGroup;
  const basic=regionalIntroductions[a.id];
  const haystack=terms([a.zh,a.en,a.aliases,shortNames[a.id],a.country,regions[a.country],a.code,a.display,a.icao,
   mainPort(a),g.name,g.en,primary(a)==='low'?'廉航 LCC 低成本':'',a.status,markings[a.id]?.note,
   basic?.story||a.story,a.tag,a.parent,a.history?.flat().join(' '),
   topic===3?regionalOperators[a.id]?.terms.join(' '):'',
   introOnly(a)?'品牌簡介':a.program?.name,a.program?.note,a.service?.join(' ')].join(' '));
  return parts.every(p=>haystack.includes(p));
 });
}
function findRows(){
 const {q,award}=queryInfo();
 // A station may also be an airline alias or a retired designator.
 if(topic===2&&airport&&!matchAirport(q).rest)return serviceRows();
 // An old local airline ID can also be an active ICAO designator, e.g. AMX.
 if(localOnlyIds.has(q.toUpperCase())&&!directoryBrands.some(a=>a.icao===q.toUpperCase()))return [];
 if(topic===3)return brandSearch(brandScope()?archivedBrands:activeList(),q);
 if(creditMode())return creditCarriers.filter(a=>matchGroup(a,section)&&
  (!sel.value||a.country.split('／').includes(sel.value))&&creditMatches(a,q).length);
 const queried=directBrand(q);
 if(topic===0&&queried&&introOnly(queried)&&identityFields(queried).includes(q))return [];
 if(formerOperators.has(q.toUpperCase()))return [];
 const rows=serviceRows();
 if(topic!==0||award||memberView==='upgrade')return rows;
 const more=brandSearch(catalogAdditions.filter(a=>a.program&&!introOnly(a)),q);
 const exact=q&&more.filter(a=>[a.zh,a.en,a.code,a.display].filter(Boolean).map(terms).includes(q));
 if(exact?.length)return exact;
 // Keep a carrier nickname from matching unrelated programme descriptions.
 if(q&&rows.some(a=>identityFields(a).includes(q)))return rows;
 return rows.concat(more);
}
// The roster and expanded table always use the same topic-specific rows.
let showRoster=true;
const rosterDlg=$('#roster');
function groupSize(g,list){
 return (g.id==='one'&&list.length===16?'15 成員 · ':'')+list.length+' 筆';
}
function rosterName(a){
 const alias=shortNames[a.id]?.split(' ')[0];
 return alias||a.zh;
}
function rosterMark(a){
 if(markings[a.id])return tail(a);
 return '<span class="rosterCode" aria-hidden="true">'+esc(a.code||a.icao||'')+'</span>';
}
function rosterStrip(g,list){
 const chips=list.map(a=>'<button class="glanceItem" type="button" data-preview-air="'+esc(a.id)+
  '" aria-haspopup="dialog" aria-label="'+esc(a.zh+' '+a.code)+'" title="'+esc(a.zh+' '+a.code)+'">'+
  rosterMark(a)+'<span>'+esc(rosterName(a))+'</span></button>').join('');
 return '<div class="glance" role="group" aria-label="'+g.name+'航空公司速覽">'+
  '<div class="glanceRail">'+chips+'</div>'+
  '<button type="button" class="rosterAll" data-roster="'+g.id+'" aria-label="查看'+g.name+'完整名單" aria-haspopup="dialog">'+icon('all')+'全部</button></div>';
}
function showRosterDialog(el){
 const group=findGroup(el.dataset.roster);
 const members=Array.from(el.parentElement.querySelectorAll('[data-preview-air]'),b=>profileById.get(b.dataset.previewAir));
 const size=groupSize(group,members);
 $('#rosterTitle').innerHTML=icon(group.id)+esc(group.name)+'<small>'+size+'</small>';
 $('#rosterGrid').innerHTML=members.map(a=>'<button type="button" class="rosterAir" data-preview-air="'+esc(a.id)+'" aria-haspopup="dialog">'+
  (markings[a.id]?tail(a):'')+'<span><b>'+esc(a.zh)+'</b><small>'+esc((a.id==='HA'||a.id==='QL')?'班號 '+a.code:a.code||a.icao||'')+'</small></span></button>').join('');
 $('#rosterNote').textContent=group.id==='one'&&members.length===16?group.about:'';
 rosterDlg.showModal();
 rosterDlg.scrollTop=0;
}
$('#rosterClose').onclick=()=>rosterDlg.close();
rosterDlg.addEventListener('click',e=>{
 const picked=e.target.closest('[data-preview-air]');
 if(picked){openAirline(picked.dataset.previewAir);return}
 if(e.target!==rosterDlg)return;
 const box=rosterDlg.getBoundingClientRect();
 if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)rosterDlg.close();
});
function rosterEnabled(){
 return section==='all'&&!brandScope()&&!revealMatches();
}
function topicControls(controls,hint='',className='bagSwitcher catalogSwitch'){
 const toggle=rosterEnabled()?'<button class="rosterSwitch" type="button" role="switch" aria-checked="'+showRoster+'">名單速覽<span aria-hidden="true"></span></button>':'';
 return '<div class="'+className+'">'+controls+toggle+'</div>'+
  (hint?'<p class="topicHint">'+esc(hint)+'</p>':'');
}

function brandViews(){
 return brandScope()?'<p class="topicHint">另列停航、合併與暫停客運的品牌。</p>':'';
}
function syncBrandFilters(){
 $('#filterBrandView').hidden=topic!==3;
 for(const b of document.querySelectorAll('[data-filter-catalog]'))b.setAttribute('aria-pressed',String(b.dataset.filterCatalog===brandView));
 $('#filterRoster').ariaChecked=String(showRoster);
 $('#filterRoster').disabled=brandScope();
}
function indexMark(a){
 if(!a.category)return tail(a);
 return '<span class="tail directoryMark '+a.category+'" aria-hidden="true">'+icon(a.category)+'</span>';
}
function directoryRow(a){
 const operator=topic===3&&formerOperators.get(terms(input.value).toUpperCase())===a.id;
 const note=operator?'區域航班承運資訊':topic===0?a.program.name+(a.program.pps?' · PPS Club':''):a.status||mainPort(a);
 const brief=introOnly(a)?'<span class="shortTag">簡介</span>':'';
 return '<button type="button" class="entry directoryRow" data-code="'+a.id+'" aria-haspopup="dialog">'+indexMark(a)+
  '<span class="names"><b>'+esc(a.zh)+'</b><small lang="en">'+esc(a.en)+'</small></span>'+
  '<span class="planName">'+esc(note)+brief+'</span><span class="place">'+icon('pin')+esc(a.country)+'</span>'+
  '<span class="codes">'+(a.code?'<b>'+esc(a.code)+'</b>':'')+
  (a.icao&&a.id!=='QL'?'<small>'+esc(a.icao)+'</small>':'')+'</span><span class="open">'+icon('add')+'</span></button>'+creditDetails(a,false,topic===0||primary(a)==='indie');
}
function profileUpdated(id){
 const a=profileById.get(id);
 let date=a.reviewed||'2026-12-18';
 if(date<'2026-12-20'&&(serviceNotes[id]||memberBagsFor(id)?.pieceNote||['B7','AE','EN','JL','NH','BR','MU','NU','SQ','HU','NZ','5J','VJ','TK','DL','CI','PR','JX','CX','HX','FJ','MH','QF','EK','TR','FR'].includes(id)))date='2026-12-20';
 for(const r of earningRules){
  if(r.reviewed>date&&(r.fly===id||accountKey(profileById.get(r.to))===accountKey(a)))date=r.reviewed;
 }
 for(const part of loungeSections.get(id)||[])if(part.reviewed>date)date=part.reviewed;
 return date.replaceAll('-','.');
}
function directoryProfile(a,place){
 const b=regionalIntroductions[a.id],simple=introOnly(a),group=findGroup(primary(a))||archiveGroup;
 const title='<div class="profile"><div class="brandName"><div class="memoryBrand"><h2 id="modalTitle">'+esc(a.zh)+'</h2>'+AtlasMemory.button(a)+'</div><p lang="en">'+esc(a.en)+'</p></div>'+
  (a.category?indexMark(a):brandMark(a))+'</div>';
 const geography=[a.country,a.status||group.name,a.code&&a.id!=='QL'?a.code:'',a.icao&&a.id!=='QL'?a.icao:''].filter(Boolean);
 const info='<div class="geoLine">'+geography.map(s=>'<span>'+esc(s)+'</span>').join('')+'</div>'+
  '<div class="portLine">'+icon('pin')+esc(mainPort(a))+'</div>';
 const intro=brandIntro('<p class="storyText">'+esc(b?.story||a.story)+'</p>');
 const allowances=a.program&&!simple&&memberBagsFor(a.id)?'<div class="loyalty">'+memberBagDetails(a)+'</div>':'';
 const plan=a.program&&!simple?'<section class="programIntro"><span>會員制度</span><h3>'+esc(a.program.name)+'</h3><p>'+esc(a.program.note)+'</p></section>'+allowances:'';
 const birthday=birthdayBenefitRecord(a)?'<div class="loyalty">'+birthdayBenefit(a)+'</div>':'';
 const service=a.service&&!simple?'<section class="programIntro"><h3>'+esc(a.service[0])+'</h3><p>'+esc(a.service[1])+'</p></section>':'';
 const history=a.history?'<ol class="timeline">'+a.history.map(([year,line])=>'<li><time>'+esc(year)+'</time><p>'+esc(line)+'</p></li>').join('')+'</ol>':'';
 const follow=a.id==='OZ'?'<a class="nextBrand" href="?topic=brand&amp;airline=KE">查看大韓航空 →</a>':'';
 const overview=info+(topic===0?plan+birthday+intro:intro+plan+birthday)+creditDetails(a,creditMode())+service+follow+history+
  refs([...(b?.sources||[]),...a.sources],'資料來源');
 const date='<p class="asof">資料更新　'+profileUpdated(a.id)+'</p>';
 if(!bagCarriers.includes(a)&&!loungeCarriers.includes(a)){
  popup('<div class="profileDock">'+title+'</div><div class="pane directoryPane">'+overview+'</div>'+date);
  return;
 }
 const pages=[[4,plan?'品牌與會員':'基本資料',overview]];
 if(bagCarriers.includes(a))pages.push([1,'行李額度',bags(a,topic===1&&showMemberBags)]);
 if(loungeCarriers.includes(a))pages.push([2,'貴賓室',stationView(a.id,place)]);
 const initial=pages.some(([i])=>i===topic)?topic:4;
 const tabs=pages.map(([i,label])=>'<button type="button" aria-controls="panel'+i+'" aria-pressed="'+(i===initial)+'" data-index="'+i+'">'+label+'</button>').join('');
 const panes=pages.map(([i,,panel])=>'<div class="pane'+(i===4?' directoryPane':'')+'" id="panel'+i+'" '+(i===initial?'':'hidden')+'>'+panel+'</div>').join('');
 popup('<div class="profileDock">'+title+'<div class="tabs" role="group" aria-label="航空公司資訊">'+tabs+'</div></div>'+panes+date);
 if(loungeCarriers.includes(a))attachStations(a.id,place);
}
function chooseBrandView(key){
 brandView=key;expandedGroups.clear();closed.clear();
 if(!compact?.matches){sel.value='';input.value=''}
 render();
 $('#groups [data-catalog][aria-pressed=true]')?.focus({preventScroll:true});
}
function directBrand(q){
 if(!q)return;
 const available=section==='all'?[...archivedBrands,...directoryBrands]:directoryBrands.filter(a=>matchGroup(a,section));
 const exact=available.find(a=>[a.zh,a.en,a.code,a.icao,a.display].filter(Boolean).some(s=>terms(s)===q))||
  available.find(a=>identityFields(a).includes(q));
 if(exact||q.length<2)return exact;
 const starts=available.filter(a=>[a.zh,a.en].some(s=>terms(s).startsWith(q)));
 return starts.length===1?starts[0]:undefined;
}


function serviceRows(){
 const raw=queryInfo().q,geo=sel.value;
 const station=topic===2?matchAirport(raw):null;
 const q=comparingCabin()?raw.replace(cabinNames[bagCabin],' ').replace(/\bbaggage\b/gi,' ').trim():(station?.rest??raw);
 const pool=topic===1||topic===2?activeList():serviceCarriers;
 const base=pool.filter(a=>matchGroup(a,section)&&(!geo||a.country.split('／').includes(geo))&&
  (topic!==2||!airport||stationCodes(a.id).includes(airport)));
 if(station?.code){
  const name=raw.replace(/\s+lounge$/,'').match(loungeSuffix)?.[1];
  return base.filter(a=>(!q||matchesStationCarrier(a,q))&&
   (!name||roomList(a.id).some(r=>r.code===station.code&&roomTerms(r).includes(name))));
 }
 if(!q)return base;
 if(topic===2&&q.length>1){
  const exactName=base.filter(a=>roomList(a.id).some(r=>(!airport||r.code===airport)&&(terms(r.name)===q||terms(r.name).startsWith(q+' 北極星'))));
  if(exactName.length)return exactName;
  const matching=base.filter(a=>roomList(a.id).some(r=>(!airport||r.code===airport)&&roomTerms(r).includes(q)));
  if(matching.length&&(nameHint.test(q)||q.startsWith('the ')||/lounge|club|貴賓室|旗艦|櫻花|銀刃/.test(q)))return matching;
 }
 if(q.startsWith('the ')&&pool.some(a=>travelTerms.get(a.id)[2].includes(q)))return base.filter(a=>travelTerms.get(a.id)[2].includes(q));
 const byIdentity=a=>identityFields(a).includes(q)||terms(a.airport||'')===q||a.country.split('／').some(country=>terms(country)===q);
 if(comparingCabin()){
  // A carrier outside this cabin must not become a substring match, e.g. IT in United.
  const exact=bagCarriers.find(a=>terms(a.code)===q||terms(a.icao||'')===q);
  if(exact)return base.filter(a=>a===exact);
  if(bagCarriers.some(byIdentity))return base.filter(byIdentity);
  return base.filter(a=>{
   const searchable=travelTerms.get(a.id)[0]+' '+terms(cabinBags[a.id][bagCabin].join(' '));
   return q.split(/\s+/).every(word=>searchable.includes(word));
  });
 }
 if(pool.some(byIdentity))return base.filter(byIdentity);
 const exactProgram=base.filter(a=>terms(a.program?.name||'')===q);
 if(exactProgram.length)return exactProgram;
 const phrase=base.filter(a=>travelTerms.get(a.id).some(field=>field.includes(q)));
 if(phrase.length&&q.includes(' '))return phrase;
 const parts=q.split(/\s+/);
 const code=parts.find(part=>part.length===2&&pool.some(a=>terms(a.code)===part));
 return base.filter(a=>{
  if(code&&terms(a.code)!==code)return false;
  const fields=travelTerms.get(a.id);
  return parts.every(w=>fields.some(t=>t.includes(w)))
 });
}
function openTopic(a){
 if(topic===3)return 4;
 if(topic||memberView!=='program')return topic;
 const {q}=queryInfo();
 if(!q)return 0;
 const fields=travelTerms.get(a.id);
 if(fields[0].includes(q))return 0;
 if(fields[2].includes(q))return 2;
 if(fields[1].includes(q))return 1;
 const unmatched=q.split(/\s+/).filter(part=>!fields[0].includes(part));
 if(!unmatched.length)return 0;
 if(unmatched.every(w=>fields[2].includes(w)))return 2;
 if(unmatched.every(w=>fields[1].includes(w)))return 1;
 return 0;
}
// Keep the amount and unit on the same line. Other text can wrap in small cells.
function bagText(value){
 return esc(value).replace(/(\d+(?:\.\d+)?)(?: × (\d+))? (kg|磅|件|cm|英吋)/g,
  (_,count,weight,unit)=>count+(weight?'&nbsp;×&nbsp;'+weight:'')+'&nbsp;'+unit);
}
const memberBagGuide='「+」表示加贈，「共」已含原票。計件制的每件限重見表格下方。計重與計件擇一，不可相加。';
function bagViews(){
 const tab=(key,label,on)=>'<button type="button" data-bagview="'+key+'" aria-pressed="'+on+'">'+label+'</button>';
 const controls=topicControls('<div class="bagSwitch" role="group" aria-label="行李比較方式">'+
  tab('ticket','機票行李',!showMemberBags)+tab('member','會員行李',showMemberBags)+'</div>',
  showMemberBags?memberBagGuide:'');
 if(showMemberBags)return controls;
 const choices=Object.entries(bagCabins).map(([key,name])=>
  '<button type="button" data-cabin="'+key+'" aria-label="'+name+'" aria-pressed="'+(bagCabin===key)+'">'+
  (key==='premium'?'豪經艙':name)+'</button>').join('');
 const hint=bagCabin==='all'?'先顯示各家經濟艙或基本票價。切換艙等比較額度，點航空公司查看細節。':
  '只列已收錄的'+bagCabins[bagCabin]+'範例。件數 × 每件限重，會員加額另計。';
 return controls+'<div class="cabinFilter" role="group" aria-label="選擇機票艙等">'+choices+'</div><p class="topicHint">'+hint+'</p>';
}
function gradeIndex(a,label){
 const names=tierScheme(a).cards.map(c=>c.name);
 const alias={'KrisFlyer 菁英銀卡':'Elite Silver','KrisFlyer 菁英金卡':'Elite Gold','Diamond':'Diamond Medallion','Premier Gold':'Gold','Premier Platinum':'Platinum','Premier 1K':'1K','菁英虎':'菁英虎 tigerexpert','尊榮虎':'尊榮虎 tigerprime'};
 return names.indexOf(names.includes(label)?label:alias[label]);
}
function memberAmount(value,baseKg,pieceNote){
 if(baseKg&&/^\+\d+ kg$/.test(value)){
  const total=baseKg+parseInt(value,10);
  return '<span class="amount added">'+bagText(value)+'<small class="inclTotal">共 '+total+'&nbsp;kg</small></span>';
 }
 const cls=value.startsWith('+')?'added':value.startsWith('共')?'total':'other';
 // An older cached data file may still include an inline weight. Preserve it only if there is no note.
 const pieces=value.match(/^((?:\+|共 )\d+ 件)(?: × (\d+ (?:kg|磅)))?$/);
 let amount=bagText(pieces?pieces[1]:value);
 if(pieces&&!pieceNote)amount+=' <small>'+(pieces[2]?'每件 '+bagText(pieces[2]):'限重待確認')+'</small>';
 return '<span class="amount '+cls+'">'+amount+'</span>';
}
function memberBagTable(a,options={}){
 const {scope,rows,columns,note,carry,rowHeading,baseKg,pieceNote}=memberBagsFor(a.id);
 const label=esc(a.zh+'會員行李額度 · '+scope);
 const gradeAttr=name=>{
  if(!options.highlight)return '';
  const i=gradeIndex(a,name);
  return i<0?'':' data-bag-grade="'+i+'"'+(i===1?' aria-current="true"':'');
 };
 const heading=options.directory?'':'<div class="statusScope">'+esc(scope)+'</div>';
 const header='<th scope="col">'+esc(rowHeading||'會員卡級')+'</th>'+columns.map(c=>'<th scope="col"'+(rowHeading?gradeAttr(c):'')+'>'+esc(c)+'</th>').join('');
 const body=rows.map(([name,...vals],rowIndex)=>{
  const qualifier=vals.length>columns.length?vals.pop():'';
  const who=esc(name).replace(/([A-Za-z]{9,})/g,'<span class="statusWord">$1</span>').replace(/(菁英[金銀]卡)/g,'<span class="statusTitle">$1</span>');
  return '<tr'+(!rowHeading?gradeAttr(name):'')+'><th scope="row">'+who+(qualifier?'<small>'+bagText(qualifier)+'</small>':'')+'</th>'+
   vals.map((value,i)=>'<td'+(rowHeading?gradeAttr(columns[i]):'')+'>'+memberAmount(value,baseKg?.[rowIndex],pieceNote)+'</td>').join('')+'</tr>';
 }).join('');
 const table=body?'<table class="statusMatrix c'+columns.length+'" aria-label="'+label+'"><thead><tr>'+header+'</tr></thead><tbody>'+body+'</tbody></table>':'';
 const includesTotalOrWeightChange=rows.some(row=>row.slice(1,1+columns.length).some(v=>/^共 \d+ 件/.test(v)||v==='加重不加件'));
 const limitTitle=includesTotalOrWeightChange?'託運行李限重':'加贈行李限重';
 const limit=pieceNote?'<p class="bagFine pieceLimit"><b>'+limitTitle+'</b> '+bagText(pieceNote)+'</p>':'';
 const notes=(note?'<p class="bagFine">'+bagText(note)+'</p>':'')+(carry?'<p class="bagFine"><b>手提行李</b> '+bagText(carry)+'</p>':'');
 return '<div class="statusCompare">'+heading+table+limit+notes+'</div>';
}
function memberBagEntry(a){
 const b=memberBagsFor(a.id);
 return '<section class="loungeEntry statusEntry" data-code="'+a.id+'"><button type="button" class="loungeHeading" aria-haspopup="dialog" aria-label="查看'+esc(a.zh)+'會員行李額度">'+indexMark(a)+
  '<span class="loungeTitle"><b>'+esc(a.zh)+' <span class="bagCode">'+esc(a.code)+'</span></b><span>'+esc(b.scope)+'</span></span>'+
  '<span class="open">'+icon('add')+'</span></button>'+memberBagTable(a,{directory:true})+'</section>';
}
function memberBagDetails(a){
 return '<details class="memberBags"><summary>會員行李額度'+icon('down')+'</summary><div class="accessPanel">'+
  memberBagTable(a,{highlight:!needsDirectoryProfile(a)})+'<button type="button" data-bags-tab>查看機票行李與資料來源</button></div></details>';
}
function baggageList(list,group){
 if(showMemberBags)return '<div class="list">'+list.map(memberBagEntry).join('')+'</div>';
 const label=(id,title)=>'<span class="bagLabel">'+icon(id)+title+'</span>';
 const carry=label('carry','手提行李'),checked=label('case','免費託運');
 const cell=(heading,amount,detail)=>'<td><span class="narrowLabel" aria-hidden="true">'+heading+'</span>'+
  '<b>'+bagText(amount)+'</b><small>'+bagText(detail)+'</small></td>';
 const body=list.map(a=>{
  const v=travel[a.id]||serviceNotes[a.id];
  const selected=cabinBags[a.id]?.[bagCabin];
  const [scope,hand,handInfo,hold,holdInfo]=selected?
   [bagCabins[bagCabin]+'・'+selected[0],selected[1],'',selected[2],'']:v.summary;
  const warning=!selected&&v.warning?'<span class="bagAlert">'+esc(v.warning)+'</span>':'';
  return '<tr data-code="'+a.id+'"><th scope="row">'+
   '<button type="button" class="bagAirline" aria-describedby="route-'+a.id+'" aria-haspopup="dialog" aria-label="查看'+esc(a.zh)+'行李額度">'+
   indexMark(a)+'<span class="bagIdentity"><span class="bagTitle">'+esc(a.zh)+' <span class="bagCode">'+esc(a.code)+'</span></span>'+
   '<span class="bagRoute" id="route-'+a.id+'">'+esc(scope)+'</span></span><span class="open">'+icon('add')+'</span></button>'+warning+
   (selected?.[3]?'<small class="fareCondition">'+esc(selected[3])+'</small>':'')+
   '</th>'+cell(carry,hand,handInfo)+cell(checked,hold,holdInfo)+'</tr>';
 }).join('');
 return '<table class="bagCompare" aria-label="'+esc(group.name)+'行李額度比較"><thead><tr>'+
  '<th scope="col">航空公司與適用範圍</th><th scope="col">'+carry+'</th><th scope="col">'+checked+'</th>'+
  '</tr></thead><tbody>'+body+'</tbody></table>';
}
const guestHelp='攜伴人數不含本人。付費、扣哩程或使用入場券須另計。攜伴名額以當班邀請為準。';
function accessMatrix(rows,label,groups){
 const lines=items=>items.map(([who,where,guests])=>{
  const style=guests==='未列明'||guests==='不適用'?'unspecified':guests==='限本人'?'noGuest':'withGuest';
  return '<tr><th scope="row">'+esc(who).replace(/^(綠寶石|藍寶石) (Emerald|Sapphire)$/,'<span class="tierZh">$1</span> $2').replace(/([a-zA-Z]{9,})/g,'<span class="longStatus">$1</span>').replace(/^無限萬哩遊/,'<span class="programPrefix">無限萬哩遊</span><wbr>')+'</th><td>'+esc(where)+'</td><td class="'+style+'">'+
   esc(guests==='未列明'?'洽航空公司':guests).replace(/(\d+) (人|名|位|張|歲|次)/g,'$1&nbsp;$2').replace(/，(同班機|同筆訂位|同行程)$/,'<span class="guestCondition">$1</span>')+'</td></tr>';
 }).join('');
 const bodies=groups?groups.map(({label,rows})=>
  '<tbody><tr class="policyGroup"><th scope="rowgroup" colspan="3">'+esc(label)+'</th></tr>'+lines(rows)+'</tbody>'
 ).join(''):'<tbody>'+lines(rows)+'</tbody>';
 return '<div class="accessMatrix"><table aria-label="'+esc(label)+'入場與攜伴規定"><thead>'+
  '<tr><th scope="col">會員／票種</th><th scope="col">入場條件</th><th scope="col">攜伴</th></tr></thead>'+
  bodies+'</table></div>';
}
function loungeTable(a,context){
 const note=serviceNotes[a.id];
 if(note){
  const uid='policy-'+context+'-'+a.id;
  const body='<p class="policyScope">'+esc(note.access)+'</p>'+
   (note.guest?'<p class="loungeNote">'+esc(note.guest)+'</p>':'');
  if(context==='card')return body;
  return '<div class="policyStack"><div class="policyPart other">'+
   '<button type="button" class="policyToggle" aria-expanded="false" aria-controls="'+uid+'"><strong>'+
   esc(note.label||'入場條件')+'</strong>'+icon('down')+'</button><div class="policyBody" id="'+uid+'" hidden>'+body+'</div></div></div>';
 }
 return '<div class="policyStack">'+loungeSections.get(a.id).map((part,i)=>{
  const uid='policy-'+context+'-'+a.id+'-'+i;
  const tag=part.network?'<span class="networkLabel">'+icon(part.icon)+esc(part.network)+'</span>':
   part.groups?'<span class="networkLabel">含外站禮遇</span>':'';
  const label=part.network?part.network+'・聯盟通則':a.zh+'・'+part.title;
  const stationLabel=part.network?'指定聯盟館':'查館別';
  const stations=part.codes.length>0&&part.codes.length<=4?'<div class="policyCodes"><span>'+stationLabel+'</span>'+part.codes.map(code=>
   '<button type="button" data-station="'+code+'" aria-label="查看'+esc(a.zh+airports[code]+part.title)+'" title="'+esc(airports[code])+'">'+code+'</button>').join('')+'</div>':'';
  const hint=part.note?'<p class="loungeNote">'+esc(part.note)+'</p>':'';
  const exception=part.exception?'<p class="policyException"><b>適用例外</b>'+esc(part.exception)+'</p>':'';
  return '<div class="policyPart '+part.kind+'">'+
   '<button class="policyToggle" type="button" aria-expanded="false" aria-controls="'+uid+'" aria-label="'+esc(a.zh+'・'+part.title)+'">'+
   '<strong>'+esc(part.title)+'</strong>'+tag+icon('down')+'</button>'+
   '<div class="policyBody" id="'+uid+'" hidden><p class="policyScope">'+esc(part.scope)+'</p>'+
   accessMatrix(part.rows,label,part.groups)+hint+exception+stations+'</div></div>';
 }).join('')+'</div>';
}
function togglePolicy(e){
 const button=e.target.closest('.policyToggle');
 if(!button)return false;
 const pane=document.getElementById(button.getAttribute('aria-controls'));
 pane.hidden=!pane.hidden;
 button.setAttribute('aria-expanded',String(!pane.hidden));
 return true;
}
function loungeEntry(a){
 if(airport)return airportRow(a);
 return '<section class="loungeEntry" data-code="'+a.id+'">'+
  '<button type="button" aria-haspopup="dialog" class="loungeHeading" aria-label="查看'+esc(a.zh)+'貴賓室與攜伴規定">'+indexMark(a)+
  '<span class="loungeTitle"><b>'+esc(a.zh)+' <span class="bagCode">'+esc(a.code)+'</span></b><span lang="en">'+esc(a.en)+'</span></span>'+
  '<span class="open">'+icon('add')+'</span></button>'+loungeTable(a,'list')+loungeShortcut(a)+'</section>';
}
function awardLinks(a){
 if(a.awardMode)return '<div class="awardLinks"><a href="awards/?airline='+a.id+'&amp;view=ticket">'+(a.awardMode==='info'?'會員服務說明':'機票兌換方式')+'</a></div>';
 return '<div class="awardLinks"><a href="awards/?airline='+a.id+'&amp;view=upgrade">座艙升等</a><a href="awards/?airline='+a.id+'&amp;view=ticket">免費票兌換</a></div>';
}
function row(a,award){
 if(creditMode())return creditEntry(a,queryInfo().q);
 if(topic===3||topic===0&&a.category)return directoryRow(a);
 if(topic===0&&award){
  const label=a.awardMode==='info'?'會員服務說明':a.awardMode==='ticket'?'機票兌換方式':award==='ticket'?'免費票兌換':'座艙升等';
  if(a.awardMode)award='ticket';
  return '<a class="entry awardRow" href="awards/?airline='+a.id+'&amp;view='+award+'">'+tail(a)+'<span class="names"><b>'+esc(a.zh)+'</b><small>'+esc(a.en)+'</small></span><span class="planName">'+esc(a.program.name)+'</span><span class="readAward">'+label+'</span></a>';
 }
 if(topic===2)return loungeEntry(a);
 if(topic===0&&memberView==='upgrade')return upgradeEntry(a);
 return '<button class="entry" data-code="'+a.id+'" aria-haspopup="dialog">'+tail(a)+'<span class="names"><b>'+esc(a.zh)+'</b><small lang="en">'+esc(a.en)+'</small></span><span class="planName">'+esc(a.program.name+(a.program.pps?' · PPS Club':''))+'</span><span class="place">'+icon('pin')+esc(a.country)+'</span><span class="codes"><b>'+a.code+'</b><small>'+(a.id==='QL'?'':a.icao)+'</small></span><span class="open">'+icon('add')+'</span></button>'+creditDetails(a)
}
// Only the airport is shared. Airline queries and membership filters never limit the card directory.
let cardView=topic===2&&!deepLink&&params.get('view')==='cards';
let cardPanel=null,airQuery='',cardQuery='';
const baseSearchHint=input.placeholder;
const baseSearchLabel=input.getAttribute?.('aria-label');
function loungeUrl(state){
 if(!/^https?:$/.test(location.protocol))return;
 const query=new URLSearchParams();
 if(topic===2){
  query.set('topic','lounge');
  if(cardView)query.set('view','cards');
  else if(state.airline)query.set('airline',state.airline);
  if(state.airport)query.set('airport',state.airport);
  if(cardView&&state.program)query.set('program',state.program);
  if(cardView&&state.terminal)query.set('terminal',state.terminal);
 }else query.set('topic',['membership','baggage','lounge','brand'][topic]);
 const next=location.pathname+'?'+query+location.hash;
 if(next!==location.pathname+location.search+location.hash)history.replaceState(null,'',next);
}
function leaveCardView(){
 cardQuery=input.value;
 input.value=airQuery;
 input.placeholder=baseSearchHint;
 input.setAttribute('aria-label',baseSearchLabel);
 cardView=false;
}
function cardSelection(state){
 selectedAirport=airport=state.airport;
 $('#clear').hidden=!state.query;
 $('kbd').hidden=!!state.query;
 $('#size').textContent=state.ppCount?'PP '+state.ppCount+' 間':state.diningOnly?'僅餐飲':
   state.count?state.count+' 間':state.notices?'館別公告':'0 間';
 loungeUrl(state);
}
function renderCardDirectory(){
 input.placeholder='搜尋機場、信用卡、會籍或館名';
 input.setAttribute('aria-label',input.placeholder);
 $('#active').hidden=true;
 $('#heading').textContent='信用卡貴賓室';
 $('.directory').dataset.quick='false';
 $('.awardNav').href='awards/';
 $('.awardNav').ariaLabel='哩程兌換';
 if(cardPanel){cardPanel.show(selectedAirport);return}
 const root=$('#cardPanel').attachShadow({mode:'open'});
 root.append($('#cardTemplate').content.cloneNode(true));
 cardPanel=startGuide(cardLoungeGuide,{root,search:input,airport:selectedAirport,visible:()=>cardView,change:cardSelection});
}
$('#loungeViews').addEventListener('click',e=>{
 const button=e.target.closest('[data-lounge]');
 if(!button||cardView===(button.dataset.lounge==='cards'))return;
 if(cardView){
  const typed=airportFromQuery(terms(input.value))||Object.keys(cardLoungeGuide.airports).find(key=>key===input.value.trim().toUpperCase()||terms(cardLoungeGuide.airports[key][0])===terms(input.value));
  if(!selectedAirport&&typed){selectedAirport=typed;input.value=''}
  leaveCardView();
 }else{
  selectedAirport=airport;
  const typed=matchAirport(queryInfo().q);
  airQuery=typed.code?typed.rest:input.value;
  input.value=cardQuery;
  cardView=true;
 }
 render();
 if(!cardView)loungeUrl({airport});
});
$('#topics').addEventListener('click',e=>{
 const b=e.target.closest('[data-topic]');
 if(!b)return;
 if(cardView){
  if(b.dataset.topic==='2')return;
  leaveCardView();
 }
 if(queryInfo().cross&&b.dataset.topic!=='0')input.value=creditPair(queryInfo().q)?.fly||queryInfo().q;
 topic=Number(b.dataset.topic);
 if(topic!==3)brandView='live';
 if(topic===3&&directBrand(queryInfo().q)?.category==='past')brandView='past';
 render();
 if(cardPanel||params.get('topic')==='lounge'||location.search.includes('topic=lounge'))loungeUrl({airport});
});
function syncMobileSearch(rows,query,current,award){
 const single=query&&rows.length===1?rows[0]:null;
 const primaryMatch=single&&serviceCarriers.includes(single)&&!creditMode();
 const nav=$('.awardNav');
 nav.href=primaryMatch?'awards/?airline='+encodeURIComponent(single.id)+(award?'&view='+award:''):'awards/';
 nav.ariaLabel=primaryMatch?single.zh+'哩程兌換':'哩程兌換';
 const quick=topic===3&&!brandScope()&&rows.length>0&&(!!single||section!=='all');
 $('.directory').dataset.quick=String(quick);
 if(compact?.matches){
  if(section!=='all'||sel.value)$('#heading').textContent='篩選結果';
  else if(quick&&single)$('#heading').textContent=findGroup(primary(single))?.name||'搜尋結果';
 }
 const count=Number(section!=='all')+Number(!!sel.value)+Number(brandScope());
 $('#filterCount').hidden=!count;
 $('#filterCount').textContent=count;
 $('#showResults').textContent='查看 '+rows.length+' 筆結果';
 const filters=[section!=='all'?current.name:'',sel.value,brandScope()?'停航與歷史':''].filter(Boolean);
 $('#active').hidden=!filters.length;
 $('#active').innerHTML='<span>'+filters.map(esc).join(' · ')+'</span><button type="button" id="clearConditions">清除篩選</button>';
}
function groupIntro(group){
 if(section==='all')return '';
 const link=group.link?' <a href="'+esc(sourceAddress(group.link)||'#')+'" target="_blank" rel="noopener noreferrer">參考來源</a>':'';
 const intro='<p class="intro">'+group.about+link+'</p>';
 return compact?.matches?'<details class="groupNote"><summary>關於'+group.name+icon('down')+'</summary>'+intro+'</details>':intro;
}
function render(){
 syncBrandFilters();
 $('#homeQuick').hidden=topic!==3||section!=='all'||!!input.value.trim()||!!sel.value||brandScope();
 $('#loungeViews').hidden=topic!==2;
 $('#cardPanel').hidden=!cardView;
 $('#groups').hidden=cardView;
 $('main').dataset.cardView=String(cardView);
 for(const b of document.querySelectorAll('[data-lounge]'))b.setAttribute('aria-pressed',String((b.dataset.lounge==='cards')===cardView));
 if(cardView){
  document.querySelectorAll('[data-topic]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic==='2')));
  renderCardDirectory();
  return;
 }
 bagCabin=topic===1&&!showMemberBags?(requestedCabin(input.value)||selectedCabin):'all';
 options();
 const menuSource=topic===3?directoryBrands:activeList();
 document.querySelectorAll('[data-group]').forEach(b=>{
  const count=menuSource.filter(a=>matchGroup(a,b.dataset.group)).length;
  b.querySelector('.count').textContent=count;
 });
 document.querySelectorAll('[data-topic]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.topic)===topic)));
 document.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.group===section));
 const {award,q}=queryInfo();
 const previousAirport=airport;
 airport=topic===2?(matchAirport(q).code||selectedAirport):'';
 if(topic===2&&!dlg.open&&airport!==previousAirport)loungeUrl({airport});
 const rows=findRows(),current=findGroup(section),query=!!input.value.trim();
 $('#clear').hidden=!query;$('kbd').hidden=query;
 $('#heading').textContent=query?'搜尋結果':brandScope()?'停航與歷史':creditMode()&&section==='all'?'執飛航空':current.name;
 $('#size').textContent=rows.length+(creditMode()?' 家':' 筆');
 syncMobileSearch(rows,query,current,award);
 const show=brandScope()?[archiveGroup]:section==='all'?groups.slice(1):[current];
 let content=show.map(g=>{
  const list=rows.filter(a=>section==='all'?primary(a)===g.id:matchGroup(a,g.id));
  if(!list.length)return '';
  return '<details class="family" data-id="'+g.id+'" '+(familyOpen(g.id)?'open':'')+'><summary>'+icon(g.id)+'<span class="famtitle">'+g.name+'</span><span class="fameng" lang="en">'+g.en+'</span><span class="famcount">'+groupSize(g,list)+'</span>'+icon('down')+'</summary>'+groupIntro(g)+(topic===1?baggageList(list,g):'<div class="list">'+list.map(a=>row(a,award)).join('')+'</div>')+'</details>'+(rosterEnabled()?rosterStrip(g,list):'');
 }).join('');
 if(topic===2){
  const notices=airportAdvisories();
  if(notices&&!content){
   $('#size').textContent='服務說明';
   $('#showResults').textContent='查看服務說明';
  }
  content=loungeSearchHeader(notices&&!content)+((content+notices)||'<div class="empty"><b>這個範圍未收錄相符的館別</b><p>可換一座機場，或取消機場篩選查看航空公司的官方查詢入口。</p><button type="button" id="showAll">顯示全部航空公司</button></div>');
 }
 if(topic===1)content=bagViews()+content;
 if(creditMode())content=creditHeader(rows,q)+(content||creditEmpty(q));
 if(topic===0)content=(award&&rows.length?'<div class="awardIntro">選擇航空公司查看'+(award==='ticket'?'免費票兌換':'座艙升等')+'規則</div>':membershipViews())+content;
 if(topic===3)content=brandViews()+(content||'<div class="empty"><b>這個範圍內沒有符合的品牌</b><p>圖鑑選列主要區域與國際客運航空，可改用航空公司名稱或代碼查詢。</p><button type="button" id="showAll">顯示全部航空公司</button></div>');
 if(topic===0&&!creditMode()&&!rows.length)content+='<div class="empty"><b>沒有符合條件的會員資料</b><button type="button" data-browse>查詢品牌介紹</button></div>';
 if(topic===1&&!rows.length)content+=comparingCabin()?
  '<div class="empty"><b>目前範圍尚未收錄這個艙等的行李資料</b><p>未列出不代表航空公司沒有提供此艙等。</p><button type="button" data-cabin="all">查看代表票價</button></div>':
  '<div class="empty"><b>沒有符合條件的行李資料</b><button type="button" data-browse>查詢品牌介紹</button></div>';
 $('#groups').dataset.glance=String(showRoster);
 $('#groups').innerHTML=content||'<div class="empty"><b>這個範圍內沒有符合的航空公司</b><p>可改用會員計畫、航空公司名稱或代碼，也可以清除分類限制。</p><button type="button" id="showAll">顯示全部航空公司</button></div>';
}
$('#groups').addEventListener('change',e=>{
 if(e.target.id==='creditTarget'){
  const pair=creditPair(queryInfo().q);
  creditTarget=e.target.value;
  if(pair&&creditTarget!==pair.to)input.value=pair.fly;
  render();$('#creditTarget').focus({preventScroll:true});return;
 }
 if(e.target.id!=='airportFilter')return;
 selectedAirport=e.target.value;closed.clear();
 const match=matchAirport(queryInfo().q);
 if(match.code)input.value=match.rest;
 render();loungeUrl({airport});$('#airportFilter').focus({preventScroll:true});
});
function choose(id){section=id;brandView='live';selectedAirport='';closed.clear();expandedGroups.clear();if(id==='all')creditTarget='';input.value='';sel.value='';options();render()}
// Reuse the live controls in the unified filter sheet so that counts and selections cannot diverge.
function setConditions(group,resetCountry=false){
 section=group;
 if(group!=='all')brandView='live';
 if(resetCountry){sel.value='';brandView='live'}
 closed.clear();expandedGroups.clear();
 render();
}
$('#menu').addEventListener('click',e=>{
 const b=e.target.closest('[data-group]');
 if(!b)return;
 if(filterSheet.open){setConditions(b.dataset.group);return}
 choose(b.dataset.group);
 if($('.controls').getBoundingClientRect().top<0)$('main').scrollIntoView({block:'start'});
});
$('#filterButton').onclick=()=>{
 $('#filterFields').prepend($('#menu'));
 filterSheet.showModal();
};
$('#filterBrandView').onclick=e=>{
 const b=e.target.closest('[data-filter-catalog]');
 if(b){
  brandView=b.dataset.filterCatalog;
  section='all';closed.clear();expandedGroups.clear();
  render();b.focus({preventScroll:true});
  return;
 }
 if(e.target.closest('#filterRoster')&&!brandScope()){
  showRoster=!showRoster;render();$('#filterRoster').focus({preventScroll:true});
 }
};
$('#resetFilter').onclick=()=>setConditions('all',true);
$('#showResults').onclick=$('#dismissFilter').onclick=()=>filterSheet.close();
filterSheet.onclick=e=>{
 if(e.target===filterSheet){const r=filterSheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)filterSheet.close()}
};
filterSheet.onclose=()=>{
 $('.directory').before($('#menu'));
 $('#filterButton').focus({preventScroll:true});
};
compact?.addEventListener('change',()=>{
 if(filterSheet.open)filterSheet.close();
 render();
});
input.addEventListener('keydown',e=>{
 if(e.key!=='Enter'||e.isComposing||!compact?.matches)return;
 e.preventDefault();
 input.blur();
 $('.directory').scrollIntoView({block:'start'});
});
$('#groups').addEventListener('click',e=>{
 const toggle=e.target.closest('.rosterSwitch');
 if(toggle){
  showRoster=!showRoster;
  toggle.setAttribute('aria-checked',String(showRoster));
  $('#groups').dataset.glance=String(showRoster);return;
 }
 const full=e.target.closest('[data-roster]');
 if(full){showRosterDialog(full);return}
 const quick=e.target.closest('[data-preview-air]');
 if(quick){openAirline(quick.dataset.previewAir);return}
 if(togglePolicy(e))return;
 const viewKey=e.target.closest('[data-catalog]');
 if(viewKey)return chooseBrandView(viewKey.dataset.catalog);
 if(e.target.closest('[data-browse]')){topic=3;input.value=queryInfo().q;brandView=directBrand(input.value)?.category==='past'?'past':'live';render();return}
 const memberButton=e.target.closest('[data-memberview]');
 if(memberButton){
  if(queryInfo().cross&&memberButton.dataset.memberview!=='cross')input.value=creditPair(queryInfo().q)?.fly||queryInfo().q;
  if(memberView!==memberButton.dataset.memberview)creditTarget='';
  memberView=memberButton.dataset.memberview;
  render();
  $('#groups [data-memberview][aria-pressed=true]')?.focus({preventScroll:true});
  return;
 }
 const cabin=e.target.closest('[data-cabin]');
 if(cabin){
  const typed=requestedCabin(input.value);
  if(typed)input.value=input.value.replace(cabinNames[typed],' ').replace(/\s+/g,' ').trim();
  selectedCabin=cabin.dataset.cabin;
  render();
  $('#groups [data-cabin][aria-pressed=true]')?.focus({preventScroll:true});
  return;
 }
 const view=e.target.closest('[data-bagview]');
 if(view){
  showMemberBags=view.dataset.bagview==='member';
  render();
  $('#groups [data-bagview][aria-pressed=true]')?.focus({preventScroll:true});
  return;
 }
 let b=e.target.closest('[data-code]'),sum=e.target.closest('summary');if(b)openAirline(b.dataset.code,topic===2?(e.target.closest('[data-station]')?.dataset.station||airport||queryRooms(b.dataset.code)[0]?.code):'');else if(sum?.parentElement.matches('.family')){
  const el=sum.parentElement,id=el.dataset.id;
  if(revealMatches())return;
  if(section==='all')el.open?expandedGroups.delete(familyKey(id)):expandedGroups.add(familyKey(id));
  else el.open?closed.add(id):closed.delete(id);
 }else if(e.target.closest('#showAll'))choose('all')
});
$('#active').addEventListener('click',e=>{if(e.target.closest('#clearConditions'))setConditions('all',true);else if(e.target.closest('#reset')){if(comparingCabin())selectedCabin='all';choose('all');input.focus({preventScroll:true})}});
$('#clear').onclick=()=>{
 if(cardView)cardPanel.clearQuery();
 else{input.value='';selectedAirport='';render();if(topic===2)loungeUrl({airport})}
 input.focus();
};
input.oninput=()=>{
 if(cardView){cardPanel.render();return}
 const {q,intent,member,upgrades,cross}=queryInfo();
 if(intent===null&&['pps club','solitaire pps club','pps value'].includes(q)){topic=0;memberView='program';brandView='live';section='all';selectedAirport='';creditTarget='';sel.value='';options();render();return;}
 if(cross){
  const pair=creditPair(q);
  if(!creditMode()||pair)creditTarget='';
  if(pair){
   const flight=profileById.get(pair.fly);
   if(!matchGroup(flight,section))section='all';
   if(sel.value&&!flight.country.split('／').includes(sel.value))sel.value='';
  }
  topic=0;memberView='cross';brandView='live';render();return;
 }
 const match=matchAirport(q);
 // Do not leave partner search halfway through typing a programme name
 // (e.g. AIR is also an archived airline alias).
 if(intent===null&&creditMode()&&q&&[...planTargets.keys()].some(name=>name.startsWith(q))){
  render();return;
 }
 // The first two letters of KUL, ICN, etc. can switch to the directory.
 // A complete airport takes precedence over loose brand aliases. Preserve
 // exact airline ICAO searches in the directory (e.g. Cebu Pacific / CEB).
 if(intent===null&&match.code&&airportCodes.includes(match.code)&&
    (topic===2||(topic===3&&!directoryBrands.some(a=>a.icao===q.toUpperCase())))){
  topic=2;brandView='live';render();return;
 }
 const parent=formerOperators.get(q.toUpperCase());
 if(intent===null&&parent){
  topic=3;brandView='live';selectedAirport='';
  if(!matchGroup(profileById.get(parent),section))section='all';
  if(sel.value&&profileById.get(parent).country!==sel.value)sel.value='';
 }
 const brand=directBrand(q);
 if(match.code&&match.rest&&intent===null&&!brand)topic=2;
 if(intent===null&&brand){
  if(brand.category==='past'){topic=3;brandView='past'}
  else if(needsDirectoryProfile(brand)&&topic!==1&&topic!==2&&!creditMode()&&(topic!==0||!brand.program||introOnly(brand)||memberView!=='program')){topic=3;brandView='live'}
  else if(brandView==='past')brandView='live';
 }
 if(intent===null&&q&&topic===3&&section==='all'&&!brand){
  const historical=brandSearch(archivedBrands,q).length>0;
  if(!historical)brandView='live';
  else if(!brandSearch(directoryBrands,q).length)brandView='past';
 }
 if(!q&&intent===null&&topic===3&&brandView==='past'&&!input.value)brandView='live';
 if(upgrades)memberView='upgrade';
 if(intent!==null){topic=intent;brandView='live'}
 if(intent===null&&topic===3&&q&&!brand&&!brandSearch(directoryBrands,q).length&&!brandSearch(archivedBrands,q).length){
  if(loungeCarriers.some(a=>travelTerms.get(a.id)[2].includes(q))&&q.length>2)topic=2;
  else if(serviceCarriers.some(a=>travelTerms.get(a.id)[0].includes(q)))topic=0;
 }
 if(member)showMemberBags=true;
 else if(topic===1&&requestedCabin(q))showMemberBags=false;
 else if(intent===1&&/(手提|託運|機票)行李/.test(terms(input.value)))showMemberBags=false;
 render();
};
sel.onchange=render;
document.addEventListener('keydown',e=>{if(e.key==='/'&&!dlg.open&&!rosterDlg.open&&!filterSheet.open&&e.target!==input&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();input.focus()}});
function popup(s){
 const content=$('#detailContent');
 content.innerHTML=s;
 if(compact?.matches){
  for(const links of content.querySelectorAll('.sources')){
   if(links.closest('.roomDetails,.stationNotice'))continue;
   const count=links.querySelectorAll('a').length;
   if(count<2)continue;
   const fold=document.createElement('details');
   fold.className='sourceFold';
   const label=links.querySelector('b');
   fold.innerHTML='<summary>'+esc(label?.textContent||'資料來源')+'（'+count+'）'+icon('down')+'</summary>';
   label?.remove();
   links.before(fold);
   fold.append(links);
  }
 }
 dlg.showModal();dlg.scrollTop=0;document.body.classList.add('locked');
}
// Ordered tiers keep the programme's own spelling. Other products are described separately.
function tierScheme(a){
 const [main,extra]=a.program.tiers.split(/，(?=另設|另有)/);
 const names=main.split(/\s*→\s*/);
 if(names.length<2)return {cards:[],extra:''};
 const namedTones={
  silver:'silver',plata:'silver','銀卡':'silver','silver+':'pewter',gold:'gold',oro:'gold','金卡':'gold',
  bronze:'bronze',platinum:'platinum',platino:'platinum','白金卡':'platinum','鉑金卡':'platinum',
  diamond:'midnight',diamante:'midnight','鑽石卡':'midnight','晶鑽卡':'midnight',black:'onyx','黑鑽卡':'onyx',
  blue:'ocean',red:'red',burgundy:'red','綠卡':'green',emerald:'green','翡翠卡':'green',
  titanium:'titanium',sapphire:'ocean',crystal:'silver','華夏卡':'pearl'
 };
 const schemes={
  COSMILE:['pearl','marine','bronze','onyx'],
  'Miles & More':['pearl','silver','gold','onyx'],
  'KrisFlyer':['midnight','silver','gold'],
  'SKYPASS':['pearl','ocean','titanium','marine','midnight'],
  'Royal Club':['bronze','silver','gold','titanium'],
  'tigerclub':['pearl','onyx'],
  'EGYPTAIR Plus':['ocean','silver','gold','titanium','platinum'],
  'Aeroplan':['pearl','ocean','silver','gold','titanium','onyx']
 };
 const defaults={2:['pearl','midnight'],3:['pearl','silver','midnight'],4:['pearl','silver','gold','midnight'],5:['pearl','ocean','silver','gold','midnight'],6:['pearl','ocean','silver','gold','titanium','onyx']};
 const cards=names.map((name,i)=>{
  const label=name.toLowerCase();
  const tone=schemes[a.program.name]?.[i]||namedTones[label]||
   (/ silver$/.test(label)?'silver':/ gold$/.test(label)?'gold':/^(platinum |platino )/.test(label)?'titanium':null)||
   defaults[names.length]?.[i]||'midnight';
  return {name,tone};
 });
 return {cards,extra};
}
// Original line drawings inspired by the existing brand-tail descriptions.
// Not reproductions of the carriers' printed membership cards or trademarks.
const motifShapes={
 BR:'<circle cx="24" cy="24" r="16"/><ellipse cx="24" cy="24" rx="8" ry="16"/><path d="M8 24h32M24 8v32M12 16q12 8 24 0M12 32q12-8 24 0"/><path d="M24 2l3 15 7-7-4 11 16 3-16 3 4 11-7-7-3 15-3-15-7 7 4-11-16-3 16-3-4-11 7 7z" fill="currentColor" fill-opacity=".15"/>',
 CI:'<g>'+Array.from({length:5},(_,i)=>'<ellipse cx="24" cy="13.5" rx="7.5" ry="11" transform="rotate('+(72*i)+' 24 24)"/>').join('')+'</g><circle cx="24" cy="24" r="4"/><path d="M24 18v12M18 24h12"/>',
 JX:'<ellipse cx="24" cy="24" rx="21" ry="10" transform="rotate(-29 24 24)"/><ellipse cx="24" cy="24" rx="19" ry="7" transform="rotate(34 24 24)"/><path d="M25 3l3 15 13 7-14 3-6 15-2-15L4 22l15-3z" fill="currentColor" fill-opacity=".25"/><path d="M10 8l1 4 4 1-4 1-1 4-1-4-4-1 4-1zM40 8l1 4 4 1-4 1-1 4-1-4-4-1 4-1z"/>',
 NH:'<path d="M9 38 23 5h11L20 38zM21 38 35 5h4L25 38zM8 42h34"/>',
 SQ:'<path d="M4 35c12-1 13-18 20-22l7-7M8 39c12-1 16-16 21-21L40 8M13 43c11-1 17-13 22-17l10-8M22 34l10-1 10 6"/>',
 TG:'<path d="M24 40C8 37 5 24 13 17q-1-10 11-13 12 3 11 13c8 7 5 20-11 23Z"/><path d="M24 39q-15-12-4-24 7-4 4-11M24 39q15-12 4-24"/><circle cx="24" cy="24" r="5"/>',
 UA:'<circle cx="24" cy="24" r="19"/><ellipse cx="24" cy="24" rx="9" ry="19"/><path d="M5 24h38M9 13q15 10 30 0M9 35q15-10 30 0M24 5v38"/>',
 AF:'<path d="M8 43Q30 26 40 4M14 43Q34 26 44 4M3 43Q25 26 35 4M29 43Q38 33 45 23"/>',
 KL:'<path d="M6 15l8 12 10-18 10 18 8-12-5 19H11zM10 39h28M24 3v7M20 6h8"/><circle cx="6" cy="14" r="2"/><circle cx="42" cy="14" r="2"/>',
 DL:'<path d="M24 5 44 41l-20-8L4 41zM24 5v28M4 41h40"/><path d="M10 43h28"/>',
 VN:'<path d="M24 39C8 28 15 11 24 4c9 7 16 24 0 35ZM24 39C1 37 3 16 7 10q13 15 17 29ZM24 39c23-2 21-23 17-29q-13 15-17 29ZM24 39q-13 3-20-7M24 39q13 3 20-7"/>',
 CX:'<path d="M4 35c24-3 7-21 30-28-7 9-8 18-15 26l23-8C31 40 14 42 4 35Z"/><path d="M7 39c12 4 24-1 32-6M16 31c9-6 10-13 15-19"/>',
 JL:'<path d="M5 26q0-17 19-17t19 17q0 15-19 17T5 26ZM24 34q-5-13 4-19l10-4M24 34q-12-8-12-20M24 34q-17-3-18-12M24 33q12-6 16-9"/>',
 BA:'<path d="M4 12C22-2 31 32 44 15M4 19C22 5 31 39 44 22M4 27C22 13 31 47 44 30M4 34C22 20 31 54 44 37"/>',
 QR:'<path d="M9 38q10-4 14-17l7-4 7 9-7 10-10 2-6 6M24 21C14 15 15 7 11 3M28 19C22 12 24 7 21 2M31 28h1"/><path d="M8 42h32"/>',
 QF:'<path d="M4 38q20 2 24-16l7-8-1-8 6 7 4 2-3 3-6 1-3 12 5 7 7 3M31 31l-8 4-4 7M4 38q13 3 21-1"/>',
 EK:'<path d="M5 9q17 19 38 4M5 17q17 19 38 4M5 25q17 19 38 4M5 33q17 19 38 4M5 4v40"/>',
 EY:'<path d="M4 10 16 4l12 6 12-6 4 12-16 12 16 12-12 4-12-8-16 8V28l12-12ZM4 10l16 26 8-26v18L4 28M16 4l12 24 12-24"/>',
 PR:'<circle cx="24" cy="24" r="8"/>'+Array.from({length:12},(_,i)=>'<path d="M24 13v-9" transform="rotate('+(i*30)+' 24 24)"/>').join(''),
 PG:'<path d="M7 42Q34 31 34 5M13 42Q38 28 38 8M19 42Q43 24 42 11M5 36q21-11 19-27"/>',
 IT:'<path d="M5 4q18 9 26 17L5 13M5 19q23 8 30 17L5 30M43 4Q24 9 15 17L43 14M43 20Q26 25 15 36L43 30M5 44l18-8 9 8"/>',
 TR:'<circle cx="24" cy="24" r="18" stroke-dasharray="5 3"/><path d="M12 14h24M12 24h17M12 34h24M32 21l7 3-7 3"/>',
 A3:'<path d="M5 23Q16 7 24 24Q32 7 43 23M5 31Q16 15 24 32Q32 15 43 31M12 15q12-9 24 0"/>',
 AC:'<path d="M24 4l5 10 7-5-2 9 8 2-10 8 3 7-9-2v10h-4V33l-9 2 3-7-10-8 8-2-2-9 7 5Z"/><circle cx="24" cy="24" r="21"/>',
 CA:'<path d="M5 42Q20 20 39 7l-5 10 10-1-14 9-2 10q-5-11-16-6M7 37q22 2 30-10M4 29q18-8 23-21"/>',
 AI:'<path d="M5 39V13l19-9 19 9v26M10 39V16l14-7 14 7v23M16 39V21l8-5 8 5v18M4 43h40"/>',
 NZ:'<path d="M8 42C10 15 42 3 42 24c0 13-19 16-19 3 0-8 11-8 11-1M8 42L28 21M13 34l-5-10M19 28l-5-10M26 21l-4-10M32 15l-2-8"/>',
 OS:'<path d="M5 13h21L18 5l26 20-26 17 8-13H5zM5 20h27M5 25h32"/>',
 AV:'<path d="M4 41Q36 34 43 5M9 43Q37 37 44 15M4 32Q30 18 32 4M5 24Q19 14 21 4"/>',
 SN:'<g fill="currentColor" fill-opacity=".35"><circle cx="11" cy="8" r="3"/><circle cx="18" cy="13" r="4"/><circle cx="26" cy="20" r="5"/><circle cx="35" cy="29" r="6"/><circle cx="42" cy="39" r="4"/><circle cx="11" cy="24" r="4"/><circle cx="19" cy="31" r="5"/><circle cx="27" cy="40" r="4"/></g>',
 CM:'<path d="M7 42A38 38 0 0 1 42 7M13 42A32 32 0 0 1 42 13M19 42A26 26 0 0 1 42 19M25 42A20 20 0 0 1 42 25M8 42 42 8M16 4Q11 26 43 33M4 16Q26 11 33 43"/>',
 OU:'<g>'+Array.from({length:16},(_,i)=>'<rect x="'+(7+i%4*8.5)+'" y="'+(7+Math.floor(i/4)*8.5)+'" width="8.5" height="8.5"'+((i+Math.floor(i/4))%2?' fill="currentColor" fill-opacity=".24"':'')+'/>').join('')+'</g>',
 MS:'<path d="M8 39q6-7 6-19l8-12 18 8-8 5-5 14-11 4M22 20h3M3 35q18 8 35-1M3 40q18 5 38-4"/>',
 ET:'<path d="M4 10q17 22 39 28M9 4q13 22 35 27M18 4q8 16 26 21M5 20q11 17 30 24"/>',
 AZ:'<path d="M9 4v40M15 4v40M21 4v40M31 4l-9 40M38 4l-9 40M44 4l-9 40"/>',
 LO:'<circle cx="24" cy="24" r="20"/><path d="M4 24h12l10-10 11 10 7-2M7 30l14-2 9 8 8-6"/>',
 LH:'<circle cx="24" cy="24" r="19"/><path d="M5 32q11-2 18-12l7-8 6-2-4 5 10 1-12 3-6 12-12 5M20 25l15 5"/>',
 ZH:'<path d="M3 33q11-2 22-13l13-7-8 12 15 3-23 9M9 35l7-7M30 11q7-6 14-5"/>',
 SA:'<path d="M5 8 20 22 44 22M5 40l15-14h24M5 17l12 7L5 31M4 4l20 14h20M4 44l20-14h20"/>',
 LX:'<path d="M19 5h10v14h14v10H29v14H19V29H5V19h14z" fill="currentColor" fill-opacity=".15"/><rect x="3" y="3" width="42" height="42" rx="4"/>',
 TP:'<path d="M4 9h22v7h-8v25h-7V16H4zM26 9h10q9 0 9 10t-9 10h-3v12h-7zM33 16h3q3 0 3 3t-3 3h-3z"/>',
 TK:'<circle cx="24" cy="24" r="19"/><path d="M8 34q15-4 19-18l6-9-2 12 9-2-13 12q-7 10-19 5Z"/>',
 AR:'<path d="M3 30q17-1 26-14l15-7-6 11-16 11-19 4M8 39q16-2 25-8M17 42l10-3"/>',
 AM:'<path d="M9 38V24l5-12 24-5-8 9 9 8-8 9-10 1-5 10M15 17l13-5M15 23l9 2M30 31l9 8M11 42h27"/>',
 UX:'<path d="M7 31q0-12 10-12t10 10v7M27 29q0-10 10-10 9 0 9 9H28M7 31q0 9 10 9 8 0 10-11"/>',
 MU:'<path d="M5 29q16-21 25-18l13 2-14 5-4 10q-4 10-20 10l11-10M10 32l22-5 9 5"/>',
 GA:'<path d="M4 43 14 5M12 43 22 5M20 43 30 5M28 43 38 5M36 43 46 5M4 43h32" transform="skewY(-8)"/>',
 KQ:'<circle cx="24" cy="24" r="19"/><path d="M16 12v25m0-11 17-14M16 26l19 14M4 39q20 12 40-1"/>',
 KE:'<circle cx="24" cy="24" r="20"/><path d="M4 24c9-14 15-6 20 0s11 14 20 0M4 28c9-14 15-6 20 0s11 14 20 0"/><path d="M28 9a13 13 0 0 1 8 4"/>',
 ME:'<path d="M24 3v40M24 4l-9 11h6L8 25h13L3 36h18v7h6v-7h18L28 25h12L27 15h6z"/>',
 SK:'<path d="M7 12h14l-2 7H9l-1 6h12l-3 11H4M27 12h8l9 24h-7l-2-8h-9l-4 8h-7zM29 20l-2 5h7z" transform="skewX(-5)"/>',
 SV:'<path d="M24 6v29M24 7Q13 4 6 15q12-7 18-2Q35 4 42 15q-12-7-18-2M24 14Q10 14 9 25q9-9 15-6Q38 14 39 25q-9-9-15-6M9 36l29 8M38 36 9 44"/>',
 RO:'<circle cx="24" cy="24" r="19"/><path d="m6 32 16-16 18-5-13 11 12 8-16 2-7 6z"/>',
 VS:'<path d="M5 8 20 35 42 8M10 8l11 17L37 8M8 41l33-7"/>',
 MF:'<path d="M4 16q12 4 20 13 8-9 20-13L34 30l9 2-16 4-3 7-3-7-16-4 9-2zM24 29l4-10"/>',
 AS:'<path d="M6 38 18 14 24 24 32 8 43 38zM16 38l8-12 8 12M6 43h37"/><path d="M10 8q8-7 16 0"/>',
 AA:'<path d="M4 8h28l10 7H4M4 21h20l10 7H4M4 34h12l10 7H4M36 9 8 42"/>',
 FJ:'<rect x="5" y="5" width="38" height="38"/><path d="m24 5 19 19-19 19L5 24zM24 13l11 11-11 11-11-11zM5 5l38 38M43 5 5 43"/><circle cx="24" cy="24" r="5"/>',
 AY:'<path d="M6 9h37l-6 8H17l-4 7h20l-5 8H9l-3 8H1zM5 43h38"/>',
 HA:'<g>'+Array.from({length:5},(_,i)=>'<path d="M24 24Q4 10 15 5q13-5 9 19Z" transform="rotate('+(i*72)+' 24 24)"/>').join('')+'</g><circle cx="24" cy="24" r="3"/><path d="M6 42q21 3 36-9"/>',
 IB:'<path d="M4 7q24 10 40 35M4 16q18 6 40 26M4 27q12 3 28 15M4 39h28M12 4q18 7 32 26"/>',
 MH:'<path d="M24 4 41 19 24 38 7 19zM24 4v39M7 19q17-13 34 0M12 25q12 8 24 0M12 15l12 4 12-4"/>',
 WY:'<path d="M5 37C21 34 18 11 44 6M9 42c22-7 20-24 35-29M20 42c16-10 18-19 24-22M5 29q14 0 21-13"/>',
 AT:'<path d="m24 10 4 11h12l-10 7 4 12-10-8-10 8 4-12-10-7h12z"/><path d="M43 17A20 20 0 1 1 13 7M45 23A23 23 0 0 1 6 40"/>',
 RJ:'<path d="M5 18l8 10 8-11 3 11 3-11 8 11 8-10-5 18H10zM10 41h28M24 4v9M20 8h8"/><circle cx="5" cy="16" r="2"/><circle cx="43" cy="16" r="2"/>',
 UL:'<path d="M24 38q-5-15-20-25 17-2 20 15Q25 4 39 5q-8 12-7 23 6-9 12-9-3 13-20 19Z"/><path d="M24 38l-7 6M25 38l8 6"/><circle cx="32" cy="16" r="2"/>',
 CZ:'<g>'+Array.from({length:5},(_,i)=>'<path d="M24 25C6 4 26-4 33 9q1 7-9 16Z" transform="rotate('+(i*72)+' 24 25)"/>').join('')+'</g><circle cx="24" cy="25" r="5"/>',
 HU:'<circle cx="24" cy="9" r="6"/><path d="M24 39C7 34 2 22 9 17q3 15 15 14 12 1 15-14c7 5 2 17-15 22ZM24 31v-12"/>',
 AK:'<path d="M6 31 19 9l11 29M11 26h15M32 33q10-13 14-26M28 39q13-7 18-4"/>',
 '7C':'<g fill="currentColor" fill-opacity=".24"><circle cx="11" cy="11" r="6"/><circle cx="30" cy="10" r="4"/><circle cx="41" cy="21" r="4"/><circle cx="21" cy="24" r="7"/><circle cx="9" cy="37" r="4"/><circle cx="34" cy="39" r="6"/></g>',
 VJ:'<path d="M3 40 15 8l9 24L37 8l8 32M3 43h42M12 40 5 25M41 39l-5-11"/>',
 WN:'<path d="M5 43 17 5h8L13 43zM18 43 30 5h8L26 43zM31 43 43 5h4L35 43z"/>'
};
function tierArt(a){
 const seed=[...a.id].reduce((n,c)=>n*37+c.charCodeAt(0),0)>>>0;
 const hue=(a.hues||[]).filter(x=>/^[0-9a-f]{6}$/i.test(x));
 const guide=Array.from({length:8},(_,i)=>{
  const vary=(seed%23)-11;
  return '<path d="M'+(82+i*7)+' -6 Q'+(134+vary+i*7)+' '+(23+i*2)+' '+(183+i*6)+' '+(92-i*8)+'"/>';
 }).join('');
 const original=motifShapes[a.id]||'<circle cx="24" cy="24" r="18"/><path d="M5 24h38M24 5v38M10 10l28 28M38 10 10 38"/><circle cx="24" cy="24" r="'+(7+seed%7)+'"/>';
 // The actual IATA brand ID plus its existing palette are retained even on
 // shared frequent-flyer programmes. No uniform aeroplane appears on every card.
 const colors=hue.slice(0,2).map((hex,i)=>'<rect x="'+(i*11+8)+'" y="91" width="9" height="3" rx="1" fill="#'+hex+'"/>').join('');
 return '<svg class="engraving" aria-hidden="true" viewBox="0 0 180 100" preserveAspectRatio="none" fill="none">'+
  '<g stroke="currentColor" stroke-width=".52" opacity=".3">'+guide+'</g>'+colors+'</svg>'+
  '<svg class="tierMotif" aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">'+original+'</svg>';
}
// Source-backed alliance status audit. Null is explicitly no alliance tier;
// absent labels are not asserted. Alliance recognition is not a guarantee of
// carrier-specific lounge or baggage benefits.
const allianceTierData={
 "BR": {
  "alliance": "star",
  "tiers": {
   "綠卡": null,
   "銀卡": "Silver",
   "金卡": "Gold",
   "鑽石卡": "Gold"
  },
  "sources": [
   "https://www.evaair.com/en-global/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/benefit-when-flying-with-star-alliance-members-partners/"
  ]
 },
 "NH": {
  "alliance": "star",
  "tiers": {
   "一般": null,
   "Bronze": "Silver",
   "Platinum": "Gold",
   "Diamond": "Gold"
  },
  "sources": [
   "https://cad.www.ana.co.jp/en/jp/guide/plan/airinfo/staralliance/",
   "https://cad.www.ana.co.jp/en/tw/promotion/sfc/update-2026-revised/",
   "https://www.ana.co.jp/amc/premium/sfc/pdf/en_terms_sfc.pdf",
   "https://cad.www.ana.co.jp/ja/jp/promotion/sfc/update-2026-revised/"
  ],
  "note": "另設 Super Flyers Card（SFC），現行對應星空聯盟金卡至 2028/3/31；2028/4/1 起 SFC PLUS 為星盟金卡（ANA Card／ANA Pay 年度適用消費 300 萬日圓以上，或 ANA 終身哩程達 100 萬），SFC LITE 為星盟銀卡。首期評定 2026/12/16–2027/12/15；在新制生效前仍依現行制度。"
 },
 "SQ": {
  "alliance": "star",
  "tiers": {
   "KrisFlyer": null,
   "Elite Silver": "Silver",
   "Elite Gold": "Gold"
  },
  "sources": [
   "https://www.singaporeair.com/en_UK/se/ppsclub-krisflyer/krisflyer/krisflyer-privileges/",
   "https://www.singaporeair.com/en_UK/us/ppsclub-krisflyer/krisflyer/krisflyer-elite-gold/",
   "https://www.singaporeair.com/en_UK/de/ppsclub-krisflyer/ppsclub/ppsclub-privileges/"
  ],
  "note": "另設 PPS Club 與 Solitaire PPS Club（含 Solitaire PPS Club 附卡），均有星空聯盟金卡資格；依 PPS Value 評定，與 KrisFlyer Elite 哩程不同。"
 },
 "TG": {
  "alliance": "star",
  "tiers": {
   "Silk": null,
   "Silver": "Silver",
   "Gold": "Gold",
   "Platinum": "Gold"
  },
  "sources": [
   "https://www.thaiairways.com/zh-tw/content/status-and-benefits/",
   "https://www.thaiairways.com/en-th/content/status-and-benefits/",
   "https://sawasdee.thaiairways.com/wp-content/uploads/2025/12/SAWASDEE-January-February-2026-ISSUE.pdf#page=92",
   "https://portal.staralliance.com/stardesk/publications/reference_guide_2012.pdf#page=20"
  ],
  "note": "基本級現稱 Silk（原 Basic）；原訂 2026/8/5 生效的新晉級規則已延期，原門檻維持。"
 },
 "UA": {
  "alliance": "star",
  "tiers": {
   "一般": null,
   "Premier Silver": "Silver",
   "Gold": "Gold",
   "Platinum": "Gold",
   "1K": "Gold"
  },
  "sources": [
   "https://portal.staralliance.com/stardesk/publications/reference_guide_2012.pdf#page=20",
   "https://unitedperksplus.united.com/chart.aspx"
  ],
  "note": "Global Services 為另設邀請制，星盟官方參考表列星空聯盟金卡；並非一般可公開達標的會籍。"
 },
 "A3": {
  "alliance": "star",
  "tiers": {
   "Blue": null,
   "Silver": "Silver",
   "Gold": "Gold",
   "Platinum": "Gold"
  },
  "sources": [
   "https://en.aegeanair.com/milesandbonus/about-the-program/silver/",
   "https://en.aegeanair.com/milesandbonus/about-the-program/gold/",
   "https://en.aegeanair.com/milesandbonus/about-the-program/platinum/"
  ],
  "note": "2026/11/5 起新增 Platinum，仍對應星盟金卡。"
 },
 "AC": {
  "alliance": "star",
  "tiers": {
   "一般": null,
   "25K": "Silver",
   "35K": "Silver",
   "50K": "Gold",
   "75K": "Gold",
   "Super Elite": "Gold"
  },
  "sources": [
   "https://www.aircanada.com/tw/en/aco/home/aeroplan/status/benefits.html",
   "https://www.aircanada.com/us/en/aco/home/aeroplan/status.html"
  ]
 },
 "CA": {
  "alliance": "star",
  "tiers": {
   "普通卡": null,
   "銀卡": "Silver",
   "金卡": "Gold",
   "白金卡": "Gold"
  },
  "sources": [
   "https://ffp.airchina.com.cn/cms/handbook?language=cn&type=ORDINARY_MEMBER#page=9"
  ],
  "note": "終身白金卡與年度卓越終身白金卡同為星空聯盟金卡，屬另外的終身會籍。"
 },
 "ZH": {
  "alliance": "star",
  "tiers": {
   "普通卡": null,
   "銀卡": "Silver",
   "金卡": "Gold",
   "白金卡": "Gold"
  },
  "sources": [
   "https://ffp.airchina.com.cn/cms/handbook?language=cn&type=ORDINARY_MEMBER#page=9"
  ],
  "note": "終身白金卡與年度卓越終身白金卡同為星空聯盟金卡，屬另外的終身會籍。"
 },
 "AI": {
  "alliance": "star",
  "tiers": {
   "Red": null,
   "Silver": "Silver",
   "Gold": "Gold",
   "Platinum": "Gold"
  },
  "sources": [
   "https://www.airindia.com/content/air-india/in/en/destinations/alliances-and-partnerships.html"
  ]
 },
 "NZ": {
  "alliance": "star",
  "tiers": {
   "Bronze": null,
   "Silver": "Silver",
   "Gold": "Gold",
   "Platinum": "Gold",
   "Black": "Gold"
  },
  "sources": [
   "https://www.airnewzealand.com/koru/tiers/koru-silver",
   "https://www.airnewzealand.com/koru/tiers/koru-gold",
   "https://www.airnewzealand.com/koru/tiers/koru-platinum",
   "https://www.airnewzealand.com/koru/tiers/koru-black"
  ]
 },
 "OS": {
  "alliance": "star",
  "tiers": {
   "一般": null,
   "Frequent Traveller": "Silver",
   "Senator": "Gold",
   "HON Circle": "Gold"
  },
  "sources": [
   "https://www.miles-and-more.com/row/en/program/status-benefits/frequent-traveller-status.html",
   "https://www.miles-and-more.com/be/en/program/status-benefits/status-level-senator.html",
   "https://www.miles-and-more.com/row/en/program/status-benefits/status-level-hon-circle.html"
  ]
 },
 "AV": {
  "alliance": "star",
  "tiers": {
   "一般": null,
   "Red Plus": "Silver",
   "Silver": "Silver",
   "Gold": "Gold",
   "Diamond": "Gold",
   "Magno": "Gold"
  },
  "sources": [
   "https://ayuda.avianca.com/hc/en-us/articles/19639392960923-What-is-Star-Alliance",
   "https://www.avianca.com/es/sobre-nosotros/noticias-corporativas/2026/junio-3",
   "https://www.lifemiles.com/landing/partners/airline/AV-elite?cuid=2fbaafdf235d64d5ca88b6c4f86bd057"
  ],
  "note": "Red Plus 與 Silver 均為星盟銀卡。2026/6/10 起新增 Magno，享星空聯盟金卡禮遇，入場仍須符合航空及聯盟條件。"
 },
 "SN": {
  "alliance": "star",
  "tiers": {
   "一般": null,
   "Frequent Traveller": "Silver",
   "Senator": "Gold",
   "HON Circle": "Gold"
  },
  "sources": [
   "https://www.miles-and-more.com/row/en/program/status-benefits/frequent-traveller-status.html",
   "https://www.miles-and-more.com/be/en/program/status-benefits/status-level-senator.html",
   "https://www.miles-and-more.com/row/en/program/status-benefits/status-level-hon-circle.html"
  ]
 },
 "CM": {
  "alliance": "star",
  "tiers": {
   "一般": null,
   "PreferMember Silver": "Silver",
   "Gold": "Gold",
   "Platinum": "Gold",
   "Presidential": "Gold"
  },
  "sources": [
   "https://www.copaair.com/fr-us/connectmiles/preferprogram/mise-a-jour-du-programme"
  ]
 },
 "OU": {
  "alliance": "star",
  "tiers": {
   "一般": null,
   "Frequent Traveller": "Silver",
   "Senator": "Gold",
   "HON Circle": "Gold"
  },
  "sources": [
   "https://www.miles-and-more.com/row/en/program/status-benefits/frequent-traveller-status.html",
   "https://www.miles-and-more.com/be/en/program/status-benefits/status-level-senator.html",
   "https://www.miles-and-more.com/row/en/program/status-benefits/status-level-hon-circle.html"
  ]
 },
 "MS": {
  "alliance": "star",
  "tiers": {
   "Blue": null,
   "Silver": "Silver",
   "Gold": "Gold",
   "Platinum": "Gold",
   "Elite": "Gold"
  },
  "sources": [
   "https://portal.staralliance.com/stardesk/publications/reference_guide_2012.pdf#page=19",
   "https://www.egyptair.com/en/contact-us/faqs/Pages/faq-details.aspx?QuestionId=544",
   "https://www.egyptair.com/en/about-egyptair/Pages/egyptair-group.aspx",
   "https://www.egyptair.com/en/about-egyptair/Documents/EGYPTAIR%20Annual%20Report%202019-2020.pdf#page=56",
   "https://x.com/EGYPTAIR/status/1786320490589520295"
  ],
  "note": "Elite 位於 Gold 與 Platinum 之間，同為星空聯盟金卡。"
 },
 "ET": {
  "alliance": "star",
  "tiers": {
   "一般": null,
   "Blue": null,
   "Silver": "Silver",
   "Gold": "Gold",
   "Platinum": "Gold"
  },
  "sources": [
   "https://shebamiles.ethiopianairlines.com/status-and-benefits/sheba-miles-silver",
   "https://shebamiles.ethiopianairlines.com/status-and-benefits/shebamiles-gold",
   "https://shebamiles.ethiopianairlines.com/status-and-benefits/shebamiles-platinum",
   "https://shebamiles.ethiopianairlines.com/status-and-benefits"
  ]
 },
 "AZ": {
  "alliance": "star",
  "tiers": {
   "一般": null,
   "Frequent Traveller": "Silver",
   "Senator": "Gold",
   "HON Circle": "Gold"
  },
  "sources": [
   "https://www.miles-and-more.com/row/en/program/status-benefits/frequent-traveller-status.html",
   "https://www.miles-and-more.com/be/en/program/status-benefits/status-level-senator.html",
   "https://www.miles-and-more.com/row/en/program/status-benefits/status-level-hon-circle.html",
   "https://www.miles-and-more.com/it/en/program/flight-benefits/itaairways.html",
   "https://www.miles-and-more.com/be/en/program/news/global_ita_award_flight_programme_press_2603.html"
  ],
  "note": "Volare 計畫已於 2026/3/30 結束；ITA 現加入 Miles & More 與星盟。"
 },
 "LO": {
  "alliance": "star",
  "tiers": {
   "一般": null,
   "Frequent Traveller": "Silver",
   "Senator": "Gold",
   "HON Circle": "Gold"
  },
  "sources": [
   "https://www.miles-and-more.com/row/en/program/status-benefits/frequent-traveller-status.html",
   "https://www.miles-and-more.com/be/en/program/status-benefits/status-level-senator.html",
   "https://www.miles-and-more.com/row/en/program/status-benefits/status-level-hon-circle.html"
  ]
 },
 "LH": {
  "alliance": "star",
  "tiers": {
   "一般": null,
   "Frequent Traveller": "Silver",
   "Senator": "Gold",
   "HON Circle": "Gold"
  },
  "sources": [
   "https://www.miles-and-more.com/row/en/program/status-benefits/frequent-traveller-status.html",
   "https://www.miles-and-more.com/be/en/program/status-benefits/status-level-senator.html",
   "https://www.miles-and-more.com/row/en/program/status-benefits/status-level-hon-circle.html"
  ]
 },
 "SA": {
  "alliance": "star",
  "tiers": {
   "Blue": null,
   "Silver": "Silver",
   "Gold": "Gold",
   "Platinum": "Gold",
   "Lifetime Platinum": "Gold"
  },
  "sources": [
   "https://voyager.flysaa.com/star-alliance-award",
   "https://voyager.flysaa.com/web/voyager/tier-status-and-benefits"
  ]
 },
 "LX": {
  "alliance": "star",
  "tiers": {
   "一般": null,
   "Frequent Traveller": "Silver",
   "Senator": "Gold",
   "HON Circle": "Gold"
  },
  "sources": [
   "https://www.miles-and-more.com/row/en/program/status-benefits/frequent-traveller-status.html",
   "https://www.miles-and-more.com/be/en/program/status-benefits/status-level-senator.html",
   "https://www.miles-and-more.com/row/en/program/status-benefits/status-level-hon-circle.html"
  ]
 },
 "TP": {
  "alliance": "star",
  "tiers": {
   "一般": null,
   "Silver": "Silver",
   "Gold": "Gold",
   "Navigator": "Gold"
  },
  "sources": [
   "https://www.flytap.com/en-il/miles-and-go/statuses",
   "https://portal.staralliance.com/stardesk/publications/reference_guide_2012.pdf#page=20"
  ],
  "note": "Navigator 含 Gold 全部權益。"
 },
 "TK": {
  "alliance": "star",
  "tiers": {
   "Classic": null,
   "Classic Plus": "Silver",
   "Elite": "Gold",
   "Elite Plus": "Gold"
  },
  "sources": [
   "https://www.turkishairlines.com/zh-tw/miles-and-smiles/miles-features/benefits-and-privileges/"
  ]
 },
 "CI": {
  "alliance": "sky",
  "tiers": {
   "華夏卡": null,
   "金卡": "Elite",
   "翡翠卡": "Elite Plus",
   "晶鑽卡": "Elite Plus"
  },
  "sources": [
   "https://www.china-airlines.com/uk/en/member/planning/partners.html",
   "https://www.china-airlines.com/jp/en/member/planning/introduction/member-tiers"
  ],
  "note": "華航翡翠卡（Emerald）是華航自身卡名，不是寰宇一家會籍。"
 },
 "AF": {
  "alliance": "sky",
  "tiers": {
   "Explorer": null,
   "Silver": "Elite",
   "Gold": "Elite Plus",
   "Platinum": "Elite Plus",
   "Ultimate": "Elite Plus"
  },
  "sources": [
   "https://www.flyingblue.com/en/programme/more-info/tier-benefits",
   "https://www.flyingblue.com/en/news/elite-lounge-access",
   "https://www.flyingblue.com/en/programme/more-info/status"
  ],
  "note": "Ultimate 的額外禮遇主要為法航／荷航專屬；聯盟等級仍是 Elite Plus。"
 },
 "KL": {
  "alliance": "sky",
  "tiers": {
   "Explorer": null,
   "Silver": "Elite",
   "Gold": "Elite Plus",
   "Platinum": "Elite Plus",
   "Ultimate": "Elite Plus"
  },
  "sources": [
   "https://www.flyingblue.com/en/programme/more-info/tier-benefits",
   "https://www.flyingblue.com/en/news/elite-lounge-access",
   "https://www.flyingblue.com/en/programme/more-info/status"
  ],
  "note": "Ultimate 的額外禮遇主要為法航／荷航專屬；聯盟等級仍是 Elite Plus。"
 },
 "RO": {
  "alliance": "sky",
  "tiers": {
   "Explorer": null,
   "Silver": "Elite",
   "Gold": "Elite Plus",
   "Platinum": "Elite Plus",
   "Ultimate": "Elite Plus"
  },
  "sources": [
   "https://www.flyingblue.com/en/programme/more-info/tier-benefits",
   "https://www.flyingblue.com/en/news/elite-lounge-access",
   "https://www.flyingblue.com/en/programme/more-info/status",
   "https://www.tarom.ro/en/skyteam",
   "https://www.tarom.ro/en/about-sky-priority/"
  ],
  "note": "TAROM 共用 Flying Blue 會籍階梯，Ultimate 的額外禮遇並非所有天合成員皆有。"
 },
 "DL": {
  "alliance": "sky",
  "tiers": {
   "一般": null,
   "Silver": "Elite",
   "Gold": "Elite Plus",
   "Platinum": "Elite Plus",
   "Diamond Medallion": "Elite Plus"
  },
  "sources": [
   "https://www.delta.com/us/en/skymiles/medallion-program/international-partner-skyteam-benefits",
   "https://www.delta.com/us/en/skymiles/medallion-program/medallion-benefits",
   "https://www.delta.com/us/en/skymiles/medallion-program/diamond-medallion-status"
  ],
  "note": "Delta 360° 為獨立邀請制，聯盟等級依實際 Medallion 會籍。"
 },
 "VN": {
  "alliance": "sky",
  "tiers": {
   "入會": null,
   "Silver": null,
   "Titanium": "Elite",
   "Gold": "Elite",
   "Platinum": "Elite Plus",
   "Million Miler": "Elite Plus"
  },
  "sources": [
   "https://www.vietnamairlines.com/jp/ja/lotusmiles/member-benefits/terms-and-conditions",
   "https://www.vietnamairlines.com/be/en/lotusmiles/member-benefits/tier-benefits-eligibility",
   "https://www.vietnamairlines.com/hk/en/lotusmiles/member-benefits/tier-benefits-eligibility/Million-miler"
  ],
  "note": "Million Miler 為終身飛行會籍，與一般年度升等分開。"
 },
 "AR": {
  "alliance": "sky",
  "tiers": {
   "一般": null,
   "Oro": "Elite",
   "Platino": "Elite Plus",
   "Diamante": "Elite Plus"
  },
  "sources": [
   "https://www.aerolineas.com.ar/skypriority",
   "https://www.aerolineas.com.ar/Images/Conocenos/Informes/Documentos/informe_gestion2012_final.compressed_20140630114307.pdf#page=61"
  ]
 },
 "AM": {
  "alliance": "sky",
  "tiers": {
   "Clásico": null,
   "Plata": "Elite",
   "Oro": "Elite",
   "Platino": "Elite Plus",
   "Titanio": "Elite Plus"
  },
  "sources": [
   "https://www.aeromexico.com/es-mx/aeromexico-rewards/conoce"
  ],
  "note": "Plata 與 Oro 都是 Elite；Platino、Titanio 才是 Elite Plus。"
 },
 "UX": {
  "alliance": "sky",
  "tiers": {
   "SUMA": null,
   "Silver": "Elite",
   "Gold": "Elite Plus",
   "Platinum": "Elite Plus"
  },
  "sources": [
   "https://www.aireuropa.com/es/en/aea/suma/our-program/cards-and-benefits/suma-silver.html",
   "https://www.aireuropa.com/es/en/aea/suma/nuestro-programa/tarjetas-y-beneficios/suma-platinum.html"
  ]
 },
 "MU": {
  "alliance": "sky",
  "tiers": {
   "一般與星級會員": null,
   "銀卡": "Elite",
   "金卡": "Elite Plus",
   "白金卡": "Elite Plus"
  },
  "sources": [
   "https://easternmiles.ceair.com/member/huiyuanshouce/app/zlxz/vipRight2.html",
   "https://ecresource.ceair.com/oss-addservices/addserviceadmin/2025/2/11/24f9b68a7b194377ae401bd6c36a3313.pdf#page=2",
   "https://ecactivity.ceair.com/UI/ADDSRE1166/app/details.html?id=805"
  ],
  "note": "另有尊享銀（Elite）、尊享金、成就白金及自 2026/6/1 起的終身白金（皆 Elite Plus），為特殊取得途徑，不混同一般年度等級。"
 },
 "GA": {
  "alliance": "sky",
  "tiers": {
   "Blue": null,
   "Silver": null,
   "Gold": "Elite",
   "Platinum": "Elite Plus"
  },
  "sources": [
   "https://www.garuda-indonesia.com/static/en/garudamiles/tentang-garudamiles/garudamiles-regular.html?lang=en&loc=au&v=c82f5281-14a5-4c9c-a5ab-1c0666b2bd24",
   "https://www.garuda-indonesia.com/static/en/garudamiles/tentang-garudamiles/goldprivilege.html",
   "https://www.garuda-indonesia.com/static/en/garudamiles/tentang-garudamiles/benefit-comparison.html?lang=en&loc=garuda&v=590d3082-5a6f-4375-af6a-2d25d0eceb83"
  ],
  "note": "Silver 的自家優先禮遇不等同天合 Elite；另售 Gold Privilege 方案為 Elite。"
 },
 "KQ": {
  "alliance": "sky",
  "tiers": {
   "Ruby": null,
   "Silver": "Elite",
   "Gold": "Elite Plus",
   "Platinum": "Elite Plus"
  },
  "sources": [
   "https://asante.kenya-airways.com/",
   "https://corporate.kenya-airways.com/globalassets/corporate/news--press-releases/2023/december/kenya-airways-and-serena-hotels-unveil-partnership-to-enrich-members-travel-experiences.pdf#page=1"
  ],
  "note": "基本 Ruby 是肯亞航空自身卡名，不是寰宇一家 Ruby。"
 },
 "KE": {
  "alliance": "sky",
  "tiers": {
   "一般": null,
   "Morning Calm": "Elite",
   "Morning Calm Select": "Elite Plus",
   "Morning Calm Premium": "Elite Plus",
   "Million Miler": "Elite Plus"
  },
  "sources": [
   "https://www.koreanair.com/contents/skypass/benefits/skyteam-benefits?hl=zh-cn",
   "https://www.koreanair.com/contents/footer/customer-support/notice/2026/2609-morning-calm-select-club",
   "https://www.koreanair.com/contents/skypass/benefits/tier/morning-calm-select?hl=en",
   "https://www.koreanair.com/contents/skypass/benefits/tier/morning-calm-premium?hl=en",
   "https://www.koreanair.com/contents/skypass/benefits/tier/million-miler?hl=en",
   "https://www.koreanair.com/contents/skypass/benefits/tier/morning-calm?hl=en",
   "https://oneskypass.koreanair.com/contents/merger?hl=en"
  ],
  "note": "Morning Calm Select 為 2026/10/28 起新增卡級；原韓亞會員依整合後 SKYPASS 實際取得的新會籍對標。"
 },
 "ME": {
  "alliance": "sky",
  "tiers": {
   "Blue": null,
   "Silver": "Elite",
   "Gold": "Elite Plus",
   "Platinum": "Elite Plus"
  },
  "sources": [
   "https://www.mea.com.lb/english/cedar-miles-pages/about-cedar-miles",
   "https://cedarmiles.mea.com.lb/english/cedar-miles/benefits/top-tier-privileges"
  ]
 },
 "SK": {
  "alliance": "sky",
  "tiers": {
   "Member": null,
   "Silver": "Elite",
   "Gold": "Elite Plus",
   "Diamond": "Elite Plus"
  },
  "sources": [
   "https://www.flysas.com/it-en/travel-info/at-the-airport/skypriority",
   "https://www.sasgroup.net/newsroom/press-releases/2024/sas-to-join-sky-team-alliance/"
  ],
  "note": "Pandion 為邀請制，未另列獨立聯盟卡籍。"
 },
 "SV": {
  "alliance": "sky",
  "tiers": {
   "一般": null,
   "Silver": "Elite",
   "Gold": "Elite Plus"
  },
  "sources": [
   "https://www.saudia.com/loyalty/about-alfursan-program/membership-tiers-benefits/membership-tiers"
  ]
 },
 "VS": {
  "alliance": "sky",
  "tiers": {
   "Red": null,
   "Silver": "Elite",
   "Gold": "Elite Plus"
  },
  "sources": [
   "https://www.virginatlantic.com/en-US/flying-club/membership-tiers",
   "https://flywith.virginatlantic.com/us/en/partner-hub/news/Joining_SkyTeam.html"
  ]
 },
 "MF": {
  "alliance": "sky",
  "tiers": {
   "白鷺會員": null,
   "銀卡": "Elite",
   "金卡": "Elite",
   "白金卡": "Elite Plus",
   "黑鑽卡": "Elite Plus"
  },
  "sources": [
   "https://www.xiamenair.com/cmsresource/upload/files/2026/5/a1c50195caaf4c6e.pdf#page=23"
  ],
  "note": "銀卡及金卡均為 Elite；白金卡與黑鑽卡才是 Elite Plus。"
 },
 "CX": {
  "alliance": "one",
  "tiers": {
   "綠卡": null,
   "銀卡": "Ruby",
   "金卡": "Sapphire",
   "鑽石卡": "Emerald"
  },
  "sources": [
   "https://www.oneworld.com/members/cathay-pacific",
   "https://www.cathaypacific.com/cx/zh_TW/faqs/cathay-membership-programme/programme-updates-in-2027/diamond-exec/what-will-diamond-exec-be-equivalent-to-in-oneworld-status.html",
   "https://www.cathaypacific.com/cx/en_TW/membership/programme-update/smoother-simpler-better-programme-2027.html"
  ],
  "note": "2027/1/1 起新增鑽石行政卡（Diamond Exec），同為 Emerald；邀請制鑽石尊尚卡無獨立聯盟對標公告，不另推定。"
 },
 "JL": {
  "alliance": "one",
  "tiers": {
   "JMB": null,
   "Crystal": "Ruby",
   "Sapphire": "Sapphire",
   "JGC Premier": "Emerald",
   "Diamond": "Emerald"
  },
  "sources": [
   "https://www.oneworld.com/members/japan-airlines",
   "https://www.jal.co.jp/jp/en/oneworld/jmb_benefit.html",
   "https://www.jal.co.jp/jp/en/jalmile/flyon/status_conditions.html"
  ],
  "note": "Crystal 的 Ruby 限非 JGC；JGC Crystal 及 JAL Global Club 一般會籍為 Sapphire。Diamond Metal 為 Diamond 附加禮遇，並非另一聯盟級別。"
 },
 "BA": {
  "alliance": "one",
  "tiers": {
   "Blue": null,
   "Bronze": "Ruby",
   "Silver": "Sapphire",
   "Gold": "Emerald"
  },
  "sources": [
   "https://www.oneworld.com/members/british-airways",
   "https://www.britishairways.com/content/en/bh/information/checking-in-and-boarding/boarding"
  ]
 },
 "QR": {
  "alliance": "one",
  "tiers": {
   "Burgundy": null,
   "Silver": "Ruby",
   "Gold": "Sapphire",
   "Platinum": "Emerald"
  },
  "sources": [
   "https://www.oneworld.com/members/qatar-airways",
   "https://www.qatarairways.com/en/Privilege-Club/terms-and-conditions.html"
  ]
 },
 "QF": {
  "alliance": "one",
  "tiers": {
   "Bronze": null,
   "Silver": "Ruby",
   "Gold": "Sapphire",
   "Platinum": "Emerald",
   "Platinum One": "Emerald"
  },
  "sources": [
   "https://www.oneworld.com/members/qantas",
   "https://www.qantas.com/en-tw/where-we-fly/partner-airlines/oneworld",
   "https://www.qantas.com/en-us/frequent-flyer/status-tiers"
  ]
 },
 "AS": {
  "alliance": "one",
  "tiers": {
   "一般": null,
   "Silver": "Ruby",
   "Gold": "Sapphire",
   "Platinum": "Emerald",
   "Titanium": "Emerald"
  },
  "sources": [
   "https://www.oneworld.com/members/alaska-airlines",
   "https://news.alaskaair.com/loyalty/atmos-rewards-2026-expanded-status-earning-bew-partnerships-and-exclusive-perks-announced/",
   "https://www.alaskaair.com/atmosrewards/content/partners/oneworld"
  ]
 },
 "AA": {
  "alliance": "one",
  "tiers": {
   "一般": null,
   "Gold": "Ruby",
   "Platinum": "Sapphire",
   "Platinum Pro": "Emerald",
   "Executive Platinum": "Emerald"
  },
  "sources": [
   "https://www.oneworld.com/members/american-airlines",
   "https://www.aa.com/pubcontent/en_EU/aadvantage-program/discover/member-statuses.html"
  ]
 },
 "FJ": {
  "alliance": "one",
  "tiers": {
   "一般": null,
   "Gold": "Ruby",
   "Platinum": "Sapphire",
   "Platinum Pro": "Emerald",
   "Executive Platinum": "Emerald"
  },
  "sources": [
   "https://www.oneworld.com/members/fiji-airways",
   "https://www.aa.com/pubcontent/en_EU/aadvantage-program/discover/member-statuses.html"
  ],
  "note": "共用 AAdvantage 會員階梯，另有 Tabua Club 付費方案，不因此取得聯盟卡籍。"
 },
 "AY": {
  "alliance": "one",
  "tiers": {
   "Basic": null,
   "Silver": "Ruby",
   "Gold": "Sapphire",
   "Platinum": "Emerald",
   "Platinum Lumo": "Emerald"
  },
  "sources": [
   "https://www.oneworld.com/members/finnair",
   "https://www.finnair.com/en/finnair-plus/finnair-plus-membership-tiers-and-benefits"
  ]
 },
 "HA": {
  "alliance": "one",
  "tiers": {
   "一般": null,
   "Silver": "Ruby",
   "Gold": "Sapphire",
   "Platinum": "Emerald",
   "Titanium": "Emerald"
  },
  "sources": [
   "https://www.oneworld.com/members/alaska-airlines",
   "https://www.oneworld.com/news/oneworld-welcomes-hawaiian-airlines",
   "https://www.oneworld.com/news/its-a-wrap-oneworld-recaps-a-year-of-growth-innovation-and-industry-recognition",
   "https://news.alaskaair.com/loyalty/atmos-rewards-2026-expanded-status-earning-bew-partnerships-and-exclusive-perks-announced/"
  ],
  "note": "2026/4/23 加入，現與阿拉斯加航空共用 AS 班號及 Atmos 會籍；聯盟官方最新以 Alaska/Hawaiian 合計一個成員單位。"
 },
 "IB": {
  "alliance": "one",
  "tiers": {
   "Clásica": null,
   "Plata": "Ruby",
   "Oro": "Sapphire",
   "Platino": "Emerald",
   "Platino Prime": "Emerald"
  },
  "sources": [
   "https://www.oneworld.com/members/iberia",
   "https://www.iberia.com/us/en/iberia-club/platino-prime/",
   "https://grupo.iberia.com/news/12022025/iberia-plus-becomes-club-iberia-plus"
  ],
  "note": "Infinita、Infinita Prime 及 Iberia Singular 另為 Emerald；不混同年度升等。"
 },
 "MH": {
  "alliance": "one",
  "tiers": {
   "Blue": null,
   "Silver": "Ruby",
   "Gold": "Sapphire",
   "Platinum": "Emerald"
  },
  "sources": [
   "https://www.oneworld.com/members/malaysia-airlines",
   "https://enrich.malaysiaairlines.com/en/enrich-membership.html"
  ]
 },
 "WY": {
  "alliance": "one",
  "tiers": {
   "Blue": null,
   "Silver": "Ruby",
   "Gold": "Sapphire"
  },
  "sources": [
   "https://www.oneworld.com/members/oman-air",
   "https://sindbad.omanair.com/omanair-oneworld"
  ],
  "note": "Sindbad 現無對應 Emerald 的會籍級別。"
 },
 "AT": {
  "alliance": "one",
  "tiers": {
   "Blue": null,
   "Silver": "Ruby",
   "Gold": "Sapphire",
   "Platinum": "Emerald"
  },
  "sources": [
   "https://www.oneworld.com/members/royal-air-maroc",
   "https://www.royalairmaroc.com/se-en/safar-flyer/card-status",
   "https://www.royalairmaroc.com/cn-en/safar-flyer/terms-and-conditions"
  ],
  "note": "Safar Flyer 另有 Ambassador 對應 Sapphire；公開升等階梯未列取得條件，不推定門檻。"
 },
 "RJ": {
  "alliance": "one",
  "tiers": {
   "Bronze Sunbird": null,
   "Silver Jay": "Ruby",
   "Gold Sparrow": "Sapphire",
   "Platinum Hawk": "Emerald"
  },
  "sources": [
   "https://www.oneworld.com/members/royal-jordanian",
   "https://rjprod-cd.rj.com/en/royal-club/welcome-to-royal-club/benefits-at-glance",
   "https://www.oneworld.com/travel-benefits"
  ],
  "note": "2027/1/4 起，僅英國航空對 Gold Sparrow 的互認降為 Ruby；其餘寰宇一家仍為 Sapphire。"
 },
 "UL": {
  "alliance": "one",
  "tiers": {
   "Blue": null,
   "Classic": "Ruby",
   "Gold": "Sapphire",
   "Platinum": "Emerald"
  },
  "sources": [
   "https://www.oneworld.com/members/srilankan-airlines",
   "https://ffpmobile.srilankan.com/si_lk/corporate/news-details/579",
   "https://www.srilankan.com/download/tender/TN-Invitationforsubmiss-20201219222807780.pdf#page=47"
  ],
  "note": "Silver 為聯名信用卡專屬級別，並無 Ruby／Sapphire／Emerald 聯盟卡籍。"
 }
};
const allianceStatusLabels={
 star:{Silver:'星空聯盟銀卡',Gold:'星空聯盟金卡'},
 sky:{Elite:'天合聯盟 · Elite','Elite Plus':'天合聯盟 · Elite Plus'},
 one:{Ruby:'寰宇一家 · Ruby',Sapphire:'寰宇一家 · Sapphire',Emerald:'寰宇一家 · Emerald'}
};
function tierAllianceRecord(a){
 const r=allianceTierData[a.id];
 return a.alliance&&r?.alliance===a.alliance?r:null;
}
function tierAlliance(a,name){
 const r=tierAllianceRecord(a);
 if(!r||!Object.hasOwn(r.tiers,name))return '';
 const grade=r.tiers[name];
 return grade===null?'無聯盟會籍':(allianceStatusLabels[a.alliance]?.[grade]||'');
}
// Common alliance entitlements are separate from the carrier's own benefits.
// Only an explicit, verified status mapping grants a common-status row.
const allianceBenefitPolicies={
 star:{
  sources:[
   ['星空聯盟銀卡／金卡禮遇 · Miles & More','https://www.miles-and-more.com/ch/en/program/status-benefits/star-alliance-silver-gold.html'],
   ['星盟金卡攜伴規定 · 加拿大航空','https://www.aircanada.com/us/en/ado/home/aeroplan/news/star-alliance-lounges.html'],
   ['星盟會籍權益 · 新加坡航空','https://www.singaporeair.com/en_UK/id/plan-travel/partner-airlines/star-alliance/']
  ],
  scope:'適用合格星空聯盟航班；機場、票種及承運航空例外仍須核對。優先候補及現場候位不適用星盟酬賓機票；部分美國境內貴賓室對本國會員有限制。',
  tiers:{
   Silver:['無此聯盟會籍的貴賓室權益','無聯盟共通優先報到／登機','無聯盟共通額外額度','無聯盟共通優先行李','優先訂位候補、機場現場候位（依法規及航司規定）','無聯盟共通快速通關'],
   Gold:['指定星盟金卡貴賓室，1 位同班機同行者','優先報到、優先登機','計重 +20 kg；計件 +1 件（限合格票種）','優先行李處理','優先訂位候補、機場現場候位（依法規及航司規定）','指定機場 Gold Track 快速通關']
  }
 },
 sky:{
  sources:[
   ['天合聯盟共同禮遇 · 華航','https://www.china-airlines.com/us/en/member/planning/partners'],
   ['天合聯盟共同禮遇 · 大韓航空','https://www.koreanair.com/contents/skypass/benefits/skyteam-benefits?hl=en'],
   ['天合聯盟行李與候補條款 · 廈航會員手冊','https://rescms.xiamenair.cn/cmsresource/upload/files/2026/11/Egret_Miles_Membership_Guide_-November_27%2C_2026.pdf#page=32'],
   ['2025/4/1 貴賓室新制 · 越航','https://enews.vietnamairlines.com/2025/03/changes-to-skyteam-lounge-access-policy/']
  ],
  scope:'合格天合聯盟成員銷售且執飛的航班；部分國內線、特殊票種、選位及機場服務有限制。貴賓室從 2025/4/1 起攜伴限同班機，國內線只限指定館；部分出發館限起飛前 3 小時，當日或 24 小時內合格轉機另依規定；特定達美／法荷航會籍或票種另有限制。',
  tiers:{
   Elite:['無此聯盟會籍的貴賓室權益','優先報到、優先登機','計重 +10 kg；計件 +1 件（航司及航線例外）','無聯盟共通優先行李','優先訂位候補、機場候位、指定座位（依航司及航線）','無聯盟共通快速通關'],
   'Elite Plus':['合格國際線／銜接航班，或指定國內線館；1 位同班機同行者','優先報到、優先登機（SkyPriority）','計重 +20 kg；計件 +1 件（航司及航線例外）','優先行李處理','優先候補、機場候位、指定座位；合格全價經濟艙提前至少 24 小時保證訂位（限指定航線等條件）','提供 SkyPriority 的機場／服務點，依各站規定']
  }
 },
 one:{
  sources:[
   ['寰宇一家 Ruby／Sapphire／Emerald 禮遇','https://www.oneworld.com/travel-benefits'],
   ['寰宇一家貴賓室入場條款','https://www.oneworld.com/airport-lounges'],
   ['會員號碼與貴賓室入場提醒 · 美國航空','https://www.aa.com/pubcontent/en_US/aadvantage-program/aadvantage-program-updates.html']
  ],
  scope:'適用寰宇一家成員銷售且執飛的合格航班。'+worldStatusBookingNote+'英航 Hand Baggage Only／Basic 票不適用聯盟額外行李；英航執飛航班目前不提供聯盟優先行李。美航、Atmos 會員部分北美行程及特定館另有限制。',
  tiers:{
   Ruby:['無此聯盟會籍的貴賓室權益','商務艙優先報到；無共通優先登機','無聯盟共通額外額度','無聯盟共通優先行李','優先訂位候補、機場候位、指定座位（依航司）','無聯盟共通快速通關'],
   Sapphire:['指定商務艙／會員貴賓室，1 位合格聯盟航班同行者；澳航國內商務館除外','商務艙優先報到、優先登機','計重：經濟艙 +15 kg；含國際段計件：+1 件（每件最多 23 kg、總計最多 2 件）；純國內計件無原票額度時保證 1 件 23 kg','優先行李處理（英航除外）','優先訂位候補、機場候位、指定座位（依航司）','無聯盟共通快速通關'],
   Emerald:['指定頭等艙／商務艙／會員貴賓室，1 位合格聯盟航班同行者','頭等艙優先報到、優先登機','計重 +20 kg；計件 +1 件','優先行李處理（英航除外）','優先訂位候補、機場候位、指定座位（依航司）','指定機場快速安檢／優先通道']
  }
 }
};
const allianceBenefitFields=['貴賓室與攜伴','報到與登機','額外託運行李','優先行李處理','候補、選位及訂位','快速通關'];
function allianceBenefitsContent(a,name){
 const record=tierAllianceRecord(a),policy=allianceBenefitPolicies[a.alliance];
 if(!record||!policy)return '';
 const known=Object.hasOwn(record.tiers,name);
 const grade=known?record.tiers[name]:undefined;
 const label=tierAlliance(a,name)||'未確認聯盟對標';
 const head='<div class="allianceBenefitsHead"><strong>'+esc(name)+'</strong><span>'+esc(label)+'</span></div>';
 if(grade===null||!known)return head+'<p class="allianceBenefitEmpty">'+(known?'此卡級沒有聯盟共通會籍禮遇；自家航空、艙等或其他入場資格另依規則。':'尚未確認此卡級的聯盟對標，不能據此認定有或沒有聯盟禮遇。')+'</p>';
 const rows=policy.tiers[grade];
 if(!rows)return head;
 return head+'<dl class="allianceBenefitGrid">'+rows.map((value,index)=>'<div><dt>'+esc(allianceBenefitFields[index])+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl>'+
  '<p class="allianceBenefitScope">'+esc(policy.scope)+'</p>'+travelLinks(policy.sources);
}
function allianceBenefits(a,scheme){
 if(!tierAllianceRecord(a)||!scheme.cards.length)return '';
 const selected=scheme.cards[requestedGrade(scheme)]||scheme.cards[1]||scheme.cards[0];
 return '<section class="allianceBenefits" aria-labelledby="allianceBenefitsTitle"><h4 id="allianceBenefitsTitle">聯盟會籍禮遇</h4><p class="allianceBenefitIntro">依所選卡級顯示聯盟共通禮遇，非航空公司自家專屬權益。</p><div id="allianceBenefitsContent" aria-live="polite" aria-atomic="true">'+allianceBenefitsContent(a,selected.name)+'</div></section>';
}
function membershipViews(){
 const tab=(key,label)=>'<button type="button" data-memberview="'+key+'" aria-pressed="'+(memberView===key)+'">'+label+'</button>';
 return topicControls('<div class="bagSwitch memberSwitch" role="group" aria-label="會員制度顯示方式">'+
  tab('program','會員計畫')+tab('upgrade','升等門檻')+tab('cross','夥伴累積')+'</div>',
  memberView==='upgrade'?'依目標卡級查看升等條件。「—」表示該項不適用。':'');
}
function upgradeEntry(a){
 const p=a.program;
 return '<section class="loungeEntry upgradeEntry" data-code="'+a.id+'">'+
  '<button type="button" aria-haspopup="dialog" class="loungeHeading" aria-label="查看'+esc(a.zh)+(p.upgrades?'升等門檻':'會籍取得方式')+'">'+tail(a)+
  '<span class="loungeTitle"><b>'+esc(a.zh)+' <span class="bagCode">'+esc(a.code)+'</span></b><span>'+esc(p.name+(p.pps?' · PPS Club':''))+'</span></span>'+
  '<span class="open">'+icon('add')+'</span></button>'+
  (p.upgrades?upgradeTable(a,tierScheme(a),false):'<div class="upgradeLine"><b>取得方式</b><span>'+esc(p.accountRule)+'</span></div>')+'</section>';
}
function upgradeTable(a,scheme,highlight,grid=a.program.upgrades,includeSupplement=true){
 const target=highlight?1:requestedGrade(scheme);
 const unit=text=>esc(text).replace(/([0-9][0-9,]*) (哩|分|段|班|點|次|個月|天|年|公里|元|XP|UXP)/g,'$1&nbsp;$2');
 const cell=(value,separator)=>{
  const [main,...sub]=value.split(separator);
  const format=part=>unit(part).replace(/(至少|且須|擇一|自營|合格)/g,'<span class="keepUnit">$1</span>');
  return format(main)+sub.map(part=>'<small>'+format(part)+'</small>').join('');
 };
 function matrix(g){
  const title=g.label||(g.columns.some(c=>c.includes('續卡'))?'升等與續卡':'升等門檻');
  const head='<div class="upgradeHeader"><b>'+esc(title)+'</b>'+
    (g.period?'<span>'+unit(g.period)+'</span>':'')+(g.logic?'<strong>'+esc(g.logic)+'</strong>':'')+'</div>';
  const columns=['目標卡級',...g.columns].map(c=>'<th scope="col">'+cell(c,'｜')+'</th>').join('');
  const body=g.rows.map(([label,...values])=>{
   const index=scheme.cards.findIndex(card=>card.name===label);
   const attr=(highlight&&index>=0?' data-upgrade-grade="'+index+'"':'')+
    (index>=0&&index===target?' aria-current="true"':'');
   const mark=index>=0?'<i class="toneKey '+scheme.cards[index].tone+'" aria-hidden="true"></i>':'';
   const tier=esc(label).replace(/([A-Za-z]{9,})/g,'<span class="statusWord">$1</span>');
   return '<tr'+attr+'><th scope="row">'+mark+tier+'</th>'+
    values.map(v=>'<td>'+cell(v,'\n')+'</td>').join('')+'</tr>';
  }).join('');
  return head+'<table class="statusMatrix upgradeMatrix c'+g.columns.length+'" aria-label="'+esc(a.zh+' '+title)+'">'+
    '<thead><tr>'+columns+'</tr></thead><tbody>'+body+'</tbody></table>'+
    (g.note?'<p class="bagFine">'+unit(g.note)+'</p>':'');
 }
 return '<div class="statusCompare upgradeCompare">'+matrix(grid)+(includeSupplement&&grid.supplement?matrix(grid.supplement):'')+
  (grid.review?'<div class="review">'+esc(grid.review)+'</div>':'')+'</div>';
}
function membershipLevels(a,scheme){
 const {cards,extra}=scheme,p=a.program;
 if(!cards.length)return '<section class="account"><h4>帳戶與會籍</h4><p>'+esc(p.tiers)+'</p></section>'+
  '<div class="upgradeLine"><b>取得方式</b><span>'+esc(p.accountRule)+'</span></div>';
 const items=cards.map(({name,tone},i)=>{
  const marks=cards.map((_,idx)=>'<i'+(idx<=i?' class="filled"':'')+'></i>').join('');
  const label=a.id==='IT'?name.split(' ').map(esc).join('<br>'):esc(name);
  const allianceLabel=tierAlliance(a,name);
  return '<li><button type="button" class="tier '+tone+'" data-grade="'+i+'" aria-pressed="'+(i===1)+'" aria-controls="upgradeLine'+(tierAllianceRecord(a)?' allianceBenefitsContent':'')+'">'+
   tierArt(a)+'<span class="tierMarks" aria-hidden="true">'+marks+'</span>'+
   '<span class="tierText"><span class="tierName'+(a.id==='JX'?' caps':'')+'">'+label+'</span>'+
   (allianceLabel?'<span class="tierAlliance'+(allianceLabel==='無聯盟會籍'?' tierAllianceNone':'')+'">'+esc(allianceLabel)+'</span>':'')+'</span></button></li>';
 });
 return '<section class="levelSection"><div class="levelHeading"><h4>'+(p.pps?'KrisFlyer 會員級別':'會員級別')+'</h4><span>點選卡片，查看升等、聯盟禮遇與行李額度</span></div>'+
  '<ol role="list" class="tierSet count'+cards.length+'" data-card-brand="'+esc(a.id)+'" aria-label="會員級別，由低至高">'+items.join('')+'</ol>'+
  '<div id="upgradeLine"><div class="entryStatus" hidden><b>'+esc(cards[0].name)+'</b>　'+
   (a.id==='SA'?'需 3 筆合格的基礎哩程交易。':'此為入門會籍。')+'</div>'+upgradeTable(a,scheme,true,p.upgrades,!p.pps)+'</div>'+
  (extra?'<p class="levelExtra">'+esc(extra)+'。</p>':'')+(tierAllianceRecord(a)?.note?'<p class="levelExtra allianceTierNote">'+esc(tierAllianceRecord(a).note)+'</p>':'')+'<p class="tierDisclaimer">卡面為圖鑑示意設計。'+(a.alliance?'「無聯盟會籍」表示該卡級無聯盟對標；未標示不代表不具資格。各航空實際禮遇與例外依官方規則。':'')+'</p></section>';
}
function ppsMembership(a,scheme){
 const p=a.program.pps;if(!p)return '';
 const cards=p.cards.map(({name,tone},i)=>'<li><div class="tier '+esc(tone)+'">'+tierArt(a)+
  '<span class="tierMarks" aria-hidden="true"><i class="filled"></i><i'+(i?' class="filled"':'')+'></i></span>'+
  '<span class="tierText"><span class="tierName">'+esc(name)+'</span><span class="tierAlliance">星空聯盟金卡</span></span></div></li>').join('');
 return '<section class="ppsSection"><div class="levelHeading"><h4>PPS Club 獨立會籍</h4><span>PPS Value</span></div>'+
  '<p class="levelExtra">'+esc(p.intro)+'</p>'+
  '<ul class="tierSet ppsTierSet" aria-label="PPS Club 會員級別">'+cards+'</ul>'+
  upgradeTable(a,scheme,false,a.program.upgrades.supplement,false)+
  benefitsTable(p.benefits,'PPS Club 與 Solitaire PPS Club 禮遇')+
  '<dl class="ppsNotes">'+p.notes.map(([key,value])=>'<div><dt>'+esc(key)+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl>'+
  travelLinks(p.sources)+'</section>';
}
function memberAccess(a){
 return '<details class="memberAccess"><summary>貴賓室與攜伴資格'+icon('down')+'</summary>'+
  '<div class="accessPanel">'+loungeTable(a,'member')+'<p class="loungeNote">'+guestHelp+'</p>'+
  '<button type="button" data-lounge-tab>'+ (stationCodes(a.id).length?'查看各地貴賓室與入場規則':'查看貴賓室規則與來源')+'</button></div></details>';
}
function birthdayBenefitRecord(a){
 return a?.program?birthdayBenefitsData[birthdayBenefitsAliases[a.id]||a.id]||null:null;
}
function birthdayBenefit(a){
 const b=birthdayBenefitRecord(a);
 if(!b)return '';
 const expired=b.until&&localToday>b.until;
 const limited=b.limitedOffer,limitedExpired=limited&&localToday>limited.until;
 const heading=expired?'活動已截止':limitedExpired?limited.currentLabel:b.label;
 const rows=b.rows.map(([name,benefit],i)=>[limitedExpired&&i===limited.row?name+'（活動已截止）':name,benefit]);
 return '<details class="birthdayBenefits"><summary>生日禮遇 <span class="birthdayBadge'+(expired?' birthdayExpired':'')+'">'+esc(heading)+'</span>'+icon('down')+'</summary>'+
  '<div class="birthdayPanel">'+
  (expired?'<p class="birthdayExpiry">本期活動已於 '+esc(b.until)+' 截止；'+esc(b.postExpiry||'勿視為現行適用。')+'</p>':b.until?'<p class="birthdayExpiry">限時活動至 '+esc(b.until)+'；後續年度須查公告。</p>':'')+
  (limitedExpired?'<p class="birthdayExpiry">'+esc(limited.closedNote)+'</p>':'')+
  '<p class="birthdayIntro">航空公司自家會員禮遇；並非聯盟共通權益。</p>'+
  benefitsTable([['適用會籍','生日禮遇'],...rows],a.zh+' 生日禮遇')+
  '<dl class="birthdayConditions">'+b.conditions.map(([k,v])=>'<div><dt>'+esc(limitedExpired&&k===limited.condition?k+'（活動已截止）':k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>'+
  travelLinks(b.sources)+'<p class="birthdayDate">本欄更新 '+esc(b.date.replaceAll('-','.'))+'</p></div></details>';
}
function membership(a,remark,sharedCount){
 const p=a.program,scheme=tierScheme(a);
 const kind=({自有:'自有計畫',共用:'共用計畫'})[p.type]||p.type;
 const details=(heading,content)=>'<section class="memberNote"><h4>'+heading+'</h4><p>'+esc(content)+'</p></section>';
 const shared=sharedCount>1?'<button type="button" class="related">查看同一計畫的 '+sharedCount+' 筆資料</button>':'';
 return '<article class="loyalty"><div class="program"><h3>'+esc(p.name+(p.pps?' · PPS Club':''))+'</h3><small>'+esc(kind)+'</small></div>'+
  creditDetails(a,creditMode())+membershipLevels(a,scheme)+ppsMembership(a,scheme)+allianceBenefits(a,scheme)+birthdayBenefit(a)+memberBagDetails(a)+memberAccess(a)+
  (scheme.cards.length?'':'<details class="qualificationDetail"><summary>帳戶與使用條件'+icon('down')+'</summary><p>'+esc(p.qual)+'</p></details>')+
  details('累積與使用',p.earn)+awardLinks(a)+details('搭機提醒',remark)+shared+'</article>'+refs(p.links,'會員制度來源')+(tierAllianceRecord(a)?.sources?.length?refs(tierAllianceRecord(a).sources,'聯盟會籍對標來源'):'');
}
const refNames=[
 [/flyon\/status_conditions/,'FLY ON 會籍資格'],[/emirates-skywards-programme-rules/,'會籍條款'],
 [/united-premier-qualifying-changes/,'2027 年門檻'],[/higher-membership-status-starting-in-2027/,'2027 年升等門檻'],
 [/requisitos-socios-elite/,'菁英會員資格'],[/ultimallamada/,'外部指南'],[/million-miler/,'Million Miler'],[/faq-revenue-based-sindbad/,'卡級門檻'],[/platino-prime/,'Platino Prime'],[/vietjet-ffp/,'卡級與航班數'],
 [/status-tiers-explained/,'2027 會員制度'],
 [/upgrade-and-renewal/,'晉升與續卡標準'],[/mileage-calculator/,'哩程計數器'],[/eva-uni-air/,'國內及國際線換票'],[/member-tiers\?tab=gold/,'金卡規則'],[/member-tiers\?tab=emerald/,'翡翠卡規則'],[/member-tiers\?tab=paragon/,'晶鑽卡規則'],[/china-airlines.com.*member-tiers/,'華夏卡規則'],[/miles\/earning\/flight/,'飛行哩程累積'],[/mandarin-airlines.com.*3b102/,'國內線與企業會員'],[/COSMILE.*page=9$/,'ADVENTURER'],[/COSMILE.*page=10$/,'EXPLORER'],[/COSMILE.*page=11$/,'INSIGHTER'],[/COSMILE.*page=15$/,'酬賓機票'],[/oneskypass/,'韓亞哩程整合'],[/earn-qpoints/,'Qpoints 門檻'],[/loyalty.*membership-tiers|cedarmiles.mea.com.lb/,'航司原表（待核）'],[/dubai[pP]oints|saudiarabiaairports|milescalculator|flyerfolio|upgradedpoints|nerdwallet|doctorofcredit|thepointsguy|taketravelinfo/,'外部指南'],[/iata.org/,'航空代碼'],[/member-tiers|membership-tiers|status-tiers/,'會員級別'],[/tigerclub/i,'tigerclub 回饋辦法'],[/membership-upgrade/,'升等規則'],[/club-jetstar/i,'訂閱條款']
];
function refs(links,label){
 const list=[...new Set(links.filter(Boolean))],seen=new Map();
 return '<div class="sources"><b>'+esc(label)+'</b>'+list.map((url,i)=>{
  if(!sourceAddress(url))return '';
  const u=new URL(url),domain=u.hostname.replace(/^www\./,'');
  const description=refNames.find(([reg])=>reg.test(url))?.[1];
  const doc=u.pathname.toLowerCase().includes('.pdf')?' · PDF'+(u.hash.startsWith('#page=')?' '+u.hash.slice(6):''):'';
  const key=domain+(description?' · '+description:'')+doc;
  const idx=(seen.get(key)||0)+1;seen.set(key,idx);
  return '<a target="_blank" rel="noopener noreferrer" href="'+esc(sourceAddress(url)||'#')+'">'+esc(key)+(idx>1?' ('+idx+')':'')+'</a>'
 }).join('')+'</div>';
}

function benefitsTable(matrix,label,format=esc){
 if(!matrix)return '';
 const [header,...body]=matrix;
 return '<div class="criteria"><table aria-label="'+esc(label)+'"><thead><tr>'+header.map(cell=>'<th scope="col">'+esc(cell)+'</th>').join('')+'</tr></thead><tbody>'+
 body.map(([key,...values])=>'<tr><th scope="row">'+esc(key)+'</th>'+values.map(cell=>'<td>'+format(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
function travelLinks(links){
 return '<div class="sources travelLinks"><b>查閱來源</b>'+links.map(([name,url])=>{
 if(!sourceAddress(url))return '';
 const domain=new URL(url).hostname.replace(/^www\./,'');
 return '<a href="'+esc(sourceAddress(url)||'#')+'" title="'+esc(domain)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+'</a>'
 }).join('')+'</div>'
}
function bagSection(symbol,title,matrix,note,exception){
 return '<section class="bagSection"><h3>'+icon(symbol)+esc(title)+'</h3>'+
  benefitsTable(matrix,title,bagText)+(note?'<p class="tip">'+bagText(note)+'</p>':'')+
  benefitsTable(exception,'特定航段託運額度',bagText)+'</section>';
}
function cabinComparison(id){
 const rows=Object.entries(cabinBags[id]||{});
 if(!rows.length)return '';
 const [market,hand,,hold,holdDetail]=(travel[id]||serviceNotes[id]).summary;
 const shortHold=/^[0-9]+(?: 或 [0-9]+|–[0-9]+)? 件$/.test(hold)&&holdDetail.match(/每件(?:限)? ?(\d+) kg/);
 const base=['all',[market,hand,shortHold?hold+'，每件 '+shortHold[1]+' kg':hold]];
 const content=[...rows,base].map(([key,[scope,hand,checked,note]])=>{
  const active=comparingCabin()&&key===bagCabin;
  return '<tr'+(active?' class="chosenFare"':'')+'><th scope="row">'+bagCabins[key]+'<small>'+esc(scope)+'</small></th>'+
   '<td>'+bagText(hand)+'</td><td>'+bagText(checked)+'</td></tr>'+
   (note?'<tr class="fareNote"><td colspan="3">'+esc(note)+'</td></tr>':'');
 }).join('');
 return '<section class="bagSection cabinComparison"><h3>'+icon('case')+'各艙等機票行李</h3>'+
  '<div class="criteria"><table aria-label="各艙等機票行李"><thead><tr><th scope="col">艙等與航線</th><th scope="col">手提行李</th><th scope="col">免費託運</th></tr></thead><tbody>'+
  content+'</tbody></table></div><p class="tip">「2 × 23 kg」指 2 件、每件限 23 kg。表內未含會員加額，請依航線與實際票種核對。</p></section>';
}
function bags(a,memberFirst=false){
 const note=serviceNotes[a.id];
 const member=memberBagsFor(a.id)?'<section class="bagSection statusBlock"><h3>'+icon('card')+'會員行李額度</h3>'+memberBagTable(a)+'</section>':'';
 const comparison=cabinComparison(a.id);
 const details=general=>'<article class="travelInfo baggage">'+(memberFirst?member:'')+comparison+
  (comparison?'<h3 class="fareSubhead">代表票價與適用條件</h3>':'')+general+(memberFirst?'':member);
 const cabinLinks=cabinBagSources[a.id]||[];
 if(note){
  const [scope,hand,handInfo,hold,holdInfo]=note.summary;
  const general='<div class="scope">'+esc(scope)+'</div>'+
   (note.warning?'<p class="review">'+esc(note.warning)+'</p>':'')+
   bagSection('carry','手提行李',[['額度','適用條件'],[hand,handInfo]])+
   bagSection('case','託運行李',[['額度','適用條件'],[hold,holdInfo]]);
  const sources=[...new Map([...note.bagSources,...cabinLinks,...(note.memberBags?.sources||[])].map(x=>[x[1],x])).values()];
  return details(general)+'<p class="travelNote">以票面航段和票價為準。共掛航班另查實際承運航空公司的手提規定。</p></article>'+travelLinks(sources);
 }
 const v=travel[a.id];
 const carry=[['適用項目','件數與限制'],...v.cabin];
 const general='<div class="scope">'+esc(v.scope)+'</div>'+
  (v.warning?'<p class="review">'+esc(v.warning)+'</p>':'')+
  bagSection('carry','手提行李',carry,v.cabinNote)+bagSection('case','託運行李',v.table,v.checked,v.exception);
 const links=[...new Map([...v.bagSources,...cabinLinks,...v.memberBags.sources].map(x=>[x[1],x])).values()];
 return details(general)+
  '<p class="travelNote">'+(v.table.flat().some(value=>value.includes(' × '))?'機票的託運額度以「件數 × 每件限重」表示。':'')+
  '聯程或共掛班號請核對電子機票的託運額度，手提行李另查實際承運航空公司的規定。</p></article>'+travelLinks(links);
}
function lounges(id){
 const a=profileById.get(id),note=serviceNotes[id];
 if(note)return '<article class="travelInfo lounge"><h3>'+esc(note.label||'入場條件')+'</h3>'+loungeTable(a,'card')+
  '<p class="travelNote">出發前請核對航班、航廈與當日服務。未列攜伴名額時，請另查同行者資格。</p></article>'+travelLinks(note.loungeSources);
 const refs=[...travel[id].loungeSources,...loungeSections.get(id).flatMap(part=>part.sources||[])];
 const unique=[...new Map(refs.map(r=>[r[1],r])).values()];
 return '<article class="travelInfo lounge">'+loungeTable(a,'card')+
  '<p class="travelNote">'+guestHelp+'出發前請確認班號、實際承運航空公司與航廈。</p></article>'+travelLinks(unique)
}
function openAirline(id,place=''){
 const a=profileById.get(id);if(!a)return;
 AtlasMemory.record(a.id);
 if(needsDirectoryProfile(a))return directoryProfile(a,place);
 const p=a.program;
 const title='<div class="profile"><div class="brandName"><div class="memoryBrand"><h2 id="modalTitle">'+esc(a.zh)+'</h2>'+AtlasMemory.button(a)+'</div><p lang="en">'+esc(a.en)+'</p></div>'+brandMark(a)+'</div>';
 const facts=[['國家／地區',a.country],['三大聯盟',a.relation||(a.alliance?findGroup(a.alliance).name:'未加入')],[a.id==='QL'||a.id==='HA'?'訂位班號':'IATA 代碼',a.code],['ICAO 代碼',a.icao],['代表機場',a.port+' · '+a.airport],['分類',a.regional?(a.id==='QL'?'區域營運品牌':'區域航空'):a.lcc?'低成本航空':a.alliance?'聯盟成員':'獨立航空']];
 if(a.parent)facts.push(['所屬集團',a.parent]);
 const note=({HA:'舊代碼 HA、HAL 供歷史查詢。現使用 AS 班號，由阿拉斯加航空營運並保留原品牌。',KE:'原韓亞航空（OZ）已併入大韓航空。會員資料請參閱 SKYPASS。'})[id];
 const operator=regionalOperators[id];
 const operatingNote=operator?'<article class="programIntro"><h3>區域航班承運資訊</h3><p>'+esc(operator.text)+'</p></article>':'';
 const basic='<dl>'+facts.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>'+operatingNote+
  brandIntro(a.story?'<article>'+(a.tag?'<h3>'+esc(a.tag)+'</h3>':'')+'<p>'+esc(a.story)+'</p></article>':'')+
  creditDetails(a)+fieldNote(a)+(note?'<p class="lead">'+esc(note)+'</p>':'')+refs([a.registry,a.parentSource,...a.sources.slice(0,1),...(operator?.sources||[])],'代碼與資料來源');
 const shared=serviceCarriers.filter(b=>b.program.name===p.name);
 const remark=({BR:'金卡與鑽石卡對應星空聯盟金卡。',CI:'金卡對應天合聯盟 Elite，翡翠卡與晶鑽卡對應 Elite Plus。',JX:'家庭帳戶可用於兌獎，卡級則依會員自己的搭乘紀錄計算。續卡達標後再延續 24 個月。'})[id]||p.extra;
 const members=membership(a,remark,shared.length);
 const milestones='<ol class="timeline">'+a.history.map(([year,line])=>'<li><time>'+esc(year)+'</time><p>'+esc(line)+'</p></li>').join('')+'</ol>'+refs(a.sources,'沿革來源');
 const v=travel[id], initial=openTopic(a);
 const labels=['會員制度','行李額度','貴賓室','重大沿革','基本資料'];
 const shortLabels=['會員','行李','貴賓室','沿革','資料'];
 const pages=[members,bags(a,initial===1&&showMemberBags),stationView(id,place),milestones,basic];
 popup('<div class="profileDock">'+title+'<div class="tabs" role="group" aria-label="航空公司資訊">'+labels.map((name,i)=>'<button type="button" aria-controls="panel'+i+'" aria-pressed="'+(i===initial)+'" data-index="'+i+'" aria-label="'+name+'"><span class="fullLabel">'+name+'</span><span class="shortLabel">'+shortLabels[i]+'</span></button>').join('')+'</div></div>'+pages.map((panel,i)=>'<div class="pane" id="panel'+i+'" '+(i===initial?'':'hidden')+'>'+panel+'</div>').join('')+'<p class="asof">資料更新　'+profileUpdated(a.id)+'</p>');
 attachStations(id,place);
 const levelButtons=[...dlg.querySelectorAll('[data-grade]')];
 function selectGrade(button){
  for(const other of levelButtons)other.setAttribute('aria-pressed',String(button===other));
  $('#upgradeLine .entryStatus').hidden=button.dataset.grade!=='0';
  const benefits=dlg.querySelector('#allianceBenefitsContent');
  const selectedCard=tierScheme(a).cards[Number(button.dataset.grade)];
  if(benefits&&selectedCard)benefits.innerHTML=allianceBenefitsContent(a,selectedCard.name);
  for(const node of dlg.querySelectorAll('[data-upgrade-grade],[data-bag-grade]')){
   if((node.dataset.upgradeGrade??node.dataset.bagGrade)===button.dataset.grade)node.setAttribute('aria-current','true');
   else node.removeAttribute('aria-current');
  }
 }
 for(const button of levelButtons)button.onclick=()=>selectGrade(button);
 const target=levelButtons[requestedGrade(tierScheme(a))];
 if(target)selectGrade(target);
 dlg.querySelector('[data-lounge-tab]').onclick=()=>{
  const tab=dlg.querySelector('[data-index="2"]');
  tab.click();tab.focus({preventScroll:true});
  dlg.querySelector('[data-lounge-view="airports"]')?.click();
 };
 const related=dlg.querySelector('.related');
 if(related)related.onclick=()=>{dlg.close();if(rosterDlg.open)rosterDlg.close();topic=0;memberView='program';choose('all');input.value=p.name;render();$('main').scrollIntoView({block:'start'})};
}
dlg.addEventListener('click',ev=>{
 if(ev.target.closest('[data-bags-tab]')){
  const bagsTab=dlg.querySelector('[data-index="1"]');
  bagsTab.click();bagsTab.focus({preventScroll:true});return;
 }
 const tab=ev.target.closest('[data-index]');if(!tab)return;
 dlg.querySelectorAll('[data-index]').forEach(b=>{b.setAttribute('aria-pressed',String(b===tab));$('#'+b.getAttribute('aria-controls')).hidden=b!==tab});
 syncLoungeLink();
 dlg.scrollTop=0
});
$('#help').onclick=()=>popup('<h2 id="modalTitle">圖鑑使用說明 · 1.0</h2><p class="lead">目前收錄 '+directoryBrands.length+' 筆現役航空公司與營運品牌，另有 '+archivedBrands.length+' 筆停航與歷史資料。收錄筆數會隨查詢主題改變。</p><article><p>出發前請用票面航線、訂位艙等和實際承運航空公司核對最新規定。</p><h3>分類和計數</h3><p>四個主題都依聯盟與航空類型分類，預設收合。點分類標題即可展開。「名單速覽」可左右滑動，點航空公司就能查看目前主題的資料。點右側「全部」可查看該分類的完整名單。搜尋或選擇國家時會自動展開符合的分類。圖鑑選列國際客運航空與各國主要區域航空。單純接駁或只服務少數地方的業者不另列品牌。查詢 KLM Cityhopper、QantasLink 或日本空中通勤，可在所屬航空公司的「基本資料」確認承運關係。</p><p>「簡介」品牌不另列完整會員制度，仍可查行李與貴賓室。機票行李依代表航線或票種列示，會員行李只列已整理卡級額度的品牌。標示「機場另購」的貴賓室須另付費，其他館別依當班入場資格辦理。寰宇一家將阿拉斯加與夏威夷航空合列為一個成員，圖鑑分列兩個品牌。</p><h3>機尾與標誌</h3><p>已有圖源的品牌以尾翼圖顯示代表塗裝，其餘在速覽列顯示代碼，展開分類後使用分類圖示。不同年代、機型和彩繪機可能有別。點開「基本資料」可查看辨識特徵與圖源。各品牌標誌僅供辨識，權利歸原權利人所有。圖鑑與航空公司無隸屬或贊助關係。 <a href="marks/credits.html" target="_blank" rel="noopener noreferrer">圖繪與來源</a></p><h3>行李與貴賓室</h3><p>切換到「行李額度」，可選「機票行李」比較經濟艙票價，或選「會員行李」對照各卡級的禮遇。「+」是額外增加的額度，「共」已包含原票行李。點選航空公司，可按艙等、票種或航線查閱詳細表格、會員禮遇和來源。行李採各家代表航線與常見票種，計件時每件分別限重，計重時以可託運的總重量為準。「貴賓室」第一張表列出航空公司的卡別、艙等及指定外站禮遇。聯盟成員另有第二張表，同一聯盟共用相同的入場與攜伴規則，例外另列。自營館也可能接受聯盟會籍，指定外站也可能使用聯盟館，請依實際入場資格查閱。貴賓室表格預設收合。點標題可分別展開，再點一次即可收合。點機場代碼可查看當站規定。選擇出發機場可查各航空的指定館別，點進「各地貴賓室」可核對位置、資格及來源。自營、夥伴、聯盟、合約與付費館分開列示。未列出的館別仍可洽航空公司確認。攜伴人數不含會員本人，未列明的人數請向航空公司確認。</p><h3>航空公司比較</h3><p>點「比較航空」，選擇兩家或三家航空，對照會籍門檻、各艙等／會員行李以及貴賓室資格。各航空計算方式、票價及航線條件並不相同，請查看範圍和來源；未收錄的資料不代表沒有該權益。</p><h3>會員制度</h3><p>選「升等門檻」可按航空公司對照各卡級的升等條件，也可以搜尋「長榮升等」。表中「—」代表該項不適用。點開航空公司後，選擇目標卡級即可標示對應的升等與行李額度，聯盟成員另顯示所選卡級的聯盟會籍禮遇。展開「會員行李額度」可對照各卡級的額度，展開「貴賓室與攜伴資格」可查入場條件。卡面與配色為圖鑑示意設計。搜尋 Flying Blue 或鳳凰知音可找出共用計畫的航空公司。各頁列出主要晉級途徑，續卡、貴賓室與行李規則依承運人、票價和會員所在地而異。購票前可從頁末來源查閱最新條款。</p><h3>夥伴哩程累積</h3><p>在「品牌圖鑑」或「會員計畫」找到搭乘的航空公司，點計畫名稱可在原處查看航線、班號及艙等限制。每一航段限選一個計畫。「跨聯盟」指兩家航空分屬不同聯盟。「航空夥伴」也包含獨立航空的合作。「共用計畫」代表共用一個會員帳戶。持有會員卡想反查時，展開「哪些航班能累積到…」。要比較多家航空可切換到「夥伴累積」，也能搜尋「星宇 夥伴」或「跨聯盟」。輸入「GA → SQ」或「GA SQ」，第一個代碼是執飛航空，第二個是要累積的會員計畫所屬航空。未列出的組合請向會員計畫確認。</p><h3>哩程兌換</h3><p>從主要功能列進入「哩程兌換」，選擇航空公司後，切換「座艙升等」或「免費票兌換」。可按原票子艙等篩選升等方式，酬賓票代碼另列在兌換頁。也可以搜尋「長榮升艙」或「華航免費票」。</p><h3>怎麼查</h3><p>可輸入中英文名稱、代碼、國家或代表機場。搜尋「韓亞」可查歷史資料，再連到大韓航空，輸入舊代碼 HA 也能查到夏威夷航空。也可以輸入「梅花」、「虎紋」或「鶴丸」辨識機尾。還可以搜尋「長榮 行李」、「新航 會員行李」、「國泰 貴賓室」或貴賓室名稱。查詢信用卡權益時，在「貴賓室」切換至「信用卡貴賓室」，已選機場會保留。</p></article>');
$('#close').onclick=()=>dlg.close();
dlg.addEventListener('close',()=>{
 document.body.classList.remove('locked');
 syncLoungeLink();
});
dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}});
// Independent comparison state; the directory's filters, search and modal remain intact.
const compareDialog=$('#comparison');
const compareChoices=['BR','CI','JX'];
let compareTopic='membership', compareBagScope='all';
const compareMissing='本站尚未收錄此項詳細資料，請向航空公司確認。';
const compareHintText={
 membership:'各計畫的門檻、計算期間及適用航段不同；點數、哩程與航段不可直接換算。',
 baggage:'依所列航線及代表票種比較；件數 × 每件限重、計重及會員加額不可直接相加。',
 lounge:'航空公司、聯盟及指定館規則分列；攜伴不含本人，需依實際承運航空、票種、航廈與機場確認。'
};
function compareOptionMarkup(index){
 const blank=index===2?'<option value="">不比較第三家</option>':'';
 const available=groups.slice(1).map(g=>{
  const list=directoryBrands.filter(a=>matchGroup(a,g.id));
  return list.length?'<optgroup label="'+esc(g.name)+'">'+list.map(a=>'<option value="'+esc(a.id)+'"'+
   (compareChoices[index]===a.id?' selected':'')+
   (compareChoices.some((id,i)=>i!==index&&id===a.id)?' disabled':'')+
   '>'+esc(a.zh+' · '+a.code)+'</option>').join('')+'</optgroup>':'';
 }).join('');
 return blank+available;
}
function compareSelectors(){
 compareChoices.forEach((id,i)=>{
  const select=$('#compareAirline'+(i+1));
  select.innerHTML=compareOptionMarkup(i);
  select.value=id;
 });
}
function compareSources(links,label='資料來源'){
 return links?.length?'<details class="compareSources"><summary>'+esc(label)+'</summary>'+refs(links,label)+'</details>':'';
}
function compareLabeled(label,value){
 return '<div class="compareLabel"><span>'+esc(label)+'</span><strong>'+esc(value).replaceAll('\n','<br>')+'</strong></div>';
}
function compareMembership(a){
 const p=a.program;
 if(!p||introOnly(a))return '<p class="compareMissing">'+compareMissing+'</p>';
 function grid(g){
  return '<section class="compareSection"><h4>'+esc(g.label||(g.columns.some(c=>c.includes('續卡'))?'升等與續卡':'升等門檻'))+'</h4>'+
   (g.period?'<p class="compareScope">'+esc(g.period)+'</p>':'')+(g.logic?'<p class="compareScope">'+esc(g.logic)+'</p>':'')+
   '<div class="compareRows">'+g.rows.map(([name,...values])=>'<div class="compareRow"><b>'+esc(name)+'</b>'+
   values.map((v,i)=>compareLabeled(g.columns[i],v)).join('')+'</div>').join('')+'</div>'+
   (g.note?'<p class="compareFine">'+esc(g.note)+'</p>':'')+(g.review?'<p class="compareFine">'+esc(g.review)+'</p>':'')+'</section>';
 }
 return '<p class="compareProgram">'+esc(p.name)+'</p><p class="compareScope">'+esc(p.type||'')+'</p>'+
  (p.upgrades?grid(p.upgrades)+(p.upgrades.supplement?grid(p.upgrades.supplement):''):
   '<section class="compareSection"><h4>會籍取得方式</h4><p>'+esc(p.accountRule||p.qual||compareMissing)+'</p></section>')+
  (p.extra?'<p class="compareFine">'+esc(p.extra)+'</p>':'')+compareSources(p.links,'會員制度來源');
}
function compareBag(a){
 const v=travel[a.id]||serviceNotes[a.id];
 const member=memberBagsFor(a.id);
 if(!v)return '<p class="compareMissing">'+compareMissing+'</p>';
 const sourceLinks=[...(v.bagSources||[]),...(cabinBagSources[a.id]||[]),...(member?.sources||[])].map(x=>x[1]);
 if(compareBagScope==='member'){
  return member?'<section class="compareSection"><h4>會員行李額度</h4>'+memberBagTable(a)+'</section>'+
   '<p class="compareFine">'+memberBagGuide+'</p>'+compareSources(sourceLinks):
   '<p class="compareMissing">'+compareMissing+'</p>'+compareSources(sourceLinks);
 }
 const selected=cabinBags[a.id]?.[compareBagScope];
 if(compareBagScope!=='all'&&!selected)return '<p class="compareMissing">'+esc(bagCabins[compareBagScope])+'：'+compareMissing+'</p>'+compareSources(sourceLinks);
 const [scope,hand,handInfo,hold,holdInfo]=selected?[bagCabins[compareBagScope]+' · '+selected[0],selected[1],'',selected[2],'']:v.summary;
 return '<p class="compareScope">'+esc(scope)+'</p>'+
  '<section class="compareSection"><h4>手提行李</h4><p class="compareAmount">'+bagText(hand)+'</p>'+(handInfo?'<p class="compareFine">'+bagText(handInfo)+'</p>':'')+'</section>'+
  '<section class="compareSection"><h4>免費託運</h4><p class="compareAmount">'+bagText(hold)+'</p>'+(holdInfo?'<p class="compareFine">'+bagText(holdInfo)+'</p>':'')+'</section>'+
  (selected?.[3]?'<p class="compareFine">'+esc(selected[3])+'</p>':'')+(v.warning?'<p class="compareFine">'+esc(v.warning)+'</p>':'')+
  '<p class="compareFine">會員加額另計；請依票面航線與實際票種核對。</p>'+compareSources(sourceLinks,'行李額度來源');
}
function compareLounge(a){
 const note=serviceNotes[a.id],parts=loungeSections.get(a.id);
 if(note?.access)return '<section class="compareSection"><h4>'+esc(note.label||'入場條件')+'</h4><p>'+esc(note.access)+'</p>'+
  (note.guest?'<p class="compareFine">'+esc(note.guest)+'</p>':'')+'</section>'+compareSources((note.loungeSources||[]).map(x=>x[1]),'貴賓室來源');
 if(!parts?.length)return '<p class="compareMissing">'+compareMissing+'</p>';
 function rows(items){return '<div class="compareRows">'+items.map(([who,where,guest])=>'<div class="compareRow"><b>'+esc(who)+'</b>'+
  '<p>'+esc(where)+'</p>'+compareLabeled('攜伴',guest==='未列明'?'洽航空公司':guest)+'</div>').join('')+'</div>'}
 const sources=[...(travel[a.id]?.loungeSources||[]),...parts.flatMap(p=>p.sources||[])].map(x=>x[1]);
 return parts.map(part=>'<section class="compareSection"><h4>'+esc(part.title)+'</h4><p class="compareScope">'+esc(part.scope)+'</p>'+
  (part.groups?part.groups.map(g=>'<p class="comparePolicyLabel">'+esc(g.label)+'</p>'+rows(g.rows)).join(''):rows(part.rows))+
  (part.note?'<p class="compareFine">'+esc(part.note)+'</p>':'')+
  (part.exception?'<p class="compareFine"><b>適用例外：</b>'+esc(part.exception)+'</p>':'')+'</section>').join('')+
  compareSources(sources,'貴賓室來源');
}
function renderCompare(){
 const selected=compareChoices.filter(Boolean).map(id=>profileById.get(id)).filter(Boolean);
 $('#compareGrid').dataset.columns=selected.length;
 $('#compareBagControl').hidden=compareTopic!=='baggage';
 $('#compareHint').textContent=compareHintText[compareTopic];
 for(const b of compareDialog.querySelectorAll('[data-compare]'))b.setAttribute('aria-pressed',String(b.dataset.compare===compareTopic));
 const content={membership:compareMembership,baggage:compareBag,lounge:compareLounge}[compareTopic];
 $('#compareGrid').innerHTML=selected.map(a=>'<article class="compareCard" data-compare-airline="'+esc(a.id)+'">'+
  '<header class="compareAir">'+tail(a,true)+'<div><h3>'+esc(a.zh)+' <span>'+esc(a.code)+'</span></h3><p>'+esc(findGroup(primary(a))?.name||'')+'</p></div></header>'+
  '<div class="compareContent">'+content(a)+'</div>'+
  '<a class="compareDetailLink" href="?topic='+compareTopic+'&amp;airline='+encodeURIComponent(a.id)+'" target="_blank" rel="noopener noreferrer">查看完整資料（新分頁）</a></article>').join('');
}
$('#compareOpen').onclick=()=>{compareSelectors();renderCompare();compareDialog.showModal();compareDialog.scrollTop=0};
$('#compareClose').onclick=()=>compareDialog.close();
$('#compareSelectors').addEventListener('change',e=>{
 const index=['compareAirline1','compareAirline2','compareAirline3'].indexOf(e.target.id);
 if(index<0||(!e.target.value&&index!==2)||compareChoices.some((id,i)=>id&&id===e.target.value&&i!==index))return;
 compareChoices[index]=e.target.value;compareSelectors();renderCompare();
});
$('#compareTabs').addEventListener('click',e=>{
 const b=e.target.closest('[data-compare]');if(!b||!Object.hasOwn(compareHintText,b.dataset.compare))return;
 compareTopic=b.dataset.compare;renderCompare();
});
$('#compareBagScope').addEventListener('change',e=>{compareBagScope=e.target.value;renderCompare()});
AtlasMemory.init({lookup:id=>profileById.get(id),open:id=>openAirline(id)});
options();render();

// Optional direct link to the selected topic and airline.
const linkedAirline=deepLink?.id;
if(linkedAirline)openAirline(linkedAirline,airport||(params.get('view')==='stations'&&loungesByCarrier[linkedAirline]?stationCodes(linkedAirline)[0]:''));
