/* 輔具示意圖：全部用 SVG 程式繪製，側視或 3/4 視角，行走方向朝右 */
const INK='#2b2722', TUBE='#d5dbe0', TUBE2='#eef1f3', DARK='#33383d', RUB='#4a4f55';
function tubes(list){ // list: [d, w, color]
  let a='',b='';
  for(const [d,w=9,c=TUBE] of list){
    a+=`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w+4.5}" stroke-linecap="round" stroke-linejoin="round"/>`;
    b+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  return a+b;
}
const grip=(d,w=15)=>`<path d="${d}" fill="none" stroke="${DARK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const tip=(x,y)=>`<rect x="${x-10}" y="${y-13}" width="20" height="17" rx="5" fill="${RUB}" stroke="${INK}" stroke-width="2"/>`;
const wheel=(x,y,r,c='#fff')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${RUB}" stroke="${INK}" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="${r*0.52}" fill="${c}" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${Math.max(2.5,r*0.14)}" fill="${INK}"/>`;
const ground=(x1=20,x2=280,y=392)=>`<path d="M${x1} ${y} L${x2} ${y}" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" opacity=".35"/>`;
const svg=(inner,vb='0 0 300 400',cls='')=>`<svg class="art ${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
const lab=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-size="${o.s||17}" font-weight="${o.w||700}" fill="${o.c||INK}" text-anchor="${o.a||'middle'}" font-family="'Noto Sans TC',sans-serif">${t}</text>`;
const arrow=(x1,y1,x2,y2,c='#b9545f',w=5)=>{const a=Math.atan2(y2-y1,x2-x1),h=13;
  return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2} L${x2-h*Math.cos(a-0.5)} ${y2-h*Math.sin(a-0.5)} M${x2} ${y2} L${x2-h*Math.cos(a+0.5)} ${y2-h*Math.sin(a+0.5)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;};

const A={};
A.caneG=(flip=false)=>{ // 單拐（鵝頸）
  const g=tubes([["M150 372 L150 150 Q150 122 168 108 Q183 97 183 86",9]])+grip("M190 80 L116 80")+tip(150,386);
  return flip?`<g transform="translate(300 0) scale(-1 1)">${g}</g>`:g;
};
A.cane=()=>svg(ground()+A.caneG());
A.quadG=(big=false)=>{
  const s=big?1.45:1, x=k=>150+k*s;
  return tubes([[`M${x(-20)} 320 L${x(-32)} 378`,7,'#bcc5cc'],[`M${x(20)} 320 L${x(32)} 378`,7,'#bcc5cc'],
    ["M150 320 L150 150 Q150 122 168 108 Q183 97 183 86",9],
    [`M${x(-38)} 322 L${x(38)} 322`,8],[`M${x(-38)} 322 L${x(-52)} 384`,7],[`M${x(38)} 322 L${x(52)} 384`,7]])
    +grip("M190 80 L116 80")+tip(x(-52),388)+tip(x(52),388)+`<g opacity=".8">${tip(x(-32),380)}${tip(x(32),380)}</g>`;
};
A.quad=()=>svg(ground()+A.quadG());
A.forearm=()=>svg(ground()+tubes([["M166 372 L158 182",9],["M158 182 L138 74",9]])
  +grip("M158 182 L214 176")+`<path d="M158 44 Q118 40 120 68 Q123 94 160 90" fill="none" stroke="${DARK}" stroke-width="12" stroke-linecap="round"/>`+tip(167,386));
A.walkerG=(o={})=>{
  const dx=42,dy=-24, far='#bcc5cc';
  const side=(ox,oy,c)=>{
    if(o.R) return [[`M${215+ox} ${(o.wheels?352:376)+oy} L${205+ox} ${108+oy} L${150+ox} ${108+oy} L${141+ox} ${204+oy} L${86+ox} ${204+oy} L${72+ox} ${376+oy}`,9,c],[`M${209+ox} ${285+oy} L${78+ox} ${285+oy}`,7,c]];
    return [[`M${215+ox} ${(o.wheels?352:376)+oy} L${205+ox} ${130+oy} L${105+ox} ${130+oy} L${88+ox} ${376+oy}`,9,c],[`M${209+ox} ${262+oy} L${96+ox} ${262+oy}`,7,c]];
  };
  let s=tubes([...side(dx,dy,far),[`M${206} ${o.R?140:156} L${206+dx} ${(o.R?140:156)+dy}`,7,far],[`M208 222 L${208+dx} ${222+dy}`,7,far],...side(0,0,TUBE)]);
  if(o.R){ s+=grip("M196 108 L160 108")+grip("M132 204 L96 204")+grip(`M${196+dx} ${108+dy} L${160+dx} ${108+dy}`,13); }
  else s+=grip("M190 130 L122 130")+grip(`M${190+dx} ${130+dy} L${122+dx} ${130+dy}`,13);
  const rx=o.R?72:88;
  if(o.wheels){ s+=wheel(215+dx,362+dy,o.big?26:19)+wheel(215,362,o.big?26:19);
    s+= o.brake? `<rect x="${rx-13}" y="372" width="26" height="18" rx="4" fill="#b9545f" stroke="${INK}" stroke-width="2"/><rect x="${rx-13+dx}" y="${372+dy}" width="26" height="18" rx="4" fill="#b9545f" stroke="${INK}" stroke-width="2"/>` : tip(rx+dx,388+dy)+tip(rx,388); }
  else s+=tip(215+dx,388+dy)+tip(rx+dx,388+dy)+tip(215,388)+tip(rx,388);
  if(o.tray){ s+=`<path d="M98 120 L212 120 L256 94 L142 94 Z" fill="#e9d3a6" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M98 120 L212 120 L212 128 L98 128 Z" fill="#cdb27c" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M150 104 L150 78 L176 78 L176 104 Z" fill="#fff" stroke="${INK}" stroke-width="3"/><ellipse cx="163" cy="78" rx="13" ry="4" fill="#9cc3e0" stroke="${INK}" stroke-width="2.5"/>
    <ellipse cx="212" cy="104" rx="24" ry="7" fill="#fff" stroke="${INK}" stroke-width="3"/>`; }
  return s;
};
A.walker=(o={})=>svg(ground()+A.walkerG(o));
A.rollatorG=(o={})=>{
  let s=`<g opacity=".75">${wheel(110,350,24,'#ddd')}${wheel(232,350,24,'#ddd')}</g>`;
  s+=tubes([["M94 362 L132 222 L160 222",9],["M218 362 L160 222",9],["M146 226 L122 112",9],["M132 222 L196 222",8]]);
  s+=`<path d="M122 236 L200 236 L190 300 L132 300 Z" fill="#e7e1d3" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M128 256 L196 256 M130 276 L193 276" stroke="${INK}" stroke-width="1.5" opacity=".4"/>`;
  s+=`<rect x="112" y="210" width="98" height="18" rx="8" fill="${DARK}" stroke="${INK}" stroke-width="2"/>`; // 座椅
  s+=`<path d="M124 150 Q170 138 176 150" fill="none" stroke="${DARK}" stroke-width="9" stroke-linecap="round"/>`; // 靠背帶
  s+=grip("M124 110 L84 104")+`<path d="M112 120 L82 122 Q72 122 74 114" fill="none" stroke="#b9545f" stroke-width="5" stroke-linecap="round"/><path d="M112 121 Q118 180 100 330" fill="none" stroke="${INK}" stroke-width="1.6" opacity=".6"/>`;
  s+=wheel(94,362,26)+wheel(218,362,26);
  if(o.drag) s+=`<circle cx="94" cy="362" r="34" fill="none" stroke="#b9545f" stroke-width="4" stroke-dasharray="7 6"/>`;
  return s;
};
A.rollator=(o)=>svg(ground()+A.rollatorG(o));
A.hybrid=()=>svg(ground()+`<g opacity=".75">${wheel(104,346,30,'#ddd')}${wheel(226,354,20,'#ddd')}</g>`
  +tubes([["M88 358 L118 226 L196 226",9],["M214 366 L196 226",9],["M118 226 L100 112",9],["M196 236 L236 338",8]])
  +`<path d="M106 216 L92 118 L104 116 L120 214 Z" fill="#3b64a0" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`
  +`<rect x="108" y="214" width="96" height="18" rx="8" fill="${DARK}" stroke="${INK}" stroke-width="2"/>`
  +grip("M100 110 L66 104")+`<path d="M92 120 L64 121 Q55 121 57 113" fill="none" stroke="#b9545f" stroke-width="5" stroke-linecap="round"/>`
  +tubes([["M122 176 L176 176",7]])+grip("M150 176 L182 176",11)
  +`<path d="M222 340 L268 340 L268 350 L222 350 Z" fill="${DARK}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`
  +wheel(88,358,32)+wheel(214,366,22));
A.umbrella=(open=false)=>{
  if(open) return svg(`<path d="M30 190 Q150 20 270 190 Q240 172 210 190 Q180 172 150 190 Q120 172 90 190 Q60 172 30 190 Z" fill="#6e4f9e" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M150 58 L150 330 Q150 356 128 356 Q110 356 110 338" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M150 44 L150 62" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`);
  return svg(ground()+tubes([["M150 372 L150 112",8]])
    +`<path d="M150 150 Q178 200 166 262 Q160 310 150 338 Q140 310 134 262 Q122 200 150 150 Z" fill="#6e4f9e" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M150 152 L150 336 M141 190 Q146 260 147 322 M159 190 Q154 260 153 322" stroke="${INK}" stroke-width="1.5" opacity=".45" fill="none"/>`
    +grip("M184 100 Q150 84 116 100")+tip(150,386));
};
// 人物：側視，關節座標
A.person=(p,c='#3b64a0',skin='#f1d3b8')=>{
  const L=(a,b,w,col)=>`<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="${INK}" stroke-width="${w+4}" stroke-linecap="round"/><path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  let s='';
  if(p.knee2) s+=L(p.hip,p.knee2,17,'#55606b')+L(p.knee2,p.foot2,15,'#55606b')+`<path d="M${p.foot2[0]-6} ${p.foot2[1]+4} l26 0" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
  s+=L(p.hip,p.knee,18,'#6b7682')+L(p.knee,p.foot,16,'#6b7682')+`<path d="M${p.foot[0]-6} ${p.foot[1]+4} l28 0" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>`;
  s+=L(p.sh,p.hip,30,c);
  s+=`<circle cx="${p.head[0]}" cy="${p.head[1]}" r="20" fill="${skin}" stroke="${INK}" stroke-width="3"/><path d="M${p.head[0]-19} ${p.head[1]-6} Q${p.head[0]-4} ${p.head[1]-30} ${p.head[0]+17} ${p.head[1]-10}" fill="#d9d9d9" stroke="${INK}" stroke-width="3"/>`;
  if(p.elbow) s+=L(p.sh,p.elbow,13,c)+L(p.elbow,p.hand,12,skin);
  return s;
};
A.chair=(x,y,w=110)=>`<path d="M${x} ${y-110} L${x} ${y+120} M${x} ${y} L${x+w} ${y} L${x+w} ${y+120}" fill="none" stroke="#9c7720" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
// 輪椅（側視），tilt 角度
A.wheelchairG=(tilt=0)=>`<g transform="rotate(${-tilt} 150 386)">`
  +tubes([["M118 250 L238 250",9],["M118 250 L106 140 L78 134",9],["M238 250 L262 340",8],["M118 250 L150 326",8],["M236 250 L258 300",7]])
  +`<rect x="112" y="238" width="128" height="16" rx="7" fill="${DARK}" stroke="${INK}" stroke-width="2"/><path d="M104 232 L96 146 L108 144 L118 232 Z" fill="${DARK}" stroke="${INK}" stroke-width="2"/>`
  +`<path d="M250 344 L290 344" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`
  +grip("M100 138 L74 132",13)
  +`<circle cx="150" cy="326" r="60" fill="none" stroke="${RUB}" stroke-width="10"/><circle cx="150" cy="326" r="60" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="150" cy="326" r="52" fill="none" stroke="#aab3bb" stroke-width="3"/><circle cx="150" cy="326" r="7" fill="${INK}"/><path d="M150 266 L150 386 M90 326 L210 326 M108 284 L192 368 M108 368 L192 284" stroke="${INK}" stroke-width="1.5" opacity=".45"/>`
  +wheel(262,368,18)+`</g>`;
