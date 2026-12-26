/* Busque Torres · Mascotes 2027 · cenas vetoriais sob demanda.
   Natal existente preservado ate 25/12/2026.
   Nao carrega a biblioteca inteira; constroi apenas 1 SVG a cada acesso. */
(()=>{"use strict";
const TODAY=(()=>{const d=new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());const part=k=>d.find(x=>x.type===k).value;return part("year")+"-"+part("month")+"-"+part("day")})();
let PREVIEW=window.BT_MASCOTES_PREVIEW||null;
if(!PREVIEW&&TODAY<"2026-12-26")return;
const stage=document.getElementById("bt-natal");if(!stage)return;
const THEMES=["café","chimarrão","sorvete","melancia","bola","presente","livro","violão","flores","coração","estrela","guarda-chuva","pipa","balão","câmera","bicicleta","skate","prancha","coco","pizza","pipoca","chapéu","óculos","medalha","folha","concha","barco","tambor","lua","peixe","farol","castelo de areia","caiaque","pesca","mergulho","piquenique","borboletas","jardinagem","balonismo","corrida","patins","basquete","tênis","cinema","pintura","música","chocolate quente","tricô","fotografia","aventura","mar","pôr do sol","arco-íris","amigos","passeio","praça","sanfona","festa","cachoeira","livraria","conchas na praia","bodyboard","caranguejo","frisbee","girassóis","joaninhas","estrelas do céu","robô","carrinhos","origami","quebra-cabeça","futebol","boliche","musculação","peteca","maracas","flauta","chá","panquecas","cupcakes","patinete","jogo de tabuleiro","desenho","acampamento","dança","coração de flores","skate na praia","aventura na lagoa","artesanato","passeio ao farol"];
const ICONS=["☕","🧉","🍦","🍉","⚽","🎁","📖","🎸","🌷","♥","★","☂","🪁","🎈","📷","🚲","🛹","🏄","🥥","🍕","🍿","👒","🕶","🏅","🍃","🐚","⛵","🥁","☾","🐟","⚓","🏖","🛶","🐟","🐬","🧺","🦋","🌱","🎈","🏃","⛸","🏀","🎾","🎬","🎨","♫","☕","🧶","📸","✦","🌊","☀","🌈","♥","🚶","🌳","♫","🎉","💧","📚","🐚","🏄","🦀","🥏","🌻","🐞","★","🤖","🚗","✧","🧩","⚽","🎳","🏋","🏸","♫","♫","🍵","🥞","🧁","🛴","🎲","✎","⛺","♫","♥","🛹","⛵","✂","⚓"];
const EVENTS={
reveillon:["Feliz 2027!","celebration","✦"],"navegantes":["Homenagem ao mar","sea","⛵"],"carnaval":["Viva o Carnaval!","celebration","✦"],"mulher":["Dia Internacional da Mulher","flowers","✿"],"pascoa":["Feliz Páscoa!","flowers","●"],"povos-indigenas":["Respeito aos povos originários","nature","❧"],"balonismo":["Torres nas alturas!","sea","◉"],"trabalhador":["Feliz Dia do Trabalhador!","city","★"],"maes":["Feliz Dia das Mães!","flowers","♥"],"torres":["Parabéns, Torres!","sea","★"],"meio-ambiente":["Cuidar é preservar","nature","❧"],"namorados":["Feliz Dia dos Namorados!","flowers","♥"],"sao-joao":["Viva São João!","celebration","✦"],"amigo":["Feliz Dia do Amigo!","nature","♥"],"pais":["Feliz Dia dos Pais!","city","★"],"folclore":["Viva o folclore brasileiro!","nature","♫"],"independencia":["7 de Setembro","nature","★"],"farroupilha":["Viva a tradição gaúcha!","nature","❧"],"primavera":["Bem-vinda, primavera!","flowers","✿"],"criancas":["Feliz Dia das Crianças!","celebration","★"],"halloween":["Diversão de arrepiar!","celebration","☾"],"consciencia-negra":["Respeito, história e igualdade","city","✦"],"black-friday":["Confira as novidades!","city","★"],"natal-2027":["Feliz Natal!","celebration","★"],"reveillon-2028":["Feliz 2028!","celebration","✦"]
};
const SEASONS=["sea","sea","flowers","nature","flowers","city","city","nature","nature","flowers","city","celebration"];
const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;", "'":"&apos;"}[c]));
const svgNS="http://www.w3.org/2000/svg";
// Scenes remain a single lightweight inline SVG. Every animation finishes, with no timers or looping.
const DURATION=2.85;
const palettes={
 sea:["#153c65","#5399b5","#a2e6ef","#f1d9ad"],
 nature:["#163d36","#538b65","#b1d7a6","#90ba86"],
 flowers:["#53394e","#997597","#efd3dd","#c1dba3"],
 city:["#12354f","#447a99","#b4dbe5","#b4c4cf"],
 celebration:["#071831","#162e57","#485d91","#dec5a2"]
};
function backdrop(kind){const c=palettes[kind]||palettes.sea;return 'linear-gradient(180deg,'+c[0]+' 0%,'+c[1]+' 66%,'+c[2]+' 100%)'}
function artDefs(kind){
 return '<defs>'+
 '<linearGradient id="btFur" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#e0ab71"/><stop offset="1" stop-color="#8e5836"/></linearGradient>'+
 '<linearGradient id="btFace" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="#efbd85"/><stop offset="1" stop-color="#b8794e"/></linearGradient>'+
 '<linearGradient id="btSeal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b5cbd0"/><stop offset=".5" stop-color="#7c9da9"/><stop offset="1" stop-color="#385c6c"/></linearGradient>'+
 '<linearGradient id="btSealFace" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="#d5e0df"/><stop offset="1" stop-color="#8daeb7"/></linearGradient>'+
 '<linearGradient id="btMuzzle" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f4e4ca"/><stop offset="1" stop-color="#cdb89c"/></linearGradient>'+
 '<radialGradient id="btGlow"><stop stop-color="#f8d986" stop-opacity=".23"/><stop offset="1" stop-color="#f8d986" stop-opacity="0"/></radialGradient>'+
 '</defs>';
}
function fireworks(x,y,color,delay,scale){
 const rays=Array.from({length:12},(_,i)=>{
  const a=i*Math.PI/6,r=i%2?29:42;
  return '<path d="M'+(Math.cos(a)*13).toFixed(1)+' '+(Math.sin(a)*13).toFixed(1)+'L'+(Math.cos(a)*r).toFixed(1)+' '+(Math.sin(a)*r).toFixed(1)+'" stroke="'+color+'" stroke-width="'+(i%2?2:3)+'" stroke-linecap="round"/><circle cx="'+(Math.cos(a)*(r+7)).toFixed(1)+'" cy="'+(Math.sin(a)*(r+7)).toFixed(1)+'" r="2" fill="'+color+'"/>';
 }).join("");
 return '<g transform="translate('+x+' '+y+') scale('+scale+')"><g opacity=".35">'+rays+'</g><g opacity="0">'+rays+'<animate attributeName="opacity" values="0;1;.65;0" keyTimes="0;.2;.55;1" dur="1.1s" begin="'+delay+'s" fill="freeze"/><animateTransform attributeName="transform" type="scale" values=".15;1.1;1.3" keyTimes="0;.4;1" dur="1.1s" begin="'+delay+'s" fill="freeze"/></g></g>';
}
function scenery(kind,variant){
 const c=palettes[kind]||palettes.sea, night=kind==="celebration";
 let s=artDefs(kind)+'<ellipse cx="300" cy="197" rx="180" ry="165" fill="url(#btGlow)"/>';
 if(night){
  s+='<g fill="#ffe4a3" opacity=".8">'+Array.from({length:22},(_,i)=>'<circle cx="'+(28+(i*83)%545)+'" cy="'+(28+(i*43)%215)+'" r="'+(i%3===0?1.9:1)+'"/>').join("")+'</g>';
  s+=fireworks(100,112,"#ffd279",.12+variant*.06,1)+fireworks(500,122,"#aee6f2",.58+variant*.08,.9)+fireworks(455,58,"#efb0b2",1.1,.53);
  s+='<path d="M0 253 Q140 242 220 259T430 252T600 246" stroke="#f5d08c" stroke-opacity=".34" fill="none" stroke-width="2"/>';
 }else{
  s+='<g opacity=".36" fill="#f7f3d6"><circle cx="491" cy="92" r="29"/><path d="M45 109q20-22 42 0q24-20 44 0zM430 132q21-23 42 0q20-17 40 0z"/></g>';
  if(kind==="sea")s+='<path d="M-12 242 Q90 225 190 242T390 241T612 234M-12 258 Q110 243 220 258T440 253T612 252" stroke="#d7f5e9" stroke-opacity=".48" fill="none" stroke-width="3"/>';
  else if(kind==="city")s+='<g fill="#cde2ea" opacity=".22"><path d="M8 247v-79h35v-27h45v106h34v-61h36v61zM450 247v-85h43v-22h56v107h36v-56h22v56z"/></g>';
  else s+='<path d="M0 260Q80 202 165 260M435 260Q525 202 600 260" fill="none" stroke="#e1edc1" stroke-width="4" opacity=".43"/>';
 }
 return s+'<ellipse cx="300" cy="284" rx="127" ry="15" fill="#142331" opacity=".25"/>';
}
function eye(cx,cy,rx,ry,delay){
 return '<g transform="translate('+cx+' '+cy+')"><g><ellipse rx="'+rx+'" ry="'+ry+'" fill="#272529"/><ellipse cx="'+(-rx*.24)+'" cy="'+(-ry*.36)+'" rx="'+(rx*.28)+'" ry="'+(ry*.22)+'" fill="#fff"/><animateTransform attributeName="transform" type="scale" values="1 1;1 1;1 .1;1 1;1 1" keyTimes="0;.54;.58;.62;1" dur="2.85s" begin="'+delay+'s" fill="freeze"/></g></g>';
}
function body(animal,variant){
 const cap=animal==="capi";
 const wiggle=(values,dur)=>'<animateTransform attributeName="transform" type="rotate" values="'+values+'" keyTimes="0;.2;.42;.64;.84;1" calcMode="spline" keySplines=".25 .1 .5 1;.25 .1 .5 1;.25 .1 .5 1;.25 .1 .5 1;.25 .1 .5 1" dur="'+dur+'s" fill="freeze"/>';
 if(cap)return '<g stroke="#68442d" stroke-width="2.4" stroke-linejoin="round">'+
 '<ellipse cx="-14" cy="41" rx="75" ry="58" fill="url(#btFur)"/><ellipse cx="-32" cy="81" rx="26" ry="14" fill="#91613e"/><ellipse cx="34" cy="83" rx="25" ry="13" fill="#9c633c"/>'+
 '<path d="M-55 28Q-63 0-46-25Q-34-62-4-64Q28-75 49-44Q63-41 78-22Q91-5 77 12Q55 30 24 35Q-26 45-55 28Z" fill="url(#btFace)"/>'+
 '<ellipse cx="-32" cy="-58" rx="13" ry="16" fill="#a36c46"/><ellipse cx="-30" cy="-58" rx="6" ry="8" stroke="none" fill="#e2a58b"/><ellipse cx="21" cy="-65" rx="12" ry="14" fill="#b47950"/>'+
 '<path d="M45-21Q73-27 79-13Q82 7 62 16Q46 25 31 15" fill="#b57858" stroke="none"/>'+
 '<ellipse cx="64" cy="-12" rx="9" ry="6.5" fill="#554039" stroke="none"/><path d="M63-6q-1 11-12 13" fill="none" stroke="#544036" stroke-linecap="round"/>'+
 '<path d="M28 12q12 15 26 4" stroke="#65402e" stroke-width="3" fill="none" stroke-linecap="round"/>'+
 '<path d="M38 18v10q7 3 13-2v-10" fill="#fff5db" stroke-width="1.2"/>'+
 '<ellipse cx="-18" cy="-8" rx="9" ry="5" fill="#d99482" stroke="none" opacity=".7"/>'+
 eye(-3,-30,7.8,10,0)+eye(37,-31,6,8,.04)+
 '<path d="M-13 3q7-5 11-3M-11 8q7-4 12-2M22 3q5-5 10-4" stroke="#8a5b40" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>'+
 '<g transform="translate(-60 29)"><g><path d="M0-5Q-38-30-37-49Q-33-58-23-55Q-12-52 2-18Q13-3 0-5Z" fill="url(#btFur)"/>'+wiggle(variant%2?"0;-28;4;-22;3;0":"0;-18;9;-24;0;0",2.3)+'</g></g></g>';
 return '<g stroke="#365663" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+
 '<path d="M-19 42Q-43 42-67 65Q-92 83-105 71Q-115 64-98 56Q-116 56-112 44Q-108 33-82 38Q-57 44-40 24Z" fill="url(#btSeal)"/>'+
 '<path d="M-46 37Q-40 9-29-10Q-15-26 13-14Q46 9 67 42Q93 63 76 82Q58 98 13 90Q-43 85-46 37Z" fill="url(#btSeal)"/>'+
 '<path d="M5 25Q19 23 41 43Q60 65 46 79Q13 87-5 66Q-14 46 5 25Z" fill="#d1ded8" stroke="none"/>'+
 '<path d="M-37-5Q-65-25-64-53Q-61-85-31-94Q-3-103 25-87Q48-72 54-48Q61-20 37-5Q4 19-37-5Z" fill="url(#btSealFace)"/>'+
 '<ellipse cx="-48" cy="-70" rx="8" ry="10" fill="#7397a4"/><ellipse cx="-48" cy="-70" rx="4" ry="5" fill="#aec9c8" stroke="none"/>'+
 '<g fill="url(#btMuzzle)" stroke="none"><ellipse cx="22" cy="-31" rx="23" ry="17"/><ellipse cx="48" cy="-31" rx="20" ry="15"/></g>'+
 '<path d="M37-44Q30-50 23-43Q24-33 35-30Q44-33 46-43Q42-48 37-44Z" fill="#263c47" stroke="none"/>'+
 '<path d="M34-30q-1 12-13 12M34-30q8 10 18 6" stroke="#365663" stroke-width="2" fill="none"/>'+
 '<path d="M14-17Q34 5 50-19Q36-7 14-17Z" fill="#5b3640" stroke="none"/>'+
 eye(-12,-58,7.5,10,0)+eye(35,-62,6.7,9,.04)+
 '<g stroke="#58727a" stroke-width="1.65"><path d="M16-30l-32-8m32 13l-34 1m34 5l-28 9m66-26l24-13m-24 18l27-4m-27 9l23 7" fill="none"/></g>'+
 '<g transform="translate(39 45)"><g><path d="M0-8Q36-34 49-44Q63-47 62-31Q52 1 17 17Z" fill="url(#btSeal)"/>'+wiggle(variant%2?"0;-26;5;-21;5;0":"0;-34;0;-25;4;0",2.3)+'</g></g></g>';
}
function mainSVG(kind,caption,animal,index,accent,symbol,variant,year){
 const v=(variant||0)%5, night=kind==="celebration";
 const brand='<text x="300" y="22" text-anchor="middle" fill="#fff4d4" font-family="Arial,sans-serif" font-size="12" font-weight="800" letter-spacing="2.5">BUSQUE <tspan fill="#f3bd5b">TORRES</tspan></text>';
 const label=caption.length>35?20:caption.length>25?25:caption.length>18?31:42;
 const title='<text x="300" y="66" text-anchor="middle" fill="#fff7e6" stroke="'+(night?"#102241":"#153b50")+'" stroke-width="1" paint-order="stroke" font-family="Arial,sans-serif" font-size="'+label+'" font-weight="900">'+escape(caption)+'</text>';
 const prop=night?'':'<g transform="translate(425 199)"><circle r="32" fill="#f8f2dc" stroke="#ffd18a" stroke-width="3"/><text y="11" text-anchor="middle" font-family="Arial,sans-serif" font-size="30" fill="#315d6c">'+escape(symbol)+'</text></g>';
 const poses=["0;-5;4;-3;0","0;7;-4;4;0","0;-8;5;-4;0","0;6;-6;3;0","0;-6;7;-3;0"];
 const x=animal==="capi"?292:310;
 const move='<g transform="translate('+x+' 192)"><g><animateTransform attributeName="transform" type="translate" values="'+(v%2?-120:120)+' 12;0 0;0 -13;0 0;0 0" keyTimes="0;.27;.48;.72;1" calcMode="spline" keySplines=".14 .7 .24 1;.25 .1 .45 1;.45 0 .7 .6;.3 .2 .5 1" dur="'+DURATION+'s" fill="freeze"/><g><animateTransform attributeName="transform" type="rotate" values="'+poses[v]+'" keyTimes="0;.27;.48;.72;1" calcMode="spline" keySplines=".25 .1 .5 1;.25 .1 .5 1;.25 .1 .5 1;.25 .1 .5 1" dur="'+DURATION+'s" fill="freeze"/><g transform="scale(1.05)">'+body(animal,v)+'</g></g></g></g>';
 const sub=night?'<text x="300" y="304" text-anchor="middle" fill="#ffe8ae" font-family="Arial,sans-serif" font-size="14" font-weight="700">Que venha um ano incrível!</text>':'';
 return '<svg xmlns="'+svgNS+'" viewBox="0 0 600 350" role="img" aria-label="'+escape(animal+" · "+caption)+'">'+scenery(kind,v)+brand+title+prop+move+sub+'</svg>';
}
function localCalendar(date){
 const a=[["2026-12-26","2027-01-01","reveillon"],["2027-01-30","2027-02-02","navegantes"],["2027-02-03","2027-02-09","carnaval"],["2027-03-05","2027-03-08","mulher"],["2027-03-21","2027-03-28","pascoa"],["2027-04-17","2027-04-19","povos-indigenas"],["2027-04-21","2027-04-25","balonismo"],["2027-05-01","2027-05-01","trabalhador"],["2027-05-03","2027-05-09","maes"],["2027-05-17","2027-05-21","torres"],["2027-06-05","2027-06-05","meio-ambiente"],["2027-06-06","2027-06-12","namorados"],["2027-06-18","2027-06-24","sao-joao"],["2027-07-20","2027-07-20","amigo"],["2027-08-02","2027-08-08","pais"],["2027-08-22","2027-08-22","folclore"],["2027-09-07","2027-09-07","independencia"],["2027-09-13","2027-09-20","farroupilha"],["2027-09-21","2027-09-23","primavera"],["2027-10-05","2027-10-12","criancas"],["2027-10-29","2027-10-31","halloween"],["2027-11-20","2027-11-20","consciencia-negra"],["2027-11-26","2027-11-26","black-friday"],["2027-12-01","2027-12-25","natal-2027"],["2027-12-26","2028-01-01","reveillon-2028"]];
 const matching=a.filter(x=>date>=x[0]&&date<=x[1]);return matching.length?matching[matching.length-1][2]:null;
}
function choose(list,key){
 let queue=[],last=null;
 try{
   const saved=JSON.parse(localStorage.getItem(key)||"null");
   if(Array.isArray(saved))queue=saved;
   else if(saved){queue=saved.queue;last=saved.last}
 }catch{}
 if(!Array.isArray(queue)||!queue.length||queue.some(x=>!Number.isInteger(x)||x<0||x>=list.length)){
 queue=Array.from({length:list.length},(_,i)=>i);
 for(let i=queue.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}
   if(queue.length>1&&queue[0]===last){
     const next=1+Math.floor(Math.random()*(queue.length-1));
     [queue[0],queue[next]]=[queue[next],queue[0]];
   }
 }
 const pos=queue.shift();try{localStorage.setItem(key,JSON.stringify({queue,last:pos}))}catch{}
 return list[pos];
}
function normalSet(day){
 const year=Number(day.slice(0,4)),month=Number(day.slice(5,7)),date=Number(day.slice(8,10));
 const ordinal=Math.floor((Date.UTC(year,month-1,date)-Date.UTC(year,0,1))/86400000);
 const m=month-1,block=Math.floor(ordinal/30),within=ordinal%30;
 // Oito cenas por acesso: quatro de cada animal, renovacao mensal.
 const result=[];
 for(const animal of ["capi","lobo"])for(let i=0;i<4;i++){
   const id=(m*37+within*4+i*9+block*7)%450;
   result.push({animal,id,variant:id%5,theme:Math.floor(id/5)%90});
 }
 return result;
}
function render(campaign){
 const event=campaign&&EVENTS[campaign]||null;
 const pool=event?Array.from({length:8},(_,i)=>({animal:i<4?"capi":"lobo",variant:i%4,theme:i})):normalSet(TODAY);
 const choice=PREVIEW?((campaign&&EVENTS[campaign])?{animal:PREVIEW.animal==="lobo"?"lobo":"capi",variant:Math.max(0,Math.min(3,Number(PREVIEW.variant)||0)),theme:0}:{animal:PREVIEW.animal==="lobo"?"lobo":"capi",id:Math.max(0,Math.min(449,Number(PREVIEW.id)||0)),variant:Math.max(0,Math.min(449,Number(PREVIEW.id)||0))%5,theme:Math.floor(Math.max(0,Math.min(449,Number(PREVIEW.id)||0))/5)}):choose(pool,"bt-mascotes-ciclo:"+TODAY+":"+(campaign||"normal"));
 let kind,caption,symbol;
 if(event){[caption,kind,symbol]=event}
 else {const month=PREVIEW?Math.max(1,Math.min(12,Number(PREVIEW.month)||1)):Number(TODAY.slice(5,7));kind=SEASONS[month-1];caption=THEMES[choice.theme];symbol=ICONS[choice.theme]}
 const art=mainSVG(kind,caption,choice.animal,choice.theme,null,symbol,choice.variant);
 stage.hidden=false;
 document.body.classList.add("bt-natal");
 stage.setAttribute("aria-label",choice.animal==="capi"?"Animação da capivara do Busque Torres":"Animação do lobo-marinho do Busque Torres");
 stage.innerHTML='<div class="bt-dynamic-mascot" style="position:absolute;inset:0;width:100%;height:100%">'+art+'</div><button type="button" class="bt-replay" aria-label="Reproduzir animação">↻ Animar</button>';
 stage.style.cssText="position:absolute;inset:0;overflow:hidden;background:"+backdrop(kind)+";";
 const svg=stage.querySelector("svg");
 svg.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;";
 stage.querySelector(".bt-replay").addEventListener("click",()=>{try{svg.setCurrentTime(0);svg.unpauseAnimations()}catch{}});
 const reduce=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
 if(reduce){svg.pauseAnimations();svg.setCurrentTime(DURATION)}
}
async function findCampaign(){
 // Calendario em cache curto: a agenda pode ser alterada pelo administrador.
 let items=null;const key="bt-mascotes-campanhas-cache-v2";
 try{const c=JSON.parse(sessionStorage.getItem(key)||"null");if(c&&c.day===TODAY&&Date.now()-c.at<3600000)items=c.rows}catch{}
 if(!items&&typeof BusqueAPI!=="undefined"){
   try{items=await Promise.race([BusqueAPI.select("mascotes_campanhas","select=inicio,fim,ativa,prioridade,diretorio&ativa=eq.true&inicio=lte."+TODAY+"&fim=gte."+TODAY),new Promise((_,reject)=>setTimeout(()=>reject(Error("calendar timeout")),1800))]);try{sessionStorage.setItem(key,JSON.stringify({at:Date.now(),day:TODAY,rows:items}))}catch{}}catch{items=null}
 }
 if(Array.isArray(items)){
 const valid=items.filter(x=>x.ativa&&x.inicio<=TODAY&&x.fim>=TODAY&&EVENTS[x.diretorio]);valid.sort((a,b)=>Number(b.prioridade)-Number(a.prioridade));if(valid.length)return valid[0].diretorio;
 }
 if(Array.isArray(items))return null;
 return localCalendar(TODAY);
}
if(PREVIEW){window.BT_MASCOTES_RENDER=config=>{PREVIEW=config||{};render(PREVIEW.campaign||null)};render(PREVIEW.campaign||null)}else {
 let initial=localCalendar(TODAY);
 try{const c=JSON.parse(sessionStorage.getItem("bt-mascotes-campanhas-cache-v2")||"null");if(c&&c.day===TODAY&&Date.now()-c.at<3600000&&Array.isArray(c.rows)){const a=c.rows.filter(x=>x.ativa&&x.inicio<=TODAY&&x.fim>=TODAY&&EVENTS[x.diretorio]).sort((x,y)=>Number(y.prioridade)-Number(x.prioridade));initial=a.length?a[0].diretorio:null;}}catch{}
 render(initial);
 findCampaign().then(c=>{if(c!==initial)render(c)}).catch(()=>{});
}
})();