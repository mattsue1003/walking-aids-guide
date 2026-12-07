/* 簡報內容。每頁：{c 顏色, cls, html, note 講稿提示, menu 章節選單文字} */
const CH=[
 {n:'00',t:'開場',c:'#2b2722'},
 {n:'01',t:'七種走路輔具，差在哪',c:'#3b64a0'},
 {n:'02',t:'前臂拐的優點與迷思',c:'#6e4f9e'},
 {n:'03',t:'助行器 vs. 輪式助行器',c:'#2f7d7a'},
 {n:'04',t:'助步車的使用安全',c:'#b9545f'},
 {n:'05',t:'R 型助行器',c:'#9c7720'},
 {n:'06',t:'雨傘拐杖與挑拐杖',c:'#3b64a0'},
 {n:'07',t:'助步車輪椅 vs. 輪椅當助步車',c:'#6e4f9e'},
 {n:'08',t:'總整理',c:'#2f7d7a'}];
const SLIDES=[];
const S=(ch,title,body,note,o={})=>SLIDES.push({c:CH[ch].c,cls:o.cls||'',menu:o.menu,note,
  html:`<div class="kick"><b>${CH[ch].n}</b><i></i>${CH[ch].t}</div><h2>${title}</h2><div class="body" style="${o.style||''}">${body}</div>${o.src?`<div class="src">${o.src}</div>`:''}`});
const HOOK=(ch,q,sub,art,note)=>SLIDES.push({c:CH[ch].c,cls:'hook',menu:CH[ch].n+'　'+CH[ch].t,note,
  html:`<div class="l"><div class="no">${CH[ch].n}</div><h2>${q}</h2><div class="sub">${sub}</div></div><div class="r">${art}</div>`});
const card=(inner,cls='',st='')=>`<div class="card ${cls}" style="${st}">${inner}</div>`;
const ul=a=>'<ul>'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>';
const im=(n,st='')=>`<div class="ph" style="${st}"><img src="img/${n}.jpg" alt=""></div>`;
const duo=(n,l,r,lc='t',rc='r')=>`<span class="tag ${lc} pl">${l}</span><span class="tag ${rc} pr">${r}</span>${im(n)}`;
const pic=(s,st='')=>`<div class="pic" style="${st}">${s}</div>`;
const steps=a=>'<div class="steps">'+a.map((x,i)=>`<div class="step"><div class="n">${i+1}</div><div>${x}</div></div>`).join('')+'</div>';
const doi=(t,d)=>`<a href="https://doi.org/${d}" target="_blank" rel="noopener">${t}</a>`;
const dots=(n,c)=>`<span style="letter-spacing:5px;color:${c}">${'●'.repeat(n)}<span style="opacity:.2">${'●'.repeat(5-n)}</span></span>`;

/* ---------- 小圖 ---------- */
const num=(x,y,n,c='#2b2722')=>`<g><circle cx="${x}" cy="${y}" r="17" fill="${c}"/><text x="${x}" y="${y+7}" font-size="21" font-weight="900" fill="#fff" text-anchor="middle" font-family="sans-serif">${n}</text></g>`;
const foot=(x,y,c,op=1)=>`<ellipse cx="${x}" cy="${y}" rx="16" ry="34" fill="${c}" stroke="${INK}" stroke-width="2.5" opacity="${op}"/>`;
const ROSE='#b9545f',TEAL='#2f7d7a',BLUE='#3b64a0';
function figHeight(){
  const p={head:[108,62],sh:[108,104],hip:[108,214],knee:[110,300],foot:[104,380],elbow:[104,166],hand:[150,216]};
  return svg(ground(20,330)+A.person(p)
   +`<g transform="translate(22 0)">${tubes([["M150 372 L150 262 Q150 240 164 232 Q176 226 176 218",9]])}${grip("M184 214 L118 214")}${tip(150,386)}</g>`
   +`<path d="M40 214 L330 214" stroke="${ROSE}" stroke-width="3" stroke-dasharray="9 7"/>`
   +lab(332,206,'握把高度',{a:'end',c:ROSE,s:19})+lab(332,240,'＝手腕橫紋',{a:'end',c:ROSE,s:19})
   +`<path d="M122 130 A40 40 0 0 1 134 172" fill="none" stroke="${BLUE}" stroke-width="3"/>`+lab(196,150,'手肘彎 20–30°',{c:BLUE,s:18})
   +lab(60,300,'穿平常',{s:17,c:'#6f675b'})+lab(60,322,'的鞋',{s:17,c:'#6f675b'}),'0 0 340 400');
}
function figCaneGait(){
  return svg(`<path d="M150 20 L150 350" stroke="${INK}" stroke-width="1.5" stroke-dasharray="4 8" opacity=".3"/>`
   +foot(118,300,ROSE,.3)+foot(182,300,TEAL,.3)+`<circle cx="236" cy="290" r="11" fill="${INK}" opacity=".3"/>`
   +`<g class="seq"><g><circle cx="236" cy="160" r="13" fill="${INK}"/>${num(270,160,1)}</g><g>${foot(118,190,ROSE)}${num(78,190,2,ROSE)}</g><g>${foot(182,120,TEAL)}${num(222,100,3,TEAL)}</g></g>`
   +lab(118,355,'不好的腳',{c:ROSE,s:18})+lab(190,355,'好腳',{c:TEAL,s:18})+lab(250,330,'拐杖',{s:18})+arrow(150,60,150,22,'#6f675b',4),'40 0 260 370');
}
function figWalkerGait(wheels){
  const U=(y,op)=>`<path d="M96 ${y+70} L96 ${y} L204 ${y} L204 ${y+70}" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
  return svg(U(230,.25)+foot(128,318,ROSE,.3)+foot(172,318,TEAL,.3)
   +`<g class="seq"><g>${U(110,1)}${num(232,112,1)}</g><g>${foot(128,200,ROSE)}${num(70,200,2,ROSE)}</g><g>${foot(172,200,TEAL)}${num(232,210,3,TEAL)}</g></g>`
   +lab(150,378,wheels?'推著走，不必抬':'助行器 → 不好的腳 → 好腳',{s:18}),'40 60 220 330');
}
function figQuadTop(out){
  const base=out?`<path d="M190 118 L250 100 L250 220 L190 202 Z" fill="${TUBE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>${[[190,118],[190,202],[250,100],[250,220]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="${RUB}" stroke="${INK}" stroke-width="2"/>`).join('')}<circle cx="198" cy="160" r="10" fill="#fff" stroke="${INK}" stroke-width="4"/>`
   :`<path d="M226 118 L166 100 L166 220 L226 202 Z" fill="${TUBE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>${[[226,118],[226,202],[166,100],[166,220]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="${RUB}" stroke="${INK}" stroke-width="2"/>`).join('')}<circle cx="218" cy="160" r="10" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
  return svg(foot(80,200,'#cfd6dc')+foot(134,150,'#cfd6dc')+base
   +(out?lab(222,262,'平的一側靠身體',{c:TEAL,s:19})+lab(222,288,'凸出的腳朝外',{c:TEAL,s:19})
        :`<path d="M140 96 L176 132 M176 96 L140 132" stroke="${ROSE}" stroke-width="8" stroke-linecap="round"/>`+lab(205,262,'凸出的腳朝內',{c:ROSE,s:19})+lab(205,288,'腳一跨就踢到',{c:ROSE,s:19}))
   +lab(107,278,'腳',{s:17,c:'#6f675b'})+arrow(40,120,40,70,'#6f675b',4)+lab(40,146,'前進',{s:15,c:'#6f675b'}),'10 50 290 250');
}
function figHandle(ok){
  const h1=ok?84:124,h2=ok?184:224,c=ok?TEAL:ROSE,SK='#f1d3b8';
  return svg(tubes([["M150 300 L150 130",11]])+grip(`M${h1} 112 L${h2} 112`,20)
    +`<path d="M116 86 L80 14" stroke="${INK}" stroke-width="38" stroke-linecap="round"/><path d="M116 86 L80 14" stroke="${SK}" stroke-width="32" stroke-linecap="round"/>`
    +`<path d="M98 100 Q94 74 124 72 L176 78 Q194 82 192 98 Q190 112 174 112 L170 124 Q150 132 130 124 L112 112 Q100 112 98 100 Z" fill="${SK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`
    +`<circle cx="112" cy="96" r="17" fill="none" stroke="${c}" stroke-width="4" stroke-dasharray="6 5"/>`+lab(40,84,'掌根',{c,s:21})+arrow(40,96,84,100,c,4)
    +(ok?lab(60,160,'長端朝後',{s:20})+lab(232,160,'短端朝前',{s:20})+lab(150,345,'掌根有握把托住，力量落在拐桿上',{c,s:20})
        :lab(72,160,'短端朝後',{s:20})+lab(250,160,'長端朝前',{s:20})+lab(150,345,'掌根懸空，手腕下折、容易滑手',{c,s:20}))
    +arrow(248,238,282,238,'#6f675b',4)+lab(236,245,'前',{s:18,c:'#6f675b',a:'end'}),'0 0 300 360');
}
function figStairs(up){
  const st=`<path d="M10 330 L110 330 L110 250 L210 250 L210 170 L310 170 L310 90 L390 90" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  const f=(x,y,c)=>`<path d="M${x-22} ${y-9} l44 0" stroke="${c}" stroke-width="18" stroke-linecap="round"/>`;
  const cane=(x,y)=>`<path d="M${x} ${y-4} l0 -150" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M${x-12} ${y-6} l24 0" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  return svg(st+(up
    ? `<g class="seq"><g>${f(160,250,TEAL)}${num(160,214,1,TEAL)}</g><g>${f(60,330,ROSE)}${cane(96,330)}${num(40,294,2,ROSE)}</g><g></g></g>`+lab(280,300,'上樓：好腳先上',{c:TEAL,s:24})+lab(280,334,'拐杖和壞腳跟上',{s:21})
    : `<g class="seq"><g>${cane(146,330)}${num(146,150,1)}</g><g>${f(60,330,ROSE)}${num(40,294,2,ROSE)}</g><g>${f(160,250,TEAL)}${num(190,214,3,TEAL)}</g></g>`+lab(280,300,'下樓：拐杖先下',{c:ROSE,s:24})+lab(280,334,'壞腳下，好腳最後',{s:21})),'0 60 400 300');
}
function figSTS(ok){
  const wk=ok?tubes([["M318 376 L310 108 L268 108 L262 206 L218 206 L208 376",9]])+grip("M254 206 L224 206")+grip("M302 108 L276 108")+tip(318,388)+tip(208,388)
            :tubes([["M318 376 L310 128 L228 128 L216 376",9]])+grip("M296 128 L240 128")+tip(318,388)+tip(216,388);
  const p=ok?{head:[206,128],sh:[176,166],hip:[118,252],knee:[200,268],foot:[178,378],elbow:[196,216],hand:[236,204]}
            :{head:[120,104],sh:[118,148],hip:[120,252],knee:[204,262],foot:[214,378],elbow:[176,168],hand:[246,128]};
  const nx=ok?226:140, c=ok?TEAL:ROSE;
  return svg(ground(20,340)+A.chair(64,270,104)+wk+A.person(p,ok?TEAL:'#8a8f96')
    +`<path d="M${nx} ${ok?150:126} L${nx} 388" stroke="${c}" stroke-width="3.5" stroke-dasharray="9 7"/>`
    +lab(ok?266:150,ok?52:48,ok?'鼻子超過腳尖':'身體直挺挺',{c,s:21})+lab(ok?266:150,ok?78:74,ok?'重心移到腳上':'重心還在屁股',{c,s:21}),'10 20 330 380');
}
function figTip(){
  const p={head:[100,104],sh:[94,148],hip:[74,250],knee:[84,318],foot:[70,378],elbow:[106,196],hand:[130,158]};
  return svg(ground(20,400)+`<g transform="translate(110 0)">${A.wheelchairG(14)}</g>`+A.person(p,'#8a8f96')
    +arrow(150,82,150,132,ROSE,7)+lab(150,66,'身體往下壓',{c:ROSE,s:21})
    +arrow(366,318,366,268,ROSE,7)+lab(352,246,'前輪翹起',{c:ROSE,s:21})
    +`<path d="M252 392 l16 22 l-32 0 Z" fill="${INK}"/>`+lab(252,440,'後輪變成支點',{s:19}),'0 30 420 420');
}
const lineup=[['單拐',A.cane()],['前臂拐',A.forearm()],['四腳拐',A.quad()],['助行器',A.walker()],['輪式助行器',A.walker({wheels:1})],['助步車',A.rollator()],['助步車輪椅',A.hybrid()]];

/* ================= 開場 ================= */
SLIDES.push({c:CH[0].c,cls:'cover',menu:'封面',note:'開場白：家裡長輩走路不穩，第一個想到的就是買拐杖。但是走進輔具行，拐杖、四腳拐、助行器、助步車一整排，到底差在哪？今天一次講清楚。',
 html:`<div class="kick" style="color:var(--blue)"><b>長照輔具</b><i style="background:var(--blue)"></i>走路篇</div>
 <h1>走路輔具<em>怎麼選？</em></h1><div class="sub">拐杖・前臂拐・四腳拐・助行器・助步車，一次看懂差在哪</div>
 <div class="lineup">${lineup.map(([n,s])=>`<div>${s}<span>${n}</span></div>`).join('')}</div>
 <div class="sign"><span>愛迪樂｜鍾孟修 職能治療師</span><small>衛教內容不能取代個別評估，選購前請找治療師或輔具中心</small></div>`});

S(0,'今天講<em>七件事</em>',
 `<div class="g g4 r2">${CH.slice(1,8).map((c,i)=>card(`<span class="tag" style="background:${c.c}">${c.n}</span><h3 style="color:${c.c}">${c.t}</h3>`,'',`cursor:pointer" onclick="event.stopPropagation();go(SLIDES.findIndex(s=>s.menu&&s.menu.startsWith('${c.n}')))`)).join('')}
 ${card('<h3>最後</h3><p>一張圖選輔具<br>長照補助怎麼申請</p>','dark')}</div>`,
 '快速帶過七個主題。可以說：你可以直接跳到你最想知道的那一段。（每張卡片可以點，直接跳到該章）',{menu:'目錄'});

/* ================= 01 ================= */
HOOK(1,'拐杖、助行器、<br>助步車，差在哪？','支撐越多，走得越穩，<br>但也越慢、越佔空間。',A.quad(),'第一章開場。重點句：輔具沒有最好，只有最適合。支撐越多越穩，但是越重、越慢。');

S(1,'先看「一手拿」的<em>拐杖三種</em>',
 `<div class="g g3">${[
  ['單拐（手杖）',A.cane(),1,5,['只多一個支撐點，<b>分擔約兩成體重</b>以內','輕度不穩、單側膝或髖疼痛','最輕巧，上下樓梯沒問題']],
  ['前臂拐',A.forearm(),2,4,['<b>手掌＋前臂</b>兩處支撐，比單拐穩','手腕力氣不夠、需要多一點支撐','可以單支，也可以兩支一起用']],
  ['四腳拐',A.quad(),3,3,['底面積大，<b>放手自己會站</b>','中風偏癱、平衡較差','四隻腳都著地才能承重，走得較慢']]
 ].map(([n,a,s,m,l])=>card(`<div class="row"><div style="flex:0 0 170px">${a}</div><div class="stack"><h3>${n}</h3><div class="small">支撐　${dots(s,'var(--c)')}<br>靈活　${dots(m,'var(--teal)')}</div>${ul(l)}</div></div>`,'','padding:22px 24px 22px 12px')).join('')}</div>`,
 '由左到右支撐越來越多。單拐只是輔助平衡，不能把整個人壓上去。前臂拐多了前臂這個支點。四腳拐可以自己站著，中風的長輩最常用。',
 {src:'長照輔具給付：EB01 不鏽鋼單支拐杖 1,000 元、EB02 鋁製單支拐杖 500 元（雙側使用可加倍，實際依評估與公告為準）'});

S(1,'再看「兩手扶」的<em>架與車四種</em>',
 `<div class="g g4">${[
  ['助行器',A.walker(),5,1,['四腳固定，<b>最能承重</b>','每一步都要<b>抬起來</b>再放下']],
  ['輪式助行器',A.walker({wheels:1}),4,3,['前面兩輪，<b>推著走不用抬</b>','平衡差、但雙腳可以踩地的人']],
  ['助步車',A.rollator(),3,5,['四輪＋煞車＋座椅，<b>可以坐下休息</b>','要會煞車，身體能力要較好']],
  ['助步車輪椅',A.hybrid(),3,4,['多了腳踏板與強化骨架','<b>走累了可以坐著被推</b>']]
 ].map(([n,a,s,m,l])=>card(`<div style="flex:0 0 230px;min-height:0">${a}</div><h3>${n}</h3><div class="small">支撐 ${dots(s,'var(--c)')}<br>速度 ${dots(m,'var(--teal)')}</div>${ul(l)}`,'','padding:18px 22px')).join('')}</div>`,
 '這四種都要兩隻手。助行器最穩但最慢；加了前輪就不用抬；四輪助步車最快但會滾動；助步車輪椅是新型的二合一。後面每一種都會細講。',
 {src:'長照輔具給付：EB03 助行器 800 元、EB04 帶輪型助步車（助行椅）3,000 元（可租賃）。實際品項依輔具評估與最新公告。'});
S(1,'材質：<em>不鏽鋼</em>和<em>鋁製</em>差在哪',
 `${card(`<span class="tag pl">不鏽鋼</span><span class="tag o pr">鋁合金</span>${im('a27')}`,'pc nofit','flex:0 0 400px')}
 <div class="col"><div class="g g2" style="flex:1.5">
 ${card(`<h3>不鏽鋼</h3>${ul(['<b>比較重</b>：鋼的密度約是鋁的三倍','<b>硬、耐撞</b>，不容易變形','適合力氣夠、常在戶外用的人'])}`,'','')}
 ${card(`<h3>鋁製（鋁合金）</h3>${ul(['<b>輕</b>，伸縮、折疊款多半是鋁製','比較軟，<b>撞到容易凹</b>','適合手沒力、肩膀痛的人'])}`,'','--c:var(--ochre)')}</div>
 ${card('<p><b>拿得動最重要。</b>拐杖每一步都要提起來，太重反而走得累、提不高。助行器、助步車因為要抬、要推，幾乎都是鋁合金。</p>','tint','flex:.7')}</div>`,
 '長照補助把單支拐杖分成不鏽鋼和鋁製兩種。不鏽鋼比較重、比較耐用，補助 1,000 元、要用滿五年；鋁製比較輕，補助 500 元、三年。沒有哪一種比較好，看長輩的力氣。手沒力、肩膀會痛的，選輕的。不管哪一種，都要看耐重標示、彈扣有沒有卡緊。',
 {src:'長照給付：EB01 不鏽鋼單支拐杖 1,000 元（最低使用年限 5 年）、EB02 鋁製單支拐杖 500 元（3 年），以最新公告為準。兩種都要看耐重標示。'});


S(1,'高度怎麼量？<em>三步驟</em>',
 `${card(duo('a01','① 垂手','② 握住','',''),'pc nofit','flex:0 0 480px')}
 <div class="col">${card(steps(['穿<b>平常走路的鞋</b>，站直，手自然垂在身體旁邊','握把對齊<b>手腕橫紋</b>（大約是大腿骨最凸的地方，股骨大轉子）','握住後手肘<b>微彎 20–30 度</b>，肩膀不聳起']),'','flex:1.5')}
 <div class="g g2" style="flex:1">${card('<h3>太高</h3><p>聳肩、手腕折，撐不到力</p>','no')}${card('<h3>太低</h3><p>彎腰駝背，重心往前掉</p>','no')}</div></div>`,
 '拐杖、四腳拐、助行器、助步車的握把高度原則都一樣：手腕橫紋。前臂拐另外要看臂環，臂環上緣在手肘下方大約兩到三指寬。很多長輩的拐杖是別人給的，高度從來沒調過。',
 {src:'來源：Bradley SM, Hernandez CR. Geriatric assistive devices. Am Fam Physician 2011;84(4):405-11.（PubMed PMID 21842786）｜前臂拐：臂環上緣在手肘下方約 2.5–4 公分'});

S(1,'拐杖拿哪一手？<em>拿在好腳那一邊</em>',
 `${card(im('a02'),'pc nofit','flex:0 0 500px')}
 <div class="col">${card(steps(['<b>拐杖</b>先往前一小步','<b>不好的腳</b>跟上，踩到拐杖旁邊','<b>好腳</b>再跨過去']),'','flex:1.4')}
 ${card('<p>熟練之後，<b>拐杖和不好的腳一起出去</b>，就像平常走路「左手配右腳」。</p><p class="small">拿在同一邊反而會讓身體歪向不好的腳，是最常見的錯誤。</p>','tint','flex:1')}</div>`,
 '口訣：拐杖拿好腳那一手。圖上阿公左膝戴護膝，所以拐杖在右手。因為人走路本來就是左手配右腳，拐杖跟著不好的腳一起出去，才分擔得到重量。研究量過，拿在對側手，不好那一邊髖關節的負擔大約少四分之一。單拐、四腳拐、單支前臂拐都一樣。',
 {src:'PubMed：拐杖拿在對側手，患側髖關節外展力矩減少 26%（'+doi('Ajemian 等, Arch Phys Med Rehabil 2004','10.1016/j.apmr.2004.04.037')+'）'});

S(1,'助行器怎麼走？<em>人要站在框裡</em>',
 `${card(duo('a03','正確：站在框裡','錯誤：推太遠'),'pc nofit','flex:0 0 720px')}
 <div class="col">
 ${card(`<h3>一般助行器：抬、放、走</h3>${ul(['抬起往前放<b>一個腳掌的距離</b>，四腳著地','<b>不好的腳</b>先跨進去，<b>好腳</b>跟上'])}`,'','')}
 ${card(`<h3>輪式助行器：推著走</h3>${ul(['不用抬，<b>連續往前推</b>','身體保持在<b>兩個後腳之間</b>'])}`,'ok','')}</div>`,
 '共同的錯誤是推太遠：助行器在前面，人在後面彎腰追，這樣反而容易往前跌。研究發現大約一半的使用者站得離助行器太遠。美國的急診資料也顯示，長輩和輔具有關的跌倒受傷，將近九成和助行器有關。',
 {src:'PubMed：約 50% 使用者沒有走在助行器後腳之間（'+doi('Golembiewski 2021','10.1080/10400435.2019.1637380')+'）｜美國每年約 4.7 萬名長者因助行器或拐杖相關跌倒送急診，87% 與助行器有關（'+doi('Stevens 2009','10.1111/j.1532-5415.2009.02365.x')+'）'});

S(1,'四腳拐的<em>底面積</em>：大爪、小爪差在哪',
 `${card(`<span class="tag pl">小底座</span><span class="tag pr">大底座</span>${im('a17')}`,'pc nofit','flex:0 0 640px')}
 <div class="col">
 ${card(`<h3>小底座（小爪）</h3>${ul(['輕、好轉彎，<b>放得上樓梯階面</b>','適合室內、已經走得不錯的人'])}`,'','')}
 ${card(`<h3>大底座（大爪）</h3>${ul(['底面積大，<b>最穩</b>；適合剛開始練走、平衡差的人','重、佔空間，<b>樓梯階面常放不下</b>'])}`,'','')}</div>`,
 '底面積越大越穩，但是越重。重點提醒：四隻腳要同時著地才能撐，很多人走太快只有兩隻腳著地，那就跟單拐一樣，甚至更晃。',
 {src:'提醒：四隻腳「同時著地」才能承重。走太快只有兩腳點地，穩定度反而比單拐差。'});

S(1,'四腳拐底座：<em>窄邊靠腳、寬邊朝外</em>',
 `${card(duo('a18','正確：寬邊朝外','錯誤：寬邊朝內','t','r'),'pc nofit','flex:0 0 820px')}
 <div class="col">${card('<h3>窄邊靠腳</h3><p>凸出比較少的那一側貼近身體，走路<b>不會踢到</b>，往外側撐得也比較多。</p>','ok')}${card('<h3>寬邊朝內</h3><p>凸出的腳橫在自己的步道上，<b>一跨步就絆到</b>。</p>','no')}</div>`,
 '四腳拐的底座兩邊不對稱：一邊凸出比較少，一邊凸出比較多（從上面看像 C 字）。凸出少的窄邊靠近腳，寬邊朝外。換手拿的時候，底座要轉 180 度，很多人換手之後就裝反了。',
 {src:'換手拿時，底座要跟著轉向（多數四腳拐可按壓彈扣旋轉 180 度）。參考：楊忠一物理治療師〈缺口向後？向前？四腳手杖哪個對〉'});

S(1,'上下樓梯：<em>關鍵是扶手</em>',
 `${card(im('a05'),'pc nofit','flex:0 0 600px')}
 <div class="col tight">
 ${card('<h3>扶手比輔具可靠</h3><p>扶手固定在牆上不會滑。<b>一手扶手、一手拐杖</b>，一次走一階。</p>','ok','flex:1')}
 ${card(ul(['上樓：<b>好腳先上</b>，壞腳和拐杖跟上','下樓：<b>拐杖和壞腳先下</b>，好腳最後','陪的人站在<b>下方一階</b>保護']),'','flex:1.15')}
 ${card('<h3>下樓最危險</h3><p>拿著輔具下樓還是不那麼安全。<b>沒扶手、沒人陪，就不要走</b>。</p>','no','flex:1')}</div>`,
 '這一頁的重點不是口訣，是扶手。拐杖只是一個點，扶手才是固定在牆上的支撐。研究發現長輩只要輕輕扶著扶手，下樓時的平衡控制就比較好。老實說，拿著輔具下樓還是有風險，家裡樓梯沒有扶手的請先裝，長照的居家無障礙改善可以補助；真的走不了，可以問爬梯機或是把生活搬到一樓。口訣是好腳上天堂、壞腳下地獄。',
 {src:'助行器與助步車不能上下樓梯。PubMed：輕扶扶手可改善長者上下樓的平衡控制（'+doi('Reeves 2008 Gait Posture','10.1016/j.gaitpost.2008.01.014')+'）；部分下樓不穩的長者自信高、不扶扶手（'+doi('Hamel & Cavanagh 2004 JAGS','10.1111/j.1532-5415.2004.52162.x')+'）'});

S(1,'握把缺口，<em>朝前還是朝後？</em>',
 `${card(duo('a15','缺口朝後','缺口朝前','',''),'pc nofit','flex:0 0 820px')}
 <div class="col">${card('<h3>兩種都可以</h3><p>力學上幾乎沒有差別。多數握把可以<b>旋轉後再固定</b>，照自己握得順的方向調。</p>','ok')}${card('<h3>要看的是這三件事</h3>'+ul(['<b>掌根有握把托住</b>、手腕打直','手握的位置在<b>拐桿正上方</b>','握把轉了，<b>底座方向要重新確認</b>']),'')}</div>`,
 '這題很多人問，網路上兩種說法都有。物理治療師楊忠一的說明是：缺口朝前或朝後，力學上幾乎沒有差別，握得順、手腕不折最重要。真正會出事的是底座的方向。如果是握把一邊長一邊短的 T 字握把，把長的那一端放在掌根下面，手比較有地方撐。',
 {src:'參考：楊忠一物理治療師〈缺口向後？向前？四腳手杖哪個對〉；個別產品以說明書為準。'});

/* ================= 02 ================= */
HOOK(2,'前臂拐，<br>是小兒麻痺在用的？','在歐洲，它是最普遍的拐杖。',A.forearm(),'第二章開場。先問觀眾：看到前臂拐你會想到誰？很多人會說小兒麻痺。這一章要翻轉這個印象。');

S(2,'前臂拐的<em>四個優點</em>',
 `${card(im('a11'),'pc nofit','flex:0 0 480px')}
 <div class="g g2 r2">${[
  ['兩個支撐點','手掌握把＋前臂臂環，像多了一段槓桿，<b>比單拐穩</b>'],
  ['手可以放開','臂環掛在前臂上，<b>開門、拿東西、按電梯</b>拐杖不會掉'],
  ['不壓腋下','不像腋下拐會壓迫腋下神經，<b>適合長期使用</b>'],
  ['樓梯、戶外都靈活','比四腳拐輕巧，<b>不平的路面</b>也能用，可單支或雙支']
 ].map(([h,p])=>card(`<h3>${h}</h3><p>${p}</p>`)).join('')}</div>`,
 '前臂拐多了臂環這個支點。最實用的是手可以放開：長輩要開門、拿鑰匙的時候，單拐常常要找地方靠，前臂拐掛在手上就好。');

S(2,'為什麼台灣很少人用？',
 `${card(im('a19'),'pc nofit','flex:0 0 560px')}
 <div class="col tight">
 ${card(`<h3><span class="tag" style="font-size:.6em;vertical-align:.25em;margin-right:.4em">歐洲</span>拐杖的主流</h3><p>不管短期受傷還是長期使用，<b>前臂拐都是最常見的款式</b>。</p>`)}
 ${card(`<h3><span class="tag o" style="font-size:.6em;vertical-align:.25em;margin-right:.4em">美國</span>短期多用腋下拐</h3><p>前臂拐多半是<b>長期行動不便</b>的人在用。台灣臨床上也常見，於是被貼上標籤。</p>`,'','--c:var(--ochre)')}
 ${card(`<h3><span class="tag r" style="font-size:.6em;vertical-align:.25em;margin-right:.4em">刻板印象</span>「那是小兒麻痺在拿的」</h3><p>小兒麻痺世代長年使用前臂拐，長輩怕被當成<b>「殘障」</b>而不願意拿。</p>`,'no')}</div>`,
 '歐洲把前臂拐當成一般的拐杖，所以沒有標籤。台灣因為小兒麻痺世代的印象，長輩會覺得拿了就是殘障。要誠實說：目前沒有找到研究直接比較各國長輩的接受度，這裡講的是使用習慣與文化上的觀察。',
 {src:'歐洲以前臂拐為主、美國以腋下拐為主：見 AAFP 2003 與瑞士巴塞爾大學 2021 年前臂拐研究的描述；台灣部分為臨床觀察。目前沒有找到直接比較各國衰弱長輩「接受度」的研究，此頁屬使用習慣與文化觀察。'});

S(2,'輔具是工具，<em>不是身分</em>',
 `<div class="col">${card(`<h3>可以考慮前臂拐的人</h3>${ul(['拿單拐<b>還是不夠穩</b>，又不想用四腳拐','<b>手腕或握力不足</b>，單拐撐不住','常需要<b>空出手</b>做事、上下樓梯多'])}`,'ok')}
 ${card(`<h3>使用前要知道</h3>${ul(['需要一定的<b>上肢力量</b>','臂環不要太緊，<b>跌倒時手要抽得出來</b>','高度與走法請治療師調整一次'])}`,'no')}</div>
 ${card(im('a20'),'pc nofit','flex:0 0 600px')}`,
 '收尾句：輔具是工具，不是身分。選輔具看的是功能，不是看別人怎麼想。');

/* ================= 03 ================= */
SLIDES.push({c:CH[3].c,cls:'',menu:CH[3].n+'　'+CH[3].t,note:'第三章用猜題開場。先讓觀眾猜，再點任一選項公布。多數人直覺是沒輪子比較穩，研究的方向其實相反，但要講清楚條件。',
 html:`<div class="kick"><b>03</b><i></i>${CH[3].t}</div><h2>猜猜看：哪一個<em>比較安全</em>？</h2>
 <div class="body" style="flex-direction:column"><div class="quizopt" data-reveal>
 ${card(`<div style="height:330px;width:100%">${A.walker()}</div>沒輪子的助行器`,'wrong nofit')}${card(`<div style="height:330px;width:100%">${A.walker({wheels:1})}</div>前面有輪子的助行器`,'right nofit')}</div>
 <div class="card dark ans" style="flex:0 0 130px;cursor:default"><p>對多數「平衡差、但雙腳可以踩地」的長輩，<b>輪式助行器走起來比較穩、比較省力</b>。原因是：<b>不用抬</b>。</p></div></div>`});

S(3,'研究怎麼說：問題出在<em>「抬起來」</em>',
 `<div class="g g3 r2">
 ${card(`<span class="tag">英國 2020</span><p>在長輩家中實測：<b>抬起助行器、沒照指引使用</b>的時候，穩定度明顯下降。</p>`,'','')}
 ${card(`<span class="tag">英國 2023</span><p>過門檻、轉彎時抬起助行器會<b>降低穩定度</b>；減少抬起的設計比較穩。</p>`,'','')}
 ${card(`<span class="tag">美國 1992</span><p>無輪助行器比輪式<b>更耗專注力</b>，邊走邊分心更難。</p>`,'','')}
 ${card(`<span class="tag">文獻回顧 1997</span><p>輪式助行器的<b>步態表現通常較好</b>，值得更廣泛使用。</p>`,'','')}
 ${card(`<span class="tag">巴金森 2003</span><p>無輪助行器讓<b>凍結步態變多</b>；輪式沒有變多，但也沒有改善。</p>`,'','')}
 ${card(`<span class="tag">巴金森 2013</span><p>四輪助行器的步態<b>變異最小</b>，最接近原本的走路方式。</p>`,'','')}</div>`,
 '抬起來的那一瞬間，只剩兩隻腳撐，長輩最不穩。而且每一步都要想：抬、放、走，很花腦力。輪子讓步伐連續，所以比較穩。',
 {src:'PubMed：'+[doi('Thies 2020 BMC Geriatr','10.1186/s12877-020-1450-2'),doi('Thies 2023 BMC Geriatr','10.1186/s12877-023-04443-7'),doi('Wright & Kemp 1992 Phys Ther','10.1093/ptj/72.4.306'),doi('Bohannon 1997','10.2466/pms.1997.85.3f.1185'),doi('Cubo 2003','10.1016/s1353-8020(03)00060-9'),doi('Kegelmeyer 2013 Gait Posture','10.1016/j.gaitpost.2012.10.027')].join('｜')});

S(3,'但是，這三種人<em>先不要換輪子</em>',
 `<div class="col">${card(`<h3>誠實說明證據的限制</h3><p>目前的研究比的是<b>步態、專注力、穩定度</b>，還沒有大型試驗直接證明「輪式的跌倒次數比較少」。</p>`,'tint','flex:.8')}
 <div class="g g3" style="flex:1.2">
 ${card('<h3>腳不能踩</h3><p>手術後醫師說<b>不能承重</b>，要靠雙手撐起全身</p>','no')}
 ${card('<h3>會往前衝</h3><p>步伐越走越快、<b>煞不住</b>的人</p>','no')}
 ${card('<h3>不會控制</h3><p>認知退化，<b>不知道要停、推了就走</b></p>','no')}</div></div>`,
 '要講清楚：輪式比較穩是有條件的。需要整個人撐上去的、會往前衝的、認知不好推了就走的，還是用無輪的，或者請治療師評估。',
 {src:'另有研究提醒：助行器太窄會降低穩定度（'+doi('Thies 2020 Gait Posture','10.1016/j.gaitpost.2020.09.017')+'），選寬度合身的款式。'});

S(3,'加一個<em>托盤</em>，助行器就能端東西',
 `${card(im('a04'),'pc nofit','flex:0 0 580px')}
 <div class="col">${card(ul(['兩手都扶著助行器，<b>水杯、餐盤要怎麼拿？</b>加托盤','<b>搭配輪式助行器</b>：推著走不用抬，湯水不會灑','從廚房到餐桌<b>自己端</b>，就是很好的生活復能']),'ok','flex:1.3')}
 ${card('<p>注意：托盤有<b>承重上限</b>，不能用手壓著當支撐；熱湯加蓋、裝七分滿；托盤會擋住往下看的視線，地面要先淨空。</p>','','flex:.7')}</div>`,
 '職能治療很在意這件事：能走還不夠，要能做事。兩隻手被助行器佔住，東西就拿不了。托盤搭配輪式助行器，長輩可以自己把飯端到餐桌。');

S(3,'已經買了無輪的？<em>換輪管</em>就好',
 `${card(`<span class="tag t pl">3 吋直走輪</span><span class="tag t pr">彈簧煞車腳</span><span class="tag t pl" style="top:calc(50% + 6px)">5 吋直走輪</span><span class="tag t pr" style="top:calc(50% + 6px)">3 吋旋轉輪</span>${im('a21')}`,'pc nofit','flex:0 0 760px')}
 <div class="col tight">
 ${card(`<h3>前腳換輪、後腳換彈簧煞車</h3><p>推的時候後腳滑著走，<b>手一壓下去橡膠墊就著地卡住</b>，最安全的組合。</p>`,'ok','')}
 ${card(`<h3>直走輪還是旋轉輪</h3><p><b>直走輪</b>方向固定、比較穩；<b>旋轉輪</b>好轉彎但比較飄，平衡差的人先選直走。</p>`,'','')}
 ${card(`<h3>3 吋還是 5 吋</h3><p>3 吋適合室內平地；<b>5 吋過門檻、走戶外比較順</b>。</p>`,'','')}</div>`,
 '不用重買。大多數助行器的腳管可以拔下來換成輪管，一組幾百元。常見四種：三吋直走輪、五吋直走輪、三吋旋轉輪，還有裝在後腳的彈簧煞車腳。換完之後高度會變，記得重新量一次手腕橫紋。',
 {src:'換完輪管後高度會改變，要重新調整到手腕橫紋。輪管規格（管徑）要與助行器相符，建議請輔具中心或廠商協助。'});

/* ================= 04 ================= */
HOOK(4,'四個輪子，<br>最好推，也最會跑。','助步車適合「還走得不錯」的長輩。',A.rollator(),'第四章開場。助步車看起來最高級，很多家屬直接買給最不穩的長輩，其實剛好相反。');

S(4,'四輪助步車，<em>身體能力要比較好</em>',
 `<div class="col">${card(`<h3>為什麼相對危險</h3>${ul(['四個輪子都會滾，<b>不能把體重整個壓上去</b>','要<b>握得住、記得用</b>手煞車','上下坡、過門檻、開門都要技巧'])}`,'no','flex:1.1')}
 ${card(`<h3>適合的人</h3><p>平衡與肌力尚可、認知清楚，主要需求是<b>走遠一點、走累可以坐</b>。</p>`,'ok','flex:.7')}</div>
 <div class="col" style="flex:.85">
 ${card(`<p class="small" style="color:var(--ink);">荷蘭全國急診資料</p><h3 style="font-size:54px">每 100 位使用者<br>每年 3.1 人受傷送急診</h3><p>96% 是<b>跌倒</b>，六成<b>骨折</b>，髖部骨折佔四分之一</p>`,'dark','flex:1.2')}
 ${card(`<p>使用者最常反映的困難：<b>下坡 83%、上坡 77%、跨越障礙 77%</b></p>`,'tint','flex:.6;')}</div>`,
 '四個輪子的意思是它隨時會跑。需要把整個人靠上去的長輩，一靠車子就溜走。荷蘭的資料顯示助步車跌倒受傷多半很嚴重。使用者自己覺得最難的是上下坡。',
 {src:'PubMed：'+doi('van Riel 等, Inj Prev 2014','10.1136/injuryprev-2012-040593')+'｜'+doi('Lindemann 等, Aging Clin Exp Res 2016','10.1007/s40520-015-0410-8')});

S(4,'可以坐，但<em>不能坐著被推</em>',
 `<div class="col">${card(`<span class="tag t pl">可以：鎖煞車、靠牆坐</span>${im('a07')}`,'pc nofit','flex:1')}
 ${card(steps(['找<b>平地</b>，車子靠牆、不會滑走','兩邊煞車<b>壓到鎖定</b>','轉身，<b>小腿碰到座椅</b>再慢慢坐']),'ok','flex:0 0 230px')}</div>
 <div class="col">${card(`<span class="tag r pl">不行：坐著被推</span>${im('a08')}`,'pc nofit','flex:1')}
 ${card(ul(['<b>沒有腳踏板</b>：腳拖地，容易被捲到車底','<b>骨架輕、輪子小</b>：載人推行容易卡住翻倒','<b>重心高</b>：過個小坎就翻']),'no','flex:0 0 250px')}</div>`,
 '座椅是給你休息的，不是輪椅。坐之前一定要鎖煞車，很多意外是車子沒鎖、一坐車就滑走。坐著被推更危險：沒有腳踏板，腳會被拖進去。');

S(4,'上下坡怎麼<em>控制速度</em>？',
 `${card(im('a13'),'pc nofit','flex:0 0 540px')}
 <div class="col tight">
 ${card(`<h3><span class="tag r" style="font-size:.6em;vertical-align:.25em;margin-right:.4em">基本</span>手煞車點放</h3><p>下坡像騎腳踏車，<b>輕握煞車</b>慢慢放；身體靠近車子，不要被車拖著走。</p>`,'','')}
 ${card(`<h3><span class="tag r" style="font-size:.6em;vertical-align:.25em;margin-right:.4em">阻力</span>抑速煞車</h3><p>在後輪加上<b>固定阻力</b>，車子變「重」，推才會走，適合容易往前衝的人。</p>`,'','')}
 ${card(`<h3><span class="tag r" style="font-size:.6em;vertical-align:.25em;margin-right:.4em">自動</span>自動抑速・電動輔助</h3><p>速度一快<b>自動加阻力</b>；電動款<b>上坡助力、下坡自動煞車</b>，放手就停。機構多半做在<b>後輪</b>。</p>`,'','')}</div>`,
 '住在坡道多的地方，選助步車要特別看這個功能。抑速煞車是日本很常見的設計，讓輪子有固定阻力。更進階的是自動抑速或電動輔助，下坡會自己煞車。',
 {src:'各品牌名稱不同（抑速煞車、阻力調整、slow-down brake）。選購時請實際在坡道上試推。'});

/* ================= 05 ================= */
HOOK(5,'站起來的時候，<br>手該撐哪裡？','助行器的握把，對坐著的人來說太高了。',A.walker({R:1}),'第五章開場。先請觀眾想：你從椅子上站起來，手會放哪裡？撐助行器，還是撐椅子扶手？');

S(5,'站起來：<em>撐椅子扶手</em>，不是撐助行器',
 `${card(duo('a06','容易往後倒：撐助行器','比較好：撐椅子扶手','r','t'),'pc nofit','flex:0 0 860px')}
 <div class="col">${card('<h3>坐著撐助行器</h3><p>握把是配合「站著」調的，坐著時<b>相對太高</b>：手肘抬高、身體沒辦法前傾，一用力<b>重心留在後面，容易往後倒</b>。</p>','no')}${card('<h3>撐椅子扶手、身體前傾</h3><p>屁股往前坐、腳往後收、<b>鼻子超過腳尖</b>，往下撐起來，站穩了再扶助行器。</p>','ok')}</div>`,
 '人要站起來，重心要先從屁股移到腳上，所以頭要往前、鼻子超過腳尖。助行器的握把是照站姿調的，坐著的時候它相對太高，就算是往下壓，手肘也被迫抬高，身體前傾不了，重心留在後面，很容易又坐回去或往後倒。更不能用拉的，助行器會被拉翻。所以先撐椅子扶手站起來，站穩了再換手扶助行器。');

S(5,'R 型助行器：<em>兩段握把</em>',
 `${card(im('a24'),'pc nofit','flex:0 0 680px')}
 <div class="col">${card(`<h3>坐到站</h3>${steps(['雙手撐<b>低握把</b>，身體前傾','站起來、站穩','一手一手換到<b>高握把</b>再走'])}`,'ok','')}
 ${card(`<h3>站到坐</h3><p>退到<b>小腿碰到椅子</b>，手換回低握把，慢慢坐下，不要用跌的。</p>`,'tint','flex:.55;')}</div>`,
 'R 型助行器在側邊多了一段比較低的握把，高度接近椅子扶手。坐著的時候撐低的，站穩了再換高的。它一樣屬於長照給付的助行器項目。',
 {src:'沒有 R 型助行器時：雙手撐椅子扶手或床面站起來，站穩後再扶助行器，不要拉著助行器起身。'});

/* ================= 06 ================= */
HOOK(6,'雨傘，<br>可以當拐杖嗎？','一般雨傘不行。專用的「拐杖傘」要看四個條件。',A.umbrella(),'第六章開場。很多長輩不想拿拐杖，出門就帶一把長傘撐著走。先講為什麼一般雨傘不行。');

S(6,'一般雨傘<em>不能</em>當拐杖',
 `${card(im('a25'),'pc nofit','flex:0 0 560px')}
 <div class="g g2 r2">${[
  ['傘尖會滑','金屬或塑膠尖頭，<b>磁磚、濕地一撐就滑</b>'],
  ['高度不能調','太長太短都只能將就'],
  ['傘骨不耐壓','中棒細，<b>一用力就彎</b>'],
  ['下雨就沒拐杖','傘一打開，<b>手上的支撐就不見了</b>']
 ].map(([h,p])=>card(`<h3>${h}</h3><p>${p}</p>`,'no')).join('')}</div>`,
 '一般雨傘的設計是擋雨，不是承重。最諷刺的是：下雨天地最滑、最需要拐杖的時候，傘一打開，拐杖就沒了。');

S(6,'好的<em>拐杖傘</em>，要有四個條件',
 `${card(im('a10'),'pc nofit','flex:0 0 560px')}
 <div class="g g2 r2">${[
  ['高度可以調','握把一樣對齊<b>手腕橫紋</b>'],
  ['底部是橡膠止滑頭','和拐杖一樣的<b>腳墊</b>，磨平可以換'],
  ['傘和杖可以分開','下雨時<b>一手拄拐杖、一手撐傘</b>，行動不受影響'],
  ['握把是承重握把','有標示<b>耐重</b>，握把是拐杖握把，不是傘勾']
 ].map(([h,p],i)=>card(`<span class="tag">${i+1}</span><h3>${h}</h3><p>${p}</p>`)).join('')}</div>`,
 '第三點最重要：傘和杖要能分開。裡面抽出來是一支真的拐杖，外面是傘。這樣下雨也有拐杖可以用，就像圖上這樣一手拐杖一手傘。買之前看有沒有耐重標示。',
 {src:'延伸閱讀：物理治療師楊忠一《行動輔具怎麼選怎麼用》也提醒，雨傘加拐杖頭強度不足，建議選可抽出拐杖的專業拐杖傘。'});

S(6,'挑拐杖，看<em>這五點</em>',
 `<div class="col" style="flex:1.15">${card(steps(['<b>高度</b>：可調，握把對齊手腕橫紋','<b>握把</b>：整個手掌貼合，手腕不下折','<b>腳墊</b>：橡膠、紋路清楚，<b>磨平就換</b>','<b>材質與鎖扣</b>：拿得動最重要，彈扣要卡緊不鬆動','<b>試走</b>：買之前實際走幾步、轉個身']),'','')}</div>
 <div class="col" style="flex:.85">${card(`<span class="tag t pl">新的</span><span class="tag r pr">磨平了</span>${im('a26')}`,'pc nofit','')}
 ${card('<p>腳墊是<b>消耗品</b>，就像輪胎的胎紋。一組幾十元，輔具行就能換。</p>','tint','flex:0 0 150px')}</div>`,
 '拐杖是最便宜的輔具，但也是最常買錯的。最容易忽略的是腳墊，磨平了就像輪胎沒胎紋，回家可以把拐杖翻過來看一下。');

/* ================= 07 ================= */
HOOK(7,'走累了，可以<br>坐上去讓人推嗎？','新型「助步車輪椅」可以；一般助步車、一般輪椅，各有各的危險。',A.hybrid(),'第七章開場。長輩外出最常見的狀況：走一段就累了。家屬的做法有兩種，坐上助步車被推，或是乾脆推輪椅當助步車。兩種都有問題。');

S(7,'助步車輪椅：<em>把兩種優點合在一起</em>',
 `${card(im('a14'),'pc nofit','flex:0 0 700px')}
 <div class="col">${card(`<h3>比一般助步車多了什麼</h3>${ul(['<b>腳踏板</b>：坐著被推時腳有地方放','<b>強化骨架</b>與較大的輪子，能承受載人推行','<b>靠背與推把</b>：照顧者從後面推，有煞車'])}`,'ok','')}
 ${card('<p>想走就自己推著走，累了就坐下讓家人推。注意：比較重，<b>切換模式時一定先鎖煞車</b>，買之前確認耐重與是否符合補助品項。</p>','tint','flex:.6;')}</div>`,
 '一般助步車不能載人推，原因前面講過：沒腳踏板、骨架輕。新型的助步車輪椅把這些補上。對走一段要休息一段的長輩很實用，可以延長外出的距離，也保留自己走的機會。');

S(7,'把一般輪椅<em>當助步車推</em>，危險在哪',
 `${card(im('a09'),'pc nofit','flex:0 0 700px')}
 <div class="col">${card(ul(['輪椅的<b>推把在後輪後上方</b>，人一往下壓，後輪變成支點','<b>前輪翹起來</b>，整台往後翻，人跟著跌','握把高度不能調，身高不合就彎腰']),'no','flex:1.2;')}
 ${card('<h3>「前面坐個人或放重物壓住」？</h3><p>推的人本來就不穩，還要多推一個人的重量；重物會滑落、煞車也不順手。<b>反而更危險</b>。</p>','dark','flex:1;')}</div>`,
 '常見畫面：阿公推著空輪椅在走。輪椅設計是人坐在上面重心才對，空車時往下壓推把，前輪會翹。有人說那就讓阿嬤坐在前面壓著，那等於不穩的人在推另一個人，更危險。請選對的輔具。');

/* ================= 08 ================= */
S(8,'一張圖<em>選輔具</em>',
 `<div class="g" style="grid-template-columns:repeat(5,1fr)">${[
  ['有點不穩<br>單側膝髖痛','單拐',A.cane()],
  ['單拐不夠穩<br>手腕沒力','前臂拐<br>四腳拐',A.forearm()],
  ['兩手都要撐<br>雙腳可踩地','輪式助行器',A.walker({wheels:1})],
  ['想走遠<br>會用煞車','助步車',A.rollator()],
  ['走一段<br>要坐一段','助步車輪椅',A.hybrid()]
 ].map(([q,a,s])=>card(`<p style="font-weight:700;text-align:center">${q}</p><div style="flex:0 0 250px;min-height:0">${s}</div><h3 style="text-align:center;font-size:36px">${a}</h3>`,'','padding:18px 14px')).join('')}</div>`,
 '把今天的內容濃縮成一張圖。由左到右是需要的支撐越來越多。腳不能踩地、需要大量承重的，用無輪助行器。這只是方向，實際還是要評估。',
 {menu:'08　總整理',src:'腳不能承重或會往前衝：選無輪助行器。坐到站困難：選 R 型。以上為大方向，仍需專業評估。'});

S(8,'長照 <em>輔具補助</em>',
 `<div class="col" style="flex:1.3"><table>
 <tr><th>碼別</th><th>項目</th><th>給付上限</th><th>年限</th></tr>
 <tr><td><b>EB01</b></td><td>單支拐杖（不鏽鋼）</td><td>1,000 元</td><td>5 年</td></tr>
 <tr><td><b>EB02</b></td><td>單支拐杖（鋁製）</td><td>500 元</td><td>3 年</td></tr>
 <tr><td><b>EB03</b></td><td>助行器（含 R 型）</td><td>800 元</td><td>3 年</td></tr>
 <tr><td><b>EB04</b></td><td>帶輪型助步車（可租賃）</td><td>3,000 元</td><td>3 年</td></tr></table>
 ${card('<p><b>115 年 7 月起額度分兩組、擇一申請：</b>第一組 3 年 4 萬元（全部品項）；第二組 3 年 6 萬元（智慧科技輔具租賃，加上拐杖、助行器）。<b>助步車只在第一組</b>。</p>','tint','flex:1;padding:14px 26px')}</div>
 <div class="col" style="flex:.7">${card(steps(['打 <b>1966</b> 申請長照','照管專員到家評估','<b>先核定、再購買</b>']),'ok','')}
 ${card('<p>不確定買哪一種？各縣市<b>輔具資源中心</b>可以免費諮詢、試用，很多還有二手輔具。</p>','tint','flex:.6;')}</div>`,
 '最後提醒補助。重點是先申請、核定之後再買，先買再申請不會過。115 年 7 月開始額度分成兩組，選了三年內不能換，助步車只有第一組有，申請前先問清楚。不確定的話找輔具中心，可以試用。',
 {src:'額度為給付上限，依身分別有部分負擔；組別、品項、金額與年限以衛福部最新公告為準（115.7.22 問答集）。更多品項：mattsue1003.github.io/long-term-care-assistive-devices-database'});

S(8,'今天的<em>七個重點</em>',
 `<div class="g g4 r2">${[
  '握把高度對齊<b>手腕橫紋</b>，拐杖拿<b>好腳那一手</b>',
  '前臂拐是工具，<b>不是身分標籤</b>',
  '雙腳能踩地，<b>輪式助行器</b>通常更穩更省力',
  '助步車會跑，<b>坐之前先鎖煞車</b>，不能坐著被推',
  '站起來<b>鼻子過腳尖</b>，R 型助行器撐低握把',
  '一般雨傘不能當拐杖，拐杖傘要<b>傘杖可分開</b>',
  '走一段坐一段，選<b>助步車輪椅</b>，不要推空輪椅'
 ].map((t,i)=>card(`<span class="tag" style="background:${CH[i+1].c}">${CH[i+1].n}</span><p>${t}</p>`,'',`--c:${CH[i+1].c};`)).join('')}
 ${card('<h3>選輔具之前</h3><p>先找治療師或輔具中心評估</p>','dark','')}</div>`,
 '七句話帶過。結尾呼籲：輔具選對了是幫手，選錯了是絆腳石，買之前先問專業人員。');

S(8,'參考資料',
 `<div class="card nofit" style="flex:1;font-size:19px;line-height:1.36;cursor:default;display:grid;grid-template-columns:1fr 1fr;gap:4px 44px;align-content:space-evenly">${[
  ['Bradley SM, Hernandez CR. Geriatric assistive devices. Am Fam Physician 2011.',null,'PMID 21842786'],
  ['Ajemian S 等. Cane-assisted gait biomechanics and electromyography after total hip arthroplasty. Arch Phys Med Rehabil 2004.','10.1016/j.apmr.2004.04.037'],
  ['Reeves ND 等. Influence of light handrail use on the biomechanics of stair negotiation in old age. Gait Posture 2008.','10.1016/j.gaitpost.2008.01.014'],
  ['Hamel KA, Cavanagh PR. Stair performance in people aged 75 and older. J Am Geriatr Soc 2004.','10.1111/j.1532-5415.2004.52162.x'],
  ['Thies SB 等. Are older people putting themselves at risk when using their walking frames? BMC Geriatr 2020.','10.1186/s12877-020-1450-2'],
  ['Thies SB 等. Evaluation of a novel biomechanics-informed walking frame. BMC Geriatr 2023.','10.1186/s12877-023-04443-7'],
  ['Thies SB 等. Effects of walking frame height and width on walking stability. Gait Posture 2020.','10.1016/j.gaitpost.2020.09.017'],
  ['Wright DL, Kemp TL. Attentional demands of ambulation with walking devices. Phys Ther 1992.','10.1093/ptj/72.4.306'],
  ['Bohannon RW. Gait performance with wheeled and standard walkers. Percept Mot Skills 1997.','10.2466/pms.1997.85.3f.1185'],
  ['Cubo E 等. Wheeled and standard walkers in Parkinson\'s disease patients with gait freezing. Parkinsonism Relat Disord 2003.','10.1016/s1353-8020(03)00060-9'],
  ['Kegelmeyer DA 等. Assistive devices alter gait patterns in Parkinson disease. Gait Posture 2013.','10.1016/j.gaitpost.2012.10.027'],
  ['van Riel KMM 等. Four-wheeled walker related injuries in older adults in the Netherlands. Inj Prev 2014.','10.1136/injuryprev-2012-040593'],
  ['Lindemann U 等. Problems of older persons using a wheeled walker. Aging Clin Exp Res 2016.','10.1007/s40520-015-0410-8'],
  ['Golembiewski C 等. Effects of a positional feedback device on rollator walker use. Assist Technol 2021.','10.1080/10400435.2019.1637380'],
  ['Stevens JA 等. Fall injuries associated with walkers and canes in older adults. J Am Geriatr Soc 2009.','10.1111/j.1532-5415.2009.02365.x'],
  ['衛生福利部. 長期照顧服務申請及給付辦法：115 年 7 月 1 日起輔具及居家無障礙環境改善服務規定問答集（115.7.22 版）.',null,'mohw.gov.tw']
 ].map(([t,d,x])=>`<div>${t}　${d?`<a href="https://doi.org/${d}" target="_blank" rel="noopener" style="color:var(--c)">doi.org/${d}</a>`:x}</div>`).join('')}
 <div class="small" style="grid-column:1/3;font-size:19px">文獻資料取自 PubMed。講解插圖以 AI（ChatGPT）生成後人工檢查，僅為示意，實際輔具外型依產品而異；輔具小圖示為自行繪製。</div></div>`,
 '不用念。錄影時可以停一秒帶過，說「研究出處都放在這一頁」。');

SLIDES.push({c:CH[0].c,cls:'cover',menu:'結尾',note:'結尾：謝謝收看。如果家裡長輩正在用輔具，回去看一下握把高度、腳墊有沒有磨平。有問題歡迎留言。',
 html:`<div class="kick" style="color:var(--rose)"><b>謝謝收看</b><i style="background:var(--rose)"></i></div>
 <h1 style="font-size:104px">輔具選對了是<em>幫手</em>，<br>選錯了是<em style="color:var(--rose)">絆腳石</em>。</h1>
 <div class="sub">回家先看兩件事：握把高度對不對、腳墊有沒有磨平。</div>
 <div class="lineup" style="opacity:.9">${lineup.map(([n,s])=>`<div>${s}</div>`).join('')}</div>
 <div class="sign"><span>愛迪樂｜鍾孟修 職能治療師</span><small>衛教內容不能取代個別評估</small></div>`});
