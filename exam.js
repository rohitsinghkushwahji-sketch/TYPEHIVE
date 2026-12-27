/* TypeHive: Government Exam Preparation. Rules badalni hon to sirf EXAMS badlein. */
(function(){
var EXAMS={
chsl:{n:"SSC CHSL LDC/JSA",min:10,en:35,hi:30,err:7,bs:1,rule:"Speed 5 keys = 1 shabd. Galti limit: UR 7%, anya category 10% (field badlein)."},
ntpc:{n:"Railway NTPC",min:10,en:30,hi:25,bs:0,rule:"Backspace band. 5% galtiyan maaf, har extra galti par 10 shabd katte hain. Kam se kam 300 English / 250 Hindi shabd."},
cpct:{n:"MP CPCT",min:15,en:30,hi:20,bs:1,rule:"Net WPM = (type kiye shabd − galat shabd) ÷ minute. Layout: InScript ya Remington Gail."},
icmr:{n:"ICMR LDC/UDC",min:10,en:35,hi:30,err:"",bs:1,rule:"35/30 WPM. Duration aur galti limit institute ki notification se milayein."},
dest:{n:"SSC CGL DEST",min:15,en:2000,kd:1,err:"",bs:1,rule:"15 minute mein lagbhag 2000 key depressions. Galti limit category aur post ke hisaab se notice mein dekhein."},
deo:{n:"SSC DEO Skill Test",min:15,en:8000,kd:1,ph:1,err:5,bs:1,rule:"Target KDPH mein. Zyaadatar posts 8000, kuch departments 15000 (target badlein)."},
gen:{n:"General English",min:5,en:35,bs:1,rule:"Practice, kisi exam ka niyam nahi."},
genh:{n:"General Hindi",min:5,hi:30,bs:1,rule:"Practice, kisi exam ka niyam nahi."}};
var EN={chsl:"The clerk receives letters, enters each one in the register and sends it to the proper section. Files must be kept in order so that any record can be found without delay.",
ntpc:"Indian Railways carries millions of passengers every day. Station staff prepare reports, check tickets and record the arrival and departure of trains with great care.",
cpct:"Computers are now used in every government office of the state. An employee should know how to prepare documents, send mail and protect passwords from misuse.",
icmr:"Medical research helps the country prevent disease. Office staff maintain accounts, purchase records and correspondence so that scientists can give full attention to their work.",
dest:"Economic growth depends on education, health and reliable public services. Accurate data helps the government plan schemes and spend money where it is needed most.",
deo:"Data entry requires patience and attention. Names, dates, amounts and reference numbers such as 2026, 4815 and 93.5 must be copied exactly as shown on the screen.",
gen:"Regular practice builds both speed and confidence. Sit upright, keep your eyes on the passage and let each finger return to the home row after every key."};
var HI=["कार्यालय में आने वाले सभी पत्रों को पंजी में दर्ज किया जाता है। हर फ़ाइल को सही क्रम में रखना आवश्यक है ताकि कोई भी अभिलेख समय पर मिल सके।","भारतीय रेल प्रतिदिन लाखों यात्रियों को उनके गंतव्य तक पहुँचाती है। कर्मचारी पूरी सावधानी से हर जानकारी का लेखा रखते हैं।","मध्य प्रदेश के शासकीय कार्यालयों में अब कंप्यूटर का उपयोग बढ़ गया है। कर्मचारियों को हिन्दी टंकण का अच्छा अभ्यास होना चाहिए।","नियमित अभ्यास से गति और आत्मविश्वास दोनों बढ़ते हैं। टाइप करते समय ध्यान केवल अनुच्छेद पर रखें।"];
var $=function(s){return document.querySelector(s)},root=$("#v-exam"),T=null;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function add(p){for(var i=1;i<arguments.length;i++)p.appendChild(arguments[i]);return p}
function key(){var n=$("#navAcct").textContent;return"th_ex_"+(n[0]==="@"?n.slice(1):"guest")}
function load(){try{return JSON.parse(localStorage.getItem(key()))||[]}catch(e){return[]}}
function norm(s){return s.normalize("NFC").replace(/[\u200B-\u200D]/g,"").trim()}
function bare(w){return w.toLowerCase().replace(/[.,;:!?'"।\-]/g,"")}
/* shabd-dar-shabd milan */
function score(typed,pass,done){
 var a=norm(typed).split(/\s+/).filter(Boolean),b=pass.split(/\s+/).slice(0,a.length+40),n=a.length,m=b.length,D=[],i,j;
 for(i=0;i<=n;i++){D[i]=[i];for(j=1;j<=m;j++)D[i][j]=i?Math.min(D[i-1][j-1]+(a[i-1]===b[j-1]?0:1),D[i-1][j]+1,D[i][j-1]+1):j}
 var e=0;for(j=1;j<=m;j++)if(D[n][j]<D[n][e]||(D[n][j]===D[n][e]&&Math.abs(j-n)<Math.abs(e-n)))e=j;
 var r={words:n,full:0,half:0,ok:0,badChars:0,list:[]};i=n;j=e;
 while(i||j){var x=i?a[i-1]:"",y=j?b[j-1]:"";
  if(i&&j&&D[i][j]===D[i-1][j-1]+(x===y?0:1)){
   if(x===y||(!done&&i===n&&y.indexOf(x)===0))r.ok++;
   else{var h=bare(x)===bare(y);h?r.half++:r.full++;var c=Math.abs(x.length-y.length);for(var k=0;k<Math.min(x.length,y.length);k++)if(x[k]!==y[k])c++;r.badChars+=c;r.list.push(y+" → "+x)}i--;j--}
  else if(i&&D[i][j]===D[i-1][j]+1){r.full++;r.badChars+=x.length;r.list.push("extra: "+x);i--}
  else{r.full++;r.badChars+=y.length;r.list.push("chhoota: "+y);j--}}
 r.list.reverse();r.mist=r.full+r.half/2;return r}
function result(sec){
 var x=score(T.ta.value,T.pass,true),c=T.cfg,min=Math.max(sec,1)/60,chars=norm(T.ta.value).length,w=chars/5;
 var o={t:Date.now(),id:T.id,l:T.lang,sec:Math.round(sec),gross:w/min,chars:chars,bad:x.badChars,back:T.back,words:x.words,mist:x.mist,list:x.list};
 o.errp=x.words?Math.min(100,x.mist/x.words*100):0;o.acc=x.words?100-o.errp:0;
 o.net=T.id==="ntpc"?(w-Math.max(0,x.mist-.05*w)*10)/min:T.id==="cpct"?(x.words-x.full-x.half)/min:(w-x.mist)/min;o.net=Math.max(0,o.net);
 o.req=T.target;o.got=c.kd?(T.id==="deo"?chars/min*60:chars):(T.id==="chsl"||T.id==="icmr"?o.gross:o.net);o.unit=c.kd?(T.id==="deo"?"KDPH":"key depressions"):"WPM";
 var min10=T.id!=="ntpc"||w>=(T.lang==="hi"?250:300);
 o.pass=o.got>=o.req&&min10&&(T.err===""||o.errp<=T.err);return o}
function f(n){return Math.round(n*10)/10}
function table(rows){var t=el("table");rows.forEach(function(r){var tr=el("tr");r.forEach(function(v){tr.appendChild(el("td",null,v))});t.appendChild(tr)});var d=add(el("div"),t);d.style.overflowX="auto";return d}
function stop(){if(T&&T.iv)clearInterval(T.iv);T=null;document.body.classList.remove("focus")}
function home(){
 stop();setTimeout(sync,0);root.textContent="";add(root,el("h2",null,"Government Exam Preparation"),el("p","note","Niyam December 2026 mein web se check kiye gaye, zyaadatar non-official sites se. Apni recruitment ki official notification se zaroor milayein. Result sirf practice estimate hai."));
 var g=el("div","badges");Object.keys(EXAMS).forEach(function(id){var c=EXAMS[id],b=el("button","badge",c.n+" · "+c.min+" min");b.style.textAlign="left";b.onclick=function(){setup(id)};g.appendChild(b)});root.appendChild(g);progress()}
function field(p,label,node){return add(p,add(el("label",null,label),node))&&node}
function setup(id){
 var c=EXAMS[id];root.textContent="";var box=el("div","card");box.style.cssText="display:grid;gap:12px;max-width:460px";
 add(box,el("h2",null,c.n),el("p","note",c.rule));
 var lang=el("select");[["en","English"],["hi","Hindi"]].forEach(function(l){if(c[l[0]]){var o=el("option",null,l[1]);o.value=l[0];lang.appendChild(o)}});field(box,"Bhasha",lang);
 function num(label,v){var i=el("input");i.type="number";i.min=0;i.value=v;return field(box,label,i)}
 var tg=num(c.kd?(id==="deo"?"Target (KDPH)":"Target (key depressions)"):"Target (WPM)",c[lang.value]),du=num("Minute",c.min),er=num("Galti limit % (khaali = jaanch nahi)",c.err==null?"":c.err);
 lang.onchange=function(){tg.value=c[lang.value]};
 add(box,el("p","note","Hindi ke liye computer ka Hindi keyboard (InScript / Remington Gail) chalayein. English keyboard se InScript bhi chalta hai. Remington Gail site mein built-in nahi hai."));
 var go=el("button","btn","Test shuru karein"),bk=el("button","ghost","Wapas");bk.onclick=home;
 go.onclick=function(){run(id,c,lang.value,+tg.value||c[lang.value],Math.max(1,+du.value||c.min),er.value===""?"":+er.value)};add(box,go,bk);root.appendChild(box)}
function run(id,c,lang,target,mins,err){
 root.textContent="";document.body.classList.add("focus");
 var base=lang==="hi"?[HI[{chsl:0,icmr:0,ntpc:1,cpct:2}[id]||3]].concat(HI):[EN[id]].concat(Object.keys(EN).map(function(k){return EN[k]}));
 var pass="";while(pass.length<mins*600)pass+=base.join(" ")+" ";pass=norm(pass);
 var head=el("p","note"),view=el("div","card",pass),ta=el("textarea"),end=el("button","btn","Submit");
 view.lang=ta.lang=lang;view.style.cssText="height:220px;overflow:auto;line-height:2;font-size:1.15rem;margin-bottom:12px";
 ta.spellcheck=false;ta.setAttribute("autocorrect","off");ta.setAttribute("autocapitalize","off");ta.setAttribute("aria-label","Yahan type karein");
 add(root,head,view,ta,end);
 T={id:id,cfg:c,lang:lang,target:target,err:err,pass:pass,ta:ta,back:0,t0:0};
 function tick(){var s=T.t0?(Date.now()-T.t0)/1000:0,left=Math.max(0,Math.ceil(mins*60-s));var x=score(ta.value,pass,false),m=Math.max(s,5)/60,w=norm(ta.value).length/5;
  head.textContent="Time "+Math.floor(left/60)+":"+("0"+left%60).slice(-2)+" | WPM "+Math.round(w/m)+" | Accuracy "+(x.words?Math.max(0,Math.round(100-x.mist/x.words*100)):100)+"% | Sahi "+x.ok+" | Galat "+(x.words-x.ok);
  if(T.t0&&!left)finish(mins*60)}
 function finish(sec){var o=result(sec);stop();var h=load();h.push(o);try{localStorage.setItem(key(),JSON.stringify(h.slice(-300)))}catch(e){alert("Result save nahi hua: browser storage band hai.")}show(o);cloud(o)}
 ta.onkeydown=function(e){
  if(!c.bs&&(/^(Backspace|Delete|Home|PageUp)$|^Arrow/.test(e.key))){e.preventDefault();if(e.key==="Backspace")T.back++;return}
  if(e.key==="Backspace")T.back++;
  var m=lang==="hi"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^[!-~]$/.test(e.key)&&window.TH_IS&&TH_IS[e.code],ch=m&&m[e.shiftKey?1:0];
  if(ch){e.preventDefault();ta.setRangeText(ch,ta.selectionStart,ta.selectionEnd,"end");ta.dispatchEvent(new Event("input"))}};
 ta.addEventListener("beforeinput",function(e){if(!c.bs&&/^(delete|history)/.test(e.inputType))e.preventDefault()});
 ta.onpaste=ta.ondrop=ta.oncut=function(e){e.preventDefault()};
 ta.oninput=function(){if(!T.t0){T.t0=Date.now();T.iv=setInterval(tick,1000)}view.scrollTop=Math.max(0,view.scrollHeight*ta.value.length/pass.length-70)};
 end.onclick=function(){if(T.t0)finish(Math.min(mins*60,(Date.now()-T.t0)/1000));else home()};
 tick();ta.focus()}
/* login user ke results account mein (table: exam_results) */
async function user(){var sb=window.TH_SB;if(!sb)return null;var s=(await sb.auth.getSession()).data.session;return s?s.user:null}
async function cloud(o){if(!await user())return;var r=await TH_SB.from("exam_results").insert({result:o});
 if(r.error)alert("Result account mein save nahi hua: "+r.error.message)}
async function sync(){var u=await user();if(!u||$("#navAcct").textContent[0]!=="@")return;
 var r=await TH_SB.from("exam_results").select("result").order("created_at",{ascending:false}).limit(300);if(r.error)return console.error(r.error);
 var seen={},all=r.data.map(function(x){return x.result}).concat(load()).filter(function(t){var n=!seen[t.t];seen[t.t]=1;return n}).sort(function(a,b){return a.t-b.t});
 var before=load().length;if(all.length===before)return;
 try{localStorage.setItem(key(),JSON.stringify(all.slice(-300)))}catch(e){return}
 if(location.hash==="#exam"&&!T&&root.querySelector(".badges"))home()}
function show(o){
 root.textContent="";var d=o.got-o.req;
 add(root,el("h2",null,(o.pass?"✅ Qualified":"❌ Not Qualified")+" (practice estimate)"),el("p","note","Official scoring aur galti ki ginti alag ho sakti hai. Key depressions = type hue characters."),
 table([["Required",o.req+" "+o.unit],["Achieved",f(o.got)+" "+o.unit],["Antar",(d>=0?"+":"")+f(d)],["Gross WPM",f(o.gross)],["Net WPM",f(o.net)],["Accuracy",f(o.acc)+"%"],["Galti %",f(o.errp)+"%"],["Kul characters",o.chars],["Galat characters",o.bad],["Backspace dabaya",o.back],["Samay",o.sec+" sec"]]),
 el("h2",null,"Galtiyan (sahi → aapne likha)"),el("p","note",o.list.slice(0,100).join(" | ")||"Koi galti nahi."));
 var b=el("button","btn","Exam list par wapas");b.onclick=home;root.appendChild(b)}
function progress(){
 var h=load();add(root,el("h2",null,"Aapki progress"),el("p","note",h.length?"Login ke saath diye test account mein save hote hain, guest test sirf is browser mein.":"Pehla test dene ke baad yahan progress dikhegi."));if(!h.length)return;
 function av(a,k){return a.length?f(a.reduce(function(s,t){return s+t[k]},0)/a.length):0}
 var now=Date.now(),today=new Date().toDateString();
 root.appendChild(table([["Avadhi","Tests","Avg WPM","Best WPM","Accuracy"]].concat([["Aaj",h.filter(function(t){return new Date(t.t).toDateString()===today})],["7 din",h.filter(function(t){return now-t.t<6048e5})],["30 din",h.filter(function(t){return now-t.t<2592e6})]].map(function(p){var a=p[1];return[p[0],a.length,av(a,"net"),a.length?f(Math.max.apply(null,a.map(function(t){return t.net}))):0,av(a,"acc")+"%"]}))));
 var rows=[["Exam","Best net WPM","Accuracy: pehle 5 → aakhri 5","Readiness (aakhri 5 mein pass)"]];
 Object.keys(EXAMS).forEach(function(id){["en","hi"].forEach(function(l){var a=h.filter(function(t){return t.id===id&&t.l===l});if(!a.length)return;var last=a.slice(-5);
  rows.push([EXAMS[id].n+" ("+l+")",f(Math.max.apply(null,a.map(function(t){return t.net}))),(a.length>5?av(a.slice(-10,-5),"acc")+"%":"–")+" → "+av(last,"acc")+"%",last.filter(function(t){return t.pass}).length+" / "+last.length])})});
 root.appendChild(table(rows))}
window.addEventListener("hashchange",function(){if(location.hash==="#exam")home();else stop()});
if(location.hash==="#exam")home();else home(),stop();
})();
