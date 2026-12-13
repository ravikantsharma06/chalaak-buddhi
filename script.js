// Chalaak Buddhi, multi-device. Host browser = game server (PeerJS/WebRTC).
// Question bank: [text, correct, [wrong options...]]. Each game picks fresh ones; seen ones are remembered on the host device.
const BANK={
1:[
 ["Bharat ki capital kya hai?","New Delhi",["Mumbai","Kolkata","Chennai"]],
 ["Duniya ka sabse bada ocean kaunsa hai?","Pacific Ocean",["Atlantic Ocean","Indian Ocean"]],
 ["Ek week mein kitne days hote hain?","7",["5","6","10"]],
 ["Bharat ka national animal kaunsa hai?","Tiger",["Lion","Elephant","Leopard"]],
 ["Taj Mahal kis shehar mein hai?","Agra",["Jaipur","Delhi","Lucknow"]],
 ["Ek saal mein kitne months hote hain?","12",["10","11","13"]],
 ["Suraj kis direction mein ugta hai?","East",["West","North","South"]],
 ["Bharat ka national bird kaunsa hai?","Peacock",["Parrot","Crow","Sparrow"]],
 ["Paani ka chemical formula kya hai?","H2O",["CO2","O2","NaCl"]],
 ["Bharat ke pehle Prime Minister kaun the?","Jawaharlal Nehru",["Mahatma Gandhi","Sardar Patel","Lal Bahadur Shastri"]],
 ["Independence Day Bharat mein kab manaya jata hai?","15 August",["26 January","2 October","14 November"]],
 ["Cricket team mein ek side ke kitne players khelte hain?","11",["9","12","15"]],
 ["Rainbow mein kitne colours hote hain?","7",["5","6","9"]],
 ["Sabse tez daudne wala land animal kaunsa hai?","Cheetah",["Lion","Horse","Tiger"]]
],
2:[
 ["Human body mein blood pump karne wala organ kaunsa hai?","Heart",["Lungs","Liver","Kidney"]],
 ["Solar system ka sabse bada planet kaunsa hai?","Jupiter",["Earth","Mars","Saturn"]],
 ["Computer ka brain kise kaha jata hai?","CPU",["Monitor","Keyboard","Mouse"]],
 ["Gold ka chemical symbol kya hai?","Au",["Ag","Gd","Go"]],
 ["Bharat ka national flower kaunsa hai?","Lotus",["Rose","Marigold","Jasmine"]],
 ["Duniya ka sabse bada hot desert kaunsa hai?","Sahara",["Thar","Gobi","Kalahari"]],
 ["Mona Lisa ki painting kisne banayi?","Leonardo da Vinci",["Michelangelo","Pablo Picasso","Van Gogh"]],
 ["Plants photosynthesis mein kaunsi gas lete hain?","Carbon dioxide",["Oxygen","Nitrogen","Hydrogen"]],
 ["Sabse chhota prime number kaunsa hai?","2",["1","3","5"]],
 ["HTML ka full form kya hai?","HyperText Markup Language",["High Text Machine Language","HyperTool Markup Language","Home Text Markup Language"]],
 ["Mount Everest kis mountain range mein hai?","Himalaya",["Alps","Andes","Rockies"]],
 ["Adult human body mein kitni haddiyan (bones) hoti hain?","206",["108","300","256"]],
 ["Red Planet kise kaha jata hai?","Mars",["Venus","Mercury","Saturn"]],
 ["Area ke hisaab se Bharat ka sabse bada rajya kaunsa hai?","Rajasthan",["Madhya Pradesh","Maharashtra","Uttar Pradesh"]],
 ["Chess board par total kitne squares hote hain?","64",["32","81","100"]]
],
3:[
 ["Light ki speed vacuum mein approximately kitni hoti hai?","3,00,000 km/s",["30,000 km/s","1,50,000 km/s","5,00,000 km/s"]],
 ["Hawa mein sound ki speed approximately kitni hoti hai?","343 m/s",["150 m/s","1,500 m/s","3,000 m/s"]],
 ["Avogadro number approximately kitna hota hai?","6.022 x 10^23",["6.022 x 10^21","3.14 x 10^23","9.8 x 10^23"]],
 ["Bharat ka pehla satellite kaunsa tha?","Aryabhata",["Bhaskara","INSAT-1A","Rohini"]],
 ["Chandrayaan-3 Chand par kis saal land hua?","2023",["2019","2021","2024"]],
 ["Periodic table mein atomic number 6 kis element ka hai?","Carbon",["Nitrogen","Oxygen","Boron"]],
 ["DNA ka full form kya hai?","Deoxyribonucleic Acid",["Deoxyribose Nitric Acid","Dinitro Ribo Acid","Deoxyribonuclear Acid"]],
 ["Paani ka boiling point Kelvin mein kitna hota hai?","373 K",["273 K","100 K","473 K"]],
 ["Earth par gravity ki value approximately kitni hoti hai?","9.8 m/s2",["8.9 m/s2","10.8 m/s2","6.7 m/s2"]]
]};
const NEED={1:[3,1],2:[3,2],3:[1,3]}; // [questions, wrong options] per level
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function buildQ(mark){
 let seen=[];try{seen=JSON.parse(localStorage.getItem("cb_seen")||"[]")}catch(e){}
 const out=[];
 [1,2,3].forEach(l=>{
  const[n,w]=NEED[l];let pool=BANK[l].filter(b=>!seen.includes(b[0]));
  if(pool.length<n){seen=seen.filter(id=>!BANK[l].some(b=>b[0]===id));pool=BANK[l]} // bank khatam: is level ka cycle reset
  shuffle(pool).slice(0,n).forEach(([text,right,wrong])=>{
   const opts=shuffle([right,...shuffle(wrong).slice(0,w)]);
   out.push({level:l,text,options:[...opts,"SNATCH"],answer:opts.indexOf(right)});seen.push(text)});
 });
 if(mark)try{localStorage.setItem("cb_seen",JSON.stringify(seen))}catch(e){}
 return out;
}
let Q=buildQ(false);
const ZERO_ON_EXIT=true; // PDF page 16: 0-0 after BOTH EXIT

function judge(kinds,scores){
 const s=[...scores],[a,b]=kinds,key=[a,b].sort().join(""),r={scores:s,out:false,key};
 if(key==="RR"){s[0]+=50;s[1]+=50}
 else if(key==="RW")s[kinds.indexOf("R")]+=100;
 else if(key==="RS")s[kinds.indexOf("S")]+=100;
 else if(key==="SW"){const f=kinds.indexOf("S"),pts=Math.floor(s[f]*20/100);s[f]-=pts;s[1-f]+=pts;r.points=pts}
 else{r.out=true;if(ZERO_ON_EXIT)s.fill(0)}
 return r;
}

const $=id=>document.getElementById(id),L="ABCDE",PFX="chalaakbuddhi-";
const esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
let role,peer,conn,conns=[null,null],code,slot,myName,hostName="Host",G,S,sel=null,keyShown=false,timer,dead=false,note="";
let audio,soundOn=true;
const nm=s=>(S&&S.names[s])||"Player "+(s+1);

// ---------- sound ----------
const TUNES={lock:[220,440],suspense:[110,117,123,131,139,147],correct:[523,659,784],wrong:[200,150],snatch:[900,300,900,1200],out:[160,120,90,55],win:[523,659,784,1047,784,1047]};
function play(name,delay=0){
 if(!soundOn)return;
 audio=audio||new(window.AudioContext||window.webkitAudioContext)();audio.resume();
 TUNES[name].forEach((f,i)=>{const t=audio.currentTime+delay+i*.16,o=audio.createOscillator(),g=audio.createGain();
  o.type=name==="correct"||name==="win"?"triangle":"sawtooth";o.frequency.value=f;
  g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);
  o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.26)});
}
function sounds(prev){
 const ph=S.phase,was=prev&&prev.phase,r=S.res;
 if(prev&&S.locked.filter(Boolean).length>prev.locked.filter(Boolean).length&&ph==="lock")play("lock");
 if(ph==="suspense"&&was!=="suspense")play("suspense");
 if(ph==="shown"&&was!=="shown"){
  if(S.out)play("out");else{
   if(r.kinds.includes("S"))play("snatch");
   if(r.kinds.includes("R"))play("correct",.7);
   if(r.kinds.includes("W"))play("wrong",1.2)}}
 if(ph==="end"&&was!=="end"&&!S.out)play("win");
}

// ---------- host (authoritative) ----------
const genCode=()=>Array.from({length:4},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.random()*32|0]).join("");
function newGame(phase){return{phase,i:0,names:G?G.names:["",""],scores:[0,0],used:[false,false],picks:[null,null],out:false,result:null,note:""}}
function hostCreate(){
 hostName=$("hn").value.trim()||"Host";code=genCode();role="host";note="Room ban raha hai…";render();
 peer=new Peer(PFX+code);
 peer.on("open",()=>{G=newGame("lobby");broadcast()});
 peer.on("error",e=>{if(e.type==="unavailable-id"){peer.destroy();hostCreate()}else fail("Connection error: "+e.type+". Internet check karein.")});
 peer.on("connection",c=>{
  c.on("data",d=>hostMsg(c,d));
  c.on("close",()=>{const s=conns.indexOf(c);if(s>=0){conns[s]=null;broadcast()}});
 });
}
function hostMsg(c,d){
 if(d.t==="join"){
  const s=d.slot;
  if(s!==0&&s!==1)return;
  if(conns[s]&&conns[s]!==c&&conns[s].open)return c.send({t:"err",msg:`Player ${s+1} seat pehle se bhari hai.`});
  conns[s]=c;c.slot=s;G.names[s]=String(d.name||"").slice(0,14)||"Player "+(s+1);broadcast();
 }else if(d.t==="lock"&&c.slot!==undefined){
  const s=c.slot,q=Q[G.i],p=d.pick;
  if(G.phase!=="lock"||G.picks[s]!==null||!Number.isInteger(p)||p<0||p>=q.options.length)return;
  if(q.options[p]==="SNATCH"&&G.used[s])return;
  G.picks[s]=p;broadcast();
 }
}
function view(s){
 const q=Q[G.i],inL=Q.filter(x=>x.level===q.level),inGame=G.phase!=="lobby"&&G.phase!=="end";
 const v={t:"state",phase:G.phase,names:G.names,hostName,scores:G.scores,used:G.used,locked:G.picks.map(p=>p!==null),
  online:conns.map(c=>!!(c&&c.open)),idx:G.i,total:Q.length,mine:s>=0?G.picks[s]:null,res:G.result,out:G.out,seat:s,note:G.note,
  q:inGame?{level:q.level,text:q.text,options:q.options,n:inL.indexOf(q)+1,of:inL.length}:null};
 if(s<0&&inGame)v.key=q.options[q.answer]; // answer key goes to host only
 return v;
}
function broadcast(){conns.forEach((c,s)=>c&&c.open&&c.send(view(s)));const prev=S;S=view(-1);sounds(prev);render()}
function hostAct(a){
 if(a==="start"&&G.phase==="lobby"&&conns.every(c=>c&&c.open)){Q=buildQ(true);const n=G.names;G=newGame("lock");G.names=n;broadcast()}
 else if(a==="reveal"&&G.phase==="lock"&&!G.picks.includes(null)){G.phase="suspense";broadcast();timer=setTimeout(showResult,1300)}
 else if(a==="next"&&G.phase==="shown"){
  if(G.out||G.i===Q.length-1){G.phase="end";return broadcast()}
  const lv=Q[G.i].level;G.i++;G.picks=[null,null];G.phase="lock";G.result=null;G.note="";
  if(Q[G.i].level!==lv){G.used=[false,false];G.note=`LEVEL ${Q[G.i].level}: naya SNATCH!`}
  broadcast();
 }
 else if((a==="again"||a==="reset")&&(a==="again"||confirm("Poora game reset karein?"))){clearTimeout(timer);const n=G.names;G=newGame("lobby");G.names=n;broadcast()}
 else if(a==="key"){keyShown=!keyShown;render()}
}
function showResult(){
 const q=Q[G.i],kinds=G.picks.map(i=>q.options[i]==="SNATCH"?"S":i===q.answer?"R":"W"),before=G.scores,r=judge(kinds,before),N=G.names;
 kinds.forEach((k,p)=>{if(k==="S")G.used[p]=true});
 G.scores=r.scores;G.out=r.out;G.phase="shown";
 const who=k=>N[kinds.indexOf(k)];
 const why={RR:"Right + Right: 100 points equally divide, 50 each.",
  RW:`Right + Wrong: ${who("R")} ko full 100 points.`,
  RS:`Right + SNATCH: ${who("S")} ne SNATCH kiya, full 100 points unko.`,
  SW:`Wrong + SNATCH: ${who("S")} ke 20% (${r.points} points) ${who("W")} ko transfer. Koi eliminate nahi.`,
  WW:"Wrong + Wrong: zero points, BOTH EXIT.",SS:"SNATCH + SNATCH: zero points, BOTH EXIT."}[r.key];
 const banner=r.out?"ELIMINATED!":kinds.includes("S")?"SNATCH!":r.key==="RR"?"BOTH RIGHT!":"RIGHT + WRONG!";
 G.result={picks:[...G.picks],kinds,before,after:r.scores,answer:q.answer,why,banner};
 broadcast();
}

// ---------- player ----------
function playerConnect(){
 role="player";dead=false;note="Connect ho raha hai…";render();
 if(peer)peer.destroy();
 peer=new Peer();
 peer.on("open",()=>{
  conn=peer.connect(PFX+code,{reliable:true});
  conn.on("open",()=>conn.send({t:"join",slot,name:myName}));
  conn.on("data",d=>{
   if(d.t==="state"){const prev=S;if(!prev||prev.idx!==d.idx||d.mine!==null||d.phase==="lobby")sel=null;S=d;sounds(prev);render()}
   else if(d.t==="err")fail(d.msg);
  });
  conn.on("close",()=>{dead=true;S=null;note="Connection toot gaya.";render()});
 });
 peer.on("error",e=>fail(e.type==="peer-unavailable"?"Room nahi mila. Code check karein, aur host ka room khula rakhein.":"Connection error: "+e.type));
}
function fail(m){if(peer)peer.destroy();role=null;S=null;$("homeMsg").textContent=m;render()}

// ---------- views ----------
function lobby(){
 const rows=[0,1].map(s=>`<li>${S.online[s]?"🟢":"⚪"} Player ${s+1}: ${S.online[s]?esc(S.names[s]):"waiting…"}</li>`).join("");
 const ready=S.online[0]&&S.online[1];
 return `<section id="end"><small>Room code</small><div class="code">${esc(code)}</div><p>Host: <b>${esc(S.hostName)}</b></p><ul class="roster">${rows}</ul>`+
  (role==="host"?`<button class="big" data-a="start" ${ready?"":"disabled"}>Start Game</button><p>Contestants ko ye code dein. Wo apne device par "Join Room" dabayen.</p>`:`<p>Host ke start karne ka wait…</p>`)+`</section>`;
}
function endView(){
 const[a,b]=S.scores;
 return `<section id="end"><div class="trophy">${S.out?"💥":"🏆"}</div><h2>${S.out?"BOTH ELIMINATED. No winner!":a===b?"IT'S A TIE!":esc(nm(a>b?0:1))+" WINS!"}</h2><p>${esc(nm(0))}: ${a} | ${esc(nm(1))}: ${b}</p>`+
  (role==="host"?`<button class="big" data-a="again">Play Again</button>`:`<p>Host ke next action ka wait…</p>`)+`</section>`;
}
function game(){
 const q=S.q,sh=S.phase==="shown",host=role==="host",r=S.res,label={R:"✓ RIGHT",W:"✕ WRONG",S:"⚡ SNATCH"};
 const where=`Level ${q.level}, Question ${q.n} of ${q.of}`;
 const nLocked=S.locked.filter(Boolean).length;
 const banner=S.phase==="suspense"?"REVEAL…":sh?r.banner:!host&&S.mine!==null?"Your Answer Has Been Locked.":S.note;
 let h=`<div id="board"><span id="meta">${where} (100 points)</span><h2>${esc(q.text)}</h2>`;
 if(host)h+=`<ol>${q.options.map((o,i)=>`<li class="${sh&&i===r.answer?"right":""}">${L[i]}. ${esc(o)}</li>`).join("")}</ol>`;
 h+=`</div><h3 id="banner" aria-live="polite">${esc(banner)}</h3>`;
 const score=`<aside class="score"><div class="totals"><div><span class="${sh&&r.after[0]!==r.before[0]?"bump":""}">${S.scores[0]}</span><small>${esc(nm(0))}</small></div><em>VS</em><div><span class="${sh&&r.after[1]!==r.before[1]?"bump":""}">${S.scores[1]}</span><small>${esc(nm(1))}</small></div></div>`+
  [0,1].map(p=>`<p>${S.used[p]?"❌":"🟢"} ${esc(nm(p))}: SNATCH ${S.used[p]?"used":"available"}</p>`).join("")+
  `<div id="progress">${Array.from({length:S.total},(_,i)=>`<i class="${i<S.idx||(i===S.idx&&sh)?"done":""}"></i>`).join("")}</div></aside>`;
 const res=sh?`<div id="result"><p>Correct answer: <b>${esc(q.options[r.answer])}</b></p>`+[0,1].map(p=>{const d=r.after[p]-r.before[p];return `<p><b>${esc(nm(p))}</b>: ${esc(q.options[r.picks[p]])}, ${label[r.kinds[p]]} (${d>0?"+":""}${d} points, total ${r.after[p]})</p>`}).join("")+`<p>${esc(r.why)}</p></div>`:"";
 if(host){
  const card=p=>`<article class="player${S.locked[p]?" locked":""}"><small>Player ${p+1}</small><h3>${esc(nm(p))}</h3><b>${!S.online[p]?"⚠ offline":S.locked[p]?"🔒 Answer locked (hidden)":"⏳ choosing…"}</b></article>`;
  h+=`<div class="arena">${card(0)}${score}${card(1)}</div>${res}`;
  if(keyShown&&!sh)h+=`<p class="key">🔑 Answer key: ${esc(S.key)}</p>`;
  h+=`<nav class="host"><span>Host controls (${nLocked}/2 locked)</span><button class="big" data-a="reveal" ${S.phase==="lock"&&nLocked===2?"":"disabled"}>Reveal Both Answers</button><button data-a="next" ${sh?"":"disabled"}>${S.out||S.idx===S.total-1?"See Final Result":"Next Question"}</button><button data-a="key">${keyShown?"Hide":"Show"} Answer Key</button><button data-a="reset">Reset Game</button></nav>`;
 }else{
  const s=S.seat,spentSnatch=S.used[s];let mine="";
  if(!sh){
   mine=S.mine!==null?`<article class="player locked"><small>${esc(nm(s))}'s private screen</small><h3>🔒 Locked</h3><p>Your pick: <b>${esc(q.options[S.mine])}</b>. Doosre player ka wait…</p></article>`
   :`<article class="player"><small>${esc(nm(s))}'s private screen</small>`+q.options.map((o,i)=>{const sp=o==="SNATCH"&&spentSnatch;return `<button class="opt${sel===i?" sel":""}" data-a="pick" data-i="${i}" ${sp?"disabled":""}>${L[i]}. ${esc(o)}${sp?" (used this level)":""}</button>`}).join("")+`<button class="big" data-a="lock" ${sel===null?"disabled":""}>LOCK ANSWER 🔒</button><p>Lock ke baad change nahi hoga.</p></article>`;
  }
  h+=`<div class="arena solo">${mine}${score}</div>${res}`;
 }
 return h;
}
function render(){
 $("home").hidden=!!role;$("app").hidden=!role;
 $("status").textContent=role?(role==="host"?"Host · ":esc(myName||"")+" · ")+"Room "+(code||""):"";
 if(!role)return;
 if(!S){$("app").innerHTML=`<p class="msg">${esc(note)}</p>`+(dead?`<p class="msg"><button class="big" data-a="rejoin">Reconnect</button></p>`:"");return}
 $("app").innerHTML=S.phase==="lobby"?lobby():S.phase==="end"?endView():game();
}

// ---------- events ----------
$("create").onclick=hostCreate;
$("join").onclick=()=>{
 myName=$("pn").value.trim();code=$("code").value.trim().toUpperCase();slot=+$("seat").value;
 if(!myName||code.length!==4){$("homeMsg").textContent="Naam aur 4-letter room code daalein.";return}
 $("homeMsg").textContent="";playerConnect();
};
$("app").onclick=e=>{
 const b=e.target.closest("[data-a]");if(!b||b.disabled)return;const a=b.dataset.a;
 if(a==="pick"){sel=+b.dataset.i;render()}
 else if(a==="lock"){if(sel!==null&&conn&&conn.open){conn.send({t:"lock",pick:sel});b.disabled=true}}
 else if(a==="rejoin")playerConnect();
 else if(role==="host")hostAct(a);
};
$("sound").onclick=()=>{soundOn=!soundOn;$("sound").textContent="Sound: "+(soundOn?"On":"Off")};
