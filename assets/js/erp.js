(function(){
'use strict';
const $=id=>document.getElementById(id);
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad=(n,l)=>('0000'+n).slice(-l);
const CFG=window.MERP_CFG||{};
const DEMO=CFG.mode!=='wp';
const _d=new Date();
const TODAY=DEMO?'১৬/১২/২০২৬':bn(pad(_d.getDate(),2)+'/'+pad(_d.getMonth()+1,2)+'/'+_d.getFullYear());
const MONTHS=['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
const CURM=DEMO?11:_d.getMonth();
const nowT=()=>{const d=new Date();return bn(pad(d.getHours(),2)+':'+pad(d.getMinutes(),2))};
const taka=n=>'৳ '+bn(n);

/* ---------- ডেটা ---------- */
const S={name:'আপনার মাদ্রাসার নাম',sub:'উপজেলা, জেলা',name_en:'YOUR MADRASA NAME',eiin:'০০০০০০',road:'সড়ক ও এলাকার নাম',ward:'০০',union:'পৌরসভা বা সিটি কর্পোরেশনের নাম',po:'পোস্ট অফিসের নাম',pc:'০০০০',ps:'থানার নাম',upazila:'উপজেলার নাম',district:'জেলার নাম',division:'বিভাগের নাম',phone:'০১XXXXXXXXX',email:'info@example.edu.bd',web:'www.example.edu.bd',year:DEMO?'২০২৬':bn(_d.getFullYear()),students:''};
const yr=()=>String(S.year).replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
const CL=['শিশু','প্রথম','দ্বিতীয়','তৃতীয়','চতুর্থ','পঞ্চম','ষষ্ঠ','সপ্তম','অষ্টম','নবম','দশম'].map((n,i)=>({n,shift:i<6?'প্রভাতি':'দিবা',secs:['A','B'],fee:400+i*50,ct:''}));
const TD=[['মাওলানা আব্দুর রহমান','সুপার',35000],['মাওলানা হাফিজুর রহমান','সহকারী সুপার',28000],['মুফতি আব্দুল্লাহ','সিনিয়র মুহাদ্দিস',25000],['কারী মো. ইব্রাহিম','কারী',20000],['মো. সাদিকুল ইসলাম','সহকারী শিক্ষক (ইংরেজি)',18000],['মো. রাকিবুল হাসান','সহকারী শিক্ষক (গণিত)',18000],['খাদিজা আক্তার','সহকারী শিক্ষক (বাংলা)',17000],['মোছা. ফাতেমা খাতুন','সহকারী শিক্ষক (বিজ্ঞান)',17000],['মো. শফিকুল ইসলাম','অফিস সহকারী',14000],['আব্দুস সালাম','হিসাবরক্ষক',16000],['মো. কামাল','পিয়ন',10000]];
let TCH=!DEMO?[]:TD.map((t,i)=>({id:'T-'+(1001+i),name:t[0],des:t[1],mob:'017000100'+pad(i,2),join:'০১/০১/'+bn(2015+i%8),sal:t[2],fp:i!==7,fc:true}));
if(DEMO){CL[6].ct='T-1007';CL[0].ct='T-1004';CL[9].ct='T-1002';}
const MN=['মোহাম্মদ আব্দুল্লাহ','মো. রাকিবুল হাসান','আবু বকর সিদ্দিক','মো. ইয়াসিন আরাফাত','হাফিজুর রহমান','মো. সাদিকুল ইসলাম','আব্দুর রহমান','মো. তানভীর আহমেদ','ইব্রাহিম খলিল','মো. জুবায়ের হোসেন'];
const FN=['ফাতেমা খাতুন','আয়েশা সিদ্দিকা','খাদিজা আক্তার','মারিয়াম জান্নাত','সুমাইয়া বেগম','রুকাইয়া খাতুন','জান্নাতুল ফেরদৌস','হাফসা আক্তার'];
const FA=['মো. আবুল কালাম','মো. শফিকুল ইসলাম','আব্দুল করিম','মো. নজরুল ইসলাম','মো. হারুনুর রশিদ','আব্দুস সালাম'];
let STU=[];
function newId(ci){return yr()+pad(ci,2)+pad(STU.filter(s=>s.cls===ci).length+1,3)}
function nextRoll(ci,sec){return STU.filter(s=>s.cls===ci&&s.sec===sec).length+1}
function mkStu(o){const s=Object.assign({mother:'মাতার নাম',rel:'ইসলাম',grp:'',bc:'',addr:'ঠিকানা',fm:false,dob:'০১/০১/২০১৮',paidTo:11},o);
  s.id=newId(s.cls);s.roll=nextRoll(s.cls,s.sec);s.fp=s.cls>2;s.fc=true;STU.push(s);return s}
if(DEMO)for(let ci=0;ci<11;ci++)['A','B'].forEach((sec,si)=>{const n=14+((ci*5+si*3)%9)+(ci>5?4:0);
  for(let r=0;r<n;r++){const i=STU.length,boy=r%9<5;
    mkStu({cls:ci,sec,sex:boy?'ছেলে':'মেয়ে',name:boy?MN[(i*3)%MN.length]:FN[(i*2)%FN.length],father:FA[i%FA.length],mob:'017'+('00000000'+i).slice(-8),paidTo:8+(i%4),grp:ci>=9?(r%2?'মানবিক':'বিজ্ঞান'):'',dob:'০১/০১/'+bn(2022-ci)})}});
const ATT={},ATTT={};
if(DEMO)STU.forEach((s,i)=>{ATT[s.id]={s:i%23===5?'A':(i%31===9?'L':'P'),src:'ডিভাইস'}});
TCH.forEach((t,i)=>{ATTT[t.id]={s:DEMO&&i===5?'A':'P',src:'ডিভাইস'}});
let PAY=!DEMO?[]:[{rc:'RC-২০২৬-০০০১',sid:STU[10].id,date:'১৪/১২/২০২৬',what:'নভেম্বর মাসের বেতন',amt:CL[STU[10].cls].fee,mode:'নগদ'},{rc:'RC-২০২৬-০০০২',sid:STU[20].id,date:'১৫/১২/২০২৬',what:'পরীক্ষা ফি',amt:300,mode:'বিকাশ'}];
let OTH=[{n:'ভর্তি ফি',a:1000},{n:'পরীক্ষা ফি',a:300},{n:'সেশন চার্জ',a:500},{n:'আইডি কার্ড',a:100}];
let EX=[{id:1,n:'অর্ধবার্ষিক পরীক্ষা ২০২৬',pub:DEMO},{id:2,n:'বার্ষিক পরীক্ষা ২০২৬',pub:false}];
const SUBS={low:'কুরআন মজিদ ও তাজবিদ, আকাইদ ও ফিকহ, আরবি, বাংলা, ইংরেজি, গণিত',high:'কুরআন মজিদ ও তাজবিদ, আকাইদ ও ফিকহ, আরবি, বাংলা, ইংরেজি, গণিত, বিজ্ঞান, বাংলাদেশ ও বিশ্বপরিচয়'};
const subsOf=ci=>(ci<6?SUBS.low:SUBS.high).split(',').map(x=>x.trim()).filter(Boolean);
const SUBT={'কুরআন মজিদ ও তাজবিদ':'কারী মো. ইব্রাহিম','আকাইদ ও ফিকহ':'মুফতি আব্দুল্লাহ','আরবি':'মাওলানা হাফিজুর রহমান','বাংলা':'খাদিজা আক্তার','ইংরেজি':'মো. সাদিকুল ইসলাম','গণিত':'মো. রাকিবুল হাসান','বিজ্ঞান':'মোছা. ফাতেমা খাতুন','বাংলাদেশ ও বিশ্বপরিচয়':'মাওলানা আব্দুর রহমান'};
const MK={};
function mark(e,s,sub){const k=e+'|'+s.id+'|'+sub;if(k in MK)return MK[k];if(!DEMO)return 0;let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))%997;return h%61===0?26:36+(h%60)}
let G=[[80,'A+',5],[70,'A',4],[60,'A-',3.5],[50,'B',3],[40,'C',2],[33,'D',1],[0,'F',0]];
function gp(m){for(const g of G)if(m>=g[0])return g;return G[G.length-1]}
function calc(e,s){const subs=subsOf(s.cls),ms=subs.map(x=>mark(e,s,x)),tot=ms.reduce((a,b)=>a+b,0);
  const fail=ms.some(m=>gp(m)[2]===0);let g=0;
  if(!fail)g=Math.round(ms.reduce((a,m)=>a+gp(m)[2],0)/ms.length*100)/100;
  let L='F';if(!fail){const best=G.slice().sort((a,b)=>b[2]-a[2]).find(x=>g>=x[2]&&x[2]>0);L=best?best[1]:'F'}
  return {ms,tot,gpa:g,letter:L,pass:!fail,subs}}
let NOT=!DEMO?[]:[{d:'০৫/১২/২০২৬',t:'অভিভাবক সমাবেশ',aud:'অভিভাবক',web:true},{d:'০৫/১২/২০২৬',t:'২০২৭ শিক্ষাবর্ষে ভর্তি চলছে',aud:'সবাই',web:true},{d:'০৫/১২/২০২৬',t:'শীতকালীন ছুটির নোটিশ',aud:'সবাই',web:true},{d:'০৫/১২/২০২৬',t:'মহান বিজয় দিবস উদযাপন',aud:'সবাই',web:true},{d:'০৫/১২/২০২৬',t:'বার্ষিক পরীক্ষা ২০২৬ এর সময়সূচি',aud:'শিক্ষার্থী',web:true}];
let EVT=!DEMO?[]:[{d:'২০/১২/২০২৬',t:'বার্ষিক ক্রীড়া প্রতিযোগিতা'},{d:'২৫/১২/২০২৬',t:'বার্ষিক মিলাদ মাহফিল'}];
let APPS=!DEMO?[]:[{no:'ভ-২০২৬-০০১',n:'আয়েশা সিদ্দিকা',f:'মো. আব্দুল করিম',cls:0,mob:'০১৭XXXXXXXXX',sex:'মেয়ে',st:'p'},{no:'ভ-২০২৬-০০২',n:'মো. ইমরান হোসেন',f:'মো. নজরুল ইসলাম',cls:1,mob:'০১৮XXXXXXXXX',sex:'ছেলে',st:'p'},{no:'ভ-২০২৬-০০৩',n:'জান্নাতুল মাওয়া',f:'আব্দুস সালাম',cls:6,mob:'০১৯XXXXXXXXX',sex:'মেয়ে',st:'p'}];
let DEV=!DEMO?[]:[{n:'গেট-১',type:'ফিঙ্গারপ্রিন্ট',loc:'প্রধান ফটক'},{n:'গেট-২',type:'ফেস রিকগনিশন',loc:'প্রধান ফটক'},{n:'শিক্ষক কক্ষ',type:'ফিঙ্গারপ্রিন্ট',loc:'শিক্ষক কক্ষ'}];
const DS={model:'ZKTeco (ADMS পুশ)',url:CFG.admsUrl||'https://আপনার-ডোমেইন/adms',key:CFG.admsKey||'mk_নমুনা_কী_১২৩৪',late:'08:15'};
let PUN=[],clock=8*60+5;
let MSGS=[],LOG=[];
let ROUT={};
const DAYS=['শনি','রবি','সোম','মঙ্গল','বুধ','বৃহস্পতি'],PTIME=['৮:০০','৮:৪৫','৯:৩০','১০:৩০','১১:১৫','১২:০০'];
function rout(ci){if(!ROUT[ci]){const sb=subsOf(ci);ROUT[ci]=DAYS.map((d,di)=>PTIME.map((p,pi)=>sb[(di*2+pi*3+ci)%sb.length]))}return ROUT[ci]}
const MODS=[['dash','ড্যাশবোর্ড','▦'],['stu','শিক্ষার্থী','🎓'],['tch','শিক্ষক ও কর্মচারী','👥'],['cls','শ্রেণি ও শাখা','🏫'],['att','হাজিরা','✔'],['exm','পরীক্ষা ও ফলাফল','📝'],['fee','ফি ও পেমেন্ট','৳'],['rtn','ক্লাস রুটিন','🕘'],['app','ভর্তি আবেদন','📥'],['ntc','নোটিশ ও ইভেন্ট','📢'],['msg','বার্তা','✉'],['rep','রিপোর্ট','📊'],['dev','ফিঙ্গার মেশিন','☝'],['set','ওয়েবসাইট ও সেটআপ','⚙'],['pwd','পাসওয়ার্ড পরিবর্তন','🔑'],['out','লগআউট','⏻']];
const ROLES=['অ্যাডমিন','সুপার','শিক্ষক','হিসাবরক্ষক','অফিস সহকারী'];
const ALLOW={'অ্যাডমিন':null,'সুপার':['dash','stu','tch','cls','att','exm','fee','rtn','app','ntc','msg','rep','dev','pwd','out'],'শিক্ষক':['dash','stu','att','exm','rtn','ntc','pwd','out'],'হিসাবরক্ষক':['dash','stu','fee','rep','pwd','out'],'অফিস সহকারী':['dash','stu','app','ntc','msg','pwd','out']};
const PERM={};ROLES.forEach(r=>{PERM[r]={};MODS.forEach(m=>{PERM[r][m[0]]=ALLOW[r]===null||ALLOW[r].includes(m[0])})});
let ROLE='অ্যাডমিন',CUR='dash';
const can=m=>['dash','pwd','out'].includes(m)||PERM[ROLE][m];
const log=(t,u)=>{LOG.unshift({t:nowT(),u:u||ROLE,a:t});if(LOG.length>300)LOG.length=300};
if(DEMO)log('ডেমো চালু হয়েছে');

/* ---------- হিসাব ---------- */
const dueM=s=>{const a=[];for(let m=s.paidTo+1;m<=CURM;m++)a.push(m);return a};
const dueAmt=s=>dueM(s).length*CL[s.cls].fee;
const totalDue=()=>STU.reduce((a,s)=>a+dueAmt(s),0);
const attCount=()=>{let p=0,a=0,l=0;STU.forEach(s=>{const x=ATT[s.id].s;if(x==='A')a++;else{p++;if(x==='L')l++}});return {p,a,l}};
const pill=(t,c)=>'<span class="pill '+c+'">'+t+'</span>';
const attPill=x=>x==='P'?pill('উপস্থিত','ok'):x==='L'?pill('দেরিতে','warn'):pill('অনুপস্থিত','bad');
const opts=(arr,sel)=>arr.map((x,i)=>'<option value="'+i+'"'+(i===sel?' selected':'')+'>'+esc(x)+'</option>').join('');
const clsOpts=(sel,all)=>(all?'<option value="">সব শ্রেণি</option>':'')+CL.map((c,i)=>'<option value="'+i+'"'+(String(sel)===String(i)?' selected':'')+'>'+c.n+'</option>').join('');
const secOpts=(ci,sel)=>CL[ci].secs.map(s=>'<option'+(s===sel?' selected':'')+'>'+esc(s)+'</option>').join('');
const table=(head,rows)=>'<div class="sc"><table class="dt"><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+(rows.length?rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+head.length+'">কোনো তথ্য নেই</td></tr>')+'</tbody></table></div>';

/* ---------- রেন্ডার কাঠামো ---------- */
const U={stu:{q:'',c:'',s:'',p:1,mode:'list'},att:{tab:'s',c:0,s:'A'},exm:{tab:'list',e:1,c:0,s:'A'},fee:{tab:'col',id:'',n:0,h:{}},rtn:{c:0},rep:{t:'stu',c:'',e:1},msg:{aud:'all',c:0,tpl:'abs',text:null},dev:{g:'t'},set:{tab:'info'},app:{}};
const V={},R={},AFTER={},ACT={},IN={},CH={},SUB={};
function go(m){
  if(m==='out'){log('লগআউট');if(API.onLogout)API.onLogout();return}
  if(!can(m))m='dash';
  CUR=m;U.stu.mode=m==='stu'?U.stu.mode:'list';
  $('mainc').innerHTML=V[m]();
  if(R[m])R[m]();
  if(AFTER[m])AFTER[m]();
  nav();$('sd').classList.remove('open');window.scrollTo(0,0);
}
function nav(){
  $('nav').innerHTML=MODS.filter(m=>can(m[0])).map(m=>'<button type="button" data-act="go" data-m="'+m[0]+'"'+(m[0]===CUR?' aria-current="page"':'')+'><span class="ic">'+m[2]+'</span>'+m[1]+'</button>').join('');
  $('nav').insertAdjacentHTML('beforeend','<button type="button" data-act="site"><span class="ic">←</span>ওয়েবসাইটে ফিরুন</button>');
  $('brT').textContent=ROLE;$('brS').textContent=ROLE+' প্যানেল';
  $('inst').textContent=S.name+' · শিক্ষাবর্ষ '+S.year;
}
function modal(h){$('mbody').innerHTML=h;$('ov').classList.add('on')}
ACT.close=()=>$('ov').classList.remove('on');
ACT.go=t=>go(t.dataset.m);
ACT.menu=()=>$('sd').classList.toggle('open');
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(t&&t.closest('#erproot')&&ACT[t.dataset.act]){ACT[t.dataset.act](t,e);changed()}});
document.addEventListener('input',e=>{const t=e.target.closest('[data-in]');if(t&&t.closest('#erproot')&&IN[t.dataset.in]){IN[t.dataset.in](t,e);changed()}});
document.addEventListener('change',e=>{const t=e.target.closest('[data-ch]');if(t&&t.closest('#erproot')&&CH[t.dataset.ch]){CH[t.dataset.ch](t,e);changed()}});
document.addEventListener('submit',e=>{const f=e.target;if(f.closest&&f.closest('#erproot')&&SUB[f.id]){e.preventDefault();SUB[f.id](f);changed()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')ACT.close()});
const tabs=(arr,cur,act)=>'<div class="tabs2">'+arr.map(a=>'<button type="button" data-act="'+act+'" data-t="'+a[0]+'" aria-pressed="'+(a[0]===cur)+'">'+a[1]+'</button>').join('')+'</div>';
function del2(t,fn){if(t.dataset.arm){fn()}else{t.dataset.arm='1';t.textContent='নিশ্চিত?'}}

/* ---------- ড্যাশবোর্ড ---------- */
V.dash=()=>{
  const a=attCount(),pend=APPS.filter(x=>x.st==='p').length;
  const c=(v,l,m,col)=>'<button type="button" class="kcard" style="--c:'+col+'" data-act="go" data-m="'+m+'"><b>'+v+'</b><span>'+l+'</span></button>';
  return '<h2 class="pt">ড্যাশবোর্ড</h2><div class="cards">'+
    c(bn(STU.length),'মোট শিক্ষার্থী','stu','#22304a')+c(bn(TCH.length),'শিক্ষক ও কর্মচারী','tch','#1565c0')+
    c(bn(a.p),'আজ উপস্থিত','att','#0b7a3e')+c(bn(a.a),'আজ অনুপস্থিত','att','#c62828')+
    c(bn(totalDue()),'মোট বকেয়া (৳)','fee','#c62828')+c(bn(pend),'নতুন ভর্তি আবেদন','app','#f59e0b')+'</div>'+
    '<h3 class="st">দ্রুত কাজ</h3><div class="bar"><button class="b" data-act="go" data-m="att">আজকের হাজিরা</button><button class="b" data-act="go" data-m="fee">ফি আদায়</button><button class="b" data-act="go" data-m="app">ভর্তি অনুমোদন</button><button class="b" data-act="go" data-m="ntc">নোটিশ দিন</button><button class="b o" data-act="go" data-m="dev">ফিঙ্গার মেশিন</button></div>'+
    '<h3 class="st">সাম্প্রতিক নোটিশ</h3>'+table(['তারিখ','শিরোনাম'],NOT.slice(0,5).map(n=>[n.d,'<a>'+esc(n.t)+'</a>']))+
    '<p class="note">সংখ্যাগুলো নিচের মডিউলের ডেটা থেকে নিজে থেকে হিসাব হয়। হাজিরা ডিভাইস থেকে আসে।</p>';
};

/* ---------- শিক্ষার্থী ---------- */
V.stu=()=>U.stu.mode==='add'?stuForm():
  '<h2 class="pt">শিক্ষার্থী</h2><div class="bar"><div><label for="q">খুঁজুন (নাম, আইডি, মোবাইল)</label><input id="q" data-in="stuQ" value="'+esc(U.stu.q)+'"></div><div><label for="fc">শ্রেণি</label><select id="fc" data-ch="stuC">'+clsOpts(U.stu.c,1)+'</select></div><div><label for="fs">শাখা</label><select id="fs" data-ch="stuS"><option value="">সব</option><option>A</option><option>B</option></select></div><button class="b" data-act="stuAdd">+ নতুন শিক্ষার্থী</button></div><div id="res"></div>';
R.stu=()=>{
  if(U.stu.mode==='add'||CUR!=='stu')return;
  const f=U.stu,L=STU.filter(s=>(!f.c||String(s.cls)===f.c)&&(!f.s||s.sec===f.s)&&(!f.q||(s.name+s.id+s.mob).includes(f.q)));
  const per=12,pages=Math.max(1,Math.ceil(L.length/per));f.p=Math.min(f.p,pages);
  const rows=L.slice((f.p-1)*per,f.p*per).map(s=>[bn(s.roll),s.id,esc(s.name),CL[s.cls].n+' / '+s.sec,esc(s.mob),dueAmt(s)?'<span class="pill bad">'+taka(dueAmt(s))+'</span>':pill('নেই','ok'),attPill(ATT[s.id].s),'<button class="lk" data-act="stuView" data-id="'+s.id+'">দেখুন</button> '+(can('set')?'<button class="b r s" data-act="stuDel" data-id="'+s.id+'">মুছুন</button>':'')]);
  $('res').innerHTML='<p class="note">মোট '+bn(L.length)+' জন</p>'+table(['রোল','আইডি','নাম','শ্রেণি/শাখা','অভিভাবকের মোবাইল','বকেয়া','আজ','কাজ'],rows)+
    '<div class="pager"><button class="b o s" data-act="stuP" data-d="-1"'+(f.p<=1?' disabled':'')+'>← আগে</button><span>পৃষ্ঠা '+bn(f.p)+' / '+bn(pages)+'</span><button class="b o s" data-act="stuP" data-d="1"'+(f.p>=pages?' disabled':'')+'>পরে →</button></div>';
};
IN.stuQ=t=>{U.stu.q=t.value;U.stu.p=1;R.stu()};
CH.stuC=t=>{U.stu.c=t.value;U.stu.p=1;R.stu()};
CH.stuS=t=>{U.stu.s=t.value;U.stu.p=1;R.stu()};
ACT.stuP=t=>{U.stu.p+=+t.dataset.d;R.stu()};
ACT.stuAdd=()=>{U.stu.mode='add';go('stu')};
ACT.stuBack=()=>{U.stu.mode='list';go('stu')};
ACT.stuDel=t=>del2(t,()=>{const i=STU.findIndex(s=>s.id===t.dataset.id);if(i>=0){log('শিক্ষার্থী মুছেছে: '+STU[i].name);delete ATT[STU[i].id];STU.splice(i,1);R.stu()}});
function stuForm(){return '<h2 class="pt">নতুন শিক্ষার্থী</h2><p><button class="b o s" data-act="stuBack">← তালিকা</button></p><form id="sf" class="fg">'+
  '<div><label for="sn">নাম (বাংলা)</label><input id="sn" required></div><div><label for="sfa">পিতার নাম</label><input id="sfa" required></div>'+
  '<div><label for="sm">মাতার নাম</label><input id="sm"></div><div><label for="sd2">জন্ম তারিখ</label><input type="date" id="sd2" data-ch="sDob" required></div>'+
  '<div><label for="ss">লিঙ্গ</label><select id="ss"><option>ছেলে</option><option>মেয়ে</option></select></div><div><label for="sr">ধর্ম</label><select id="sr"><option>ইসলাম</option><option>হিন্দু</option><option>বৌদ্ধ</option><option>খ্রিস্টান</option></select></div>'+
  '<div><label for="sc">শ্রেণি</label><select id="sc" data-ch="sAuto">'+clsOpts(0)+'</select></div><div><label for="ssec">শাখা</label><select id="ssec" data-ch="sAuto"></select></div>'+
  '<div><label for="sroll">রোল (নিজে থেকে)</label><input id="sroll" readonly></div><div><label for="ssid">আইডি (নিজে থেকে)</label><input id="ssid" readonly></div>'+
  '<div id="grpw" style="display:none"><label for="sg">বিভাগ</label><select id="sg"><option>বিজ্ঞান</option><option>মানবিক</option><option>ব্যবসায় শিক্ষা</option></select></div>'+
  '<div><label for="smob">অভিভাবকের মোবাইল</label><input id="smob" required></div><div><label for="sbc">জন্ম নিবন্ধন নম্বর</label><input id="sbc"></div>'+
  '<div class="full"><label for="sad">ঠিকানা</label><input id="sad"></div><div class="full"><label class="chk"><input type="checkbox" id="sfm"> মুক্তিযোদ্ধার সন্তান</label></div>'+
  '<div class="full"><button class="b" type="submit">সংরক্ষণ করুন</button> <span id="smsg"></span></div></form>'}
function sAuto(){const ci=+$('sc').value,cur=$('ssec').value;$('ssec').innerHTML=secOpts(ci,cur);const sec=$('ssec').value;
  $('sroll').value=bn(nextRoll(ci,sec));$('ssid').value=newId(ci);$('grpw').style.display=ci>=9?'block':'none'}
CH.sAuto=sAuto;
CH.sDob=t=>{const y=parseInt(t.value.slice(0,4),10);if(y){$('sc').value=String(Math.min(10,Math.max(0,(+yr())-y-4)));sAuto()}};
AFTER.stu=()=>{if(U.stu.mode==='add')sAuto()};
SUB.sf=()=>{const ci=+$('sc').value,s=mkStu({cls:ci,sec:$('ssec').value,sex:$('ss').value,name:$('sn').value.trim(),father:$('sfa').value.trim(),mother:$('sm').value||'—',rel:$('sr').value,mob:$('smob').value,bc:$('sbc').value,addr:$('sad').value,fm:$('sfm').checked,grp:ci>=9?$('sg').value:'',paidTo:CURM});
  ATT[s.id]={s:'A',src:'হাতে'};log('নতুন শিক্ষার্থী: '+s.name+' ('+s.id+')');U.stu.mode='list';go('stu');$('res').insertAdjacentHTML('beforebegin','<p class="msgok">সংরক্ষিত। আইডি: '+s.id+', রোল: '+bn(s.roll)+'</p>')};
ACT.stuView=t=>{const s=STU.find(x=>x.id===t.dataset.id);if(!s)return;
  const r=calc(1,s);
  modal('<h3 style="margin:0 0 10px">'+esc(s.name)+'</h3><dl class="dl"><dt>আইডি</dt><dd>'+s.id+'</dd><dt>শ্রেণি / শাখা / রোল</dt><dd>'+CL[s.cls].n+' / '+s.sec+' / '+bn(s.roll)+'</dd><dt>পিতা / মাতা</dt><dd>'+esc(s.father)+' / '+esc(s.mother)+'</dd><dt>জন্ম তারিখ</dt><dd>'+s.dob+'</dd><dt>লিঙ্গ / ধর্ম</dt><dd>'+s.sex+' / '+s.rel+'</dd>'+(s.grp?'<dt>বিভাগ</dt><dd>'+s.grp+'</dd>':'')+'<dt>অভিভাবকের মোবাইল</dt><dd>'+esc(s.mob)+'</dd><dt>মুক্তিযোদ্ধার সন্তান</dt><dd>'+(s.fm?'হ্যাঁ':'না')+'</dd><dt>আজকের হাজিরা</dt><dd>'+attPill(ATT[s.id].s)+' ('+ATT[s.id].src+')</dd><dt>বকেয়া</dt><dd>'+taka(dueAmt(s))+'</dd><dt>সর্বশেষ ফলাফল</dt><dd>জিপিএ '+bn(r.gpa.toFixed(2))+' ('+r.letter+')</dd></dl>'+
    '<div class="bar" style="margin-top:14px"><button class="b o s" data-act="doc" data-k="idc" data-id="'+s.id+'">আইডি কার্ড</button><button class="b o s" data-act="doc" data-k="cert" data-id="'+s.id+'">প্রত্যয়নপত্র</button><button class="b o s" data-act="doc" data-k="tc" data-id="'+s.id+'">ছাড়পত্র</button><button class="b o s" data-act="doc" data-k="mark" data-id="'+s.id+'">মার্কশিট</button></div><div id="docv"></div>')};
ACT.doc=t=>{const s=STU.find(x=>x.id===t.dataset.id),k=t.dataset.k;let h='';
  const sig='<div class="sig"><span>তারিখ: '+TODAY+'</span><span>সুপার<br>'+esc(S.name)+'</span></div>';
  if(k==='idc')h='<div class="idc"><div class="h">'+esc(S.name)+'</div><div class="m"><div class="ph">ছবি</div><div><b>'+esc(s.name)+'</b><br>আইডি: '+s.id+'<br>শ্রেণি: '+CL[s.cls].n+' | শাখা: '+s.sec+' | রোল: '+bn(s.roll)+'<br>অভিভাবক: '+esc(s.mob)+'</div></div><div class="f">শিক্ষাবর্ষ '+S.year+' · '+esc(S.phone)+'</div></div>';
  else if(k==='cert')h='<div class="cert"><h4>প্রত্যয়নপত্র</h4>প্রত্যয়ন করা যাচ্ছে যে <b>'+esc(s.name)+'</b>, পিতা: '+esc(s.father)+', মাতা: '+esc(s.mother)+', আইডি: '+s.id+', এই প্রতিষ্ঠানের '+CL[s.cls].n+' শ্রেণির (শাখা '+s.sec+', রোল '+bn(s.roll)+') একজন নিয়মিত শিক্ষার্থী। সে '+S.year+' শিক্ষাবর্ষে অধ্যয়নরত। আমি তার সর্বাঙ্গীণ উন্নতি কামনা করি।'+sig+'</div>';
  else if(k==='tc')h='<div class="cert"><h4>ছাড়পত্র</h4><b>'+esc(s.name)+'</b>, পিতা: '+esc(s.father)+', জন্ম তারিখ: '+s.dob+', এই প্রতিষ্ঠানে '+CL[s.cls].n+' শ্রেণি পর্যন্ত অধ্যয়ন করেছে। তার বকেয়া: '+taka(dueAmt(s))+'। প্রতিষ্ঠানের নিয়ম অনুযায়ী তাকে ছাড়পত্র দেওয়া হলো।'+sig+'</div>';
  else{const r=calc(1,s);h='<div class="cert"><h4>মার্কশিট — '+esc(EX[0].n)+'</h4>'+esc(s.name)+' · '+CL[s.cls].n+' · রোল '+bn(s.roll)+table(['বিষয়','নম্বর','গ্রেড'],r.subs.map((x,i)=>[x,bn(r.ms[i]),gp(r.ms[i])[1]]))+'<p>মোট '+bn(r.tot)+' · জিপিএ <b>'+bn(r.gpa.toFixed(2))+'</b> ('+r.letter+') · '+(r.pass?'উত্তীর্ণ':'অনুত্তীর্ণ')+'</p>'+sig+'</div>'}
  $('docv').innerHTML=h+'<p class="note">ডেমো প্রিভিউ। ওয়ার্ডপ্রেসে এটা প্রিন্ট ও পিডিএফ হবে।</p>'};

/* ---------- শিক্ষক ও কর্মচারী ---------- */
V.tch=()=>'<h2 class="pt">শিক্ষক ও কর্মচারী</h2><form id="tf" class="bar"><div><label for="tn">নাম</label><input id="tn" required></div><div><label for="td">পদবী</label><input id="td" required></div><div><label for="tm">মোবাইল</label><input id="tm" required></div><div><label for="ts">মূল বেতন</label><input id="ts" type="number" min="0" style="width:110px" required></div><button class="b" type="submit">+ যোগ করুন</button></form><div id="res"></div>';
R.tch=()=>{$('res').innerHTML=table(['আইডি','নাম','পদবী','মোবাইল','যোগদান','বেতন','মেশিন','কাজ'],TCH.map(t=>[t.id,esc(t.name),esc(t.des),esc(t.mob),t.join,taka(t.sal),pill(t.fp?'আঙুলের ছাপ':'ফেস',t.fp?'fp':'fc'),'<button class="b r s" data-act="tchDel" data-id="'+t.id+'">মুছুন</button>']))+'<p class="note">মোট মাসিক বেতন: <b>'+taka(TCH.reduce((a,t)=>a+t.sal,0))+'</b> (নিজে থেকে হিসাব)</p>'};
SUB.tf=f=>{const t={id:'T-'+(1001+TCH.length+Math.floor(Math.random()*0)),name:$('tn').value.trim(),des:$('td').value.trim(),mob:$('tm').value,join:TODAY,sal:+$('ts').value,fp:true,fc:true};
  let n=1001+TCH.length;while(TCH.some(x=>x.id==='T-'+n))n++;t.id='T-'+n;TCH.push(t);ATTT[t.id]={s:'A',src:'হাতে'};log('নতুন কর্মী: '+t.name);f.reset();R.tch()};
ACT.tchDel=t=>del2(t,()=>{const i=TCH.findIndex(x=>x.id===t.dataset.id);if(i>=0){log('কর্মী মুছেছে: '+TCH[i].name);TCH.splice(i,1);R.tch()}});

/* ---------- শ্রেণি ও শাখা ---------- */
V.cls=()=>'<h2 class="pt">শ্রেণি ও শাখা</h2><div id="res"></div><h3 class="st">বিষয়ের তালিকা (কমা দিয়ে লিখুন)</h3><div class="fg"><div class="full"><label for="sb1">শিশু–পঞ্চম (ইবতেদায়ি)</label><input id="sb1" data-in="sub" data-k="low" value="'+esc(SUBS.low)+'"></div><div class="full"><label for="sb2">ষষ্ঠ–দশম (দাখিল)</label><input id="sb2" data-in="sub" data-k="high" value="'+esc(SUBS.high)+'"></div></div><form id="cf" class="bar" style="margin-top:14px"><div><label for="cn">নতুন শ্রেণির নাম</label><input id="cn" required></div><button class="b" type="submit">+ শ্রেণি যোগ</button></form>';
R.cls=()=>{$('res').innerHTML='<div class="sc"><table class="dt"><thead><tr><th>শ্রেণি</th><th>শিফট</th><th>শাখা (কমা দিয়ে)</th><th>মাসিক ফি</th><th>ক্লাস শিক্ষক</th><th>শিক্ষার্থী</th><th>কাজ</th></tr></thead><tbody>'+CL.map((c,i)=>'<tr><td>'+esc(c.n)+'</td><td><select data-ch="clsF" data-i="'+i+'" data-f="shift"><option'+(c.shift==='প্রভাতি'?' selected':'')+'>প্রভাতি</option><option'+(c.shift==='দিবা'?' selected':'')+'>দিবা</option></select></td><td><input style="width:90px" data-ch="clsF" data-i="'+i+'" data-f="secs" value="'+c.secs.join(',')+'"></td><td><input type="number" min="0" style="width:90px" data-ch="clsF" data-i="'+i+'" data-f="fee" value="'+c.fee+'"></td><td><select data-ch="clsF" data-i="'+i+'" data-f="ct"><option value="">—</option>'+TCH.map(t=>'<option value="'+t.id+'"'+(c.ct===t.id?' selected':'')+'>'+esc(t.name)+'</option>').join('')+'</select></td><td>'+bn(STU.filter(s=>s.cls===i).length)+'</td><td><button class="b r s" data-act="clsDel" data-i="'+i+'">মুছুন</button></td></tr>').join('')+'</tbody></table></div><p class="note">ফি বদলালে বকেয়া ও আদায়ের হিসাব সাথে সাথে বদলে যায়।</p>'};
CH.clsF=t=>{const c=CL[+t.dataset.i],f=t.dataset.f;if(f==='secs')c.secs=t.value.split(/[,\s]+/).filter(Boolean);else if(f==='fee')c.fee=+t.value||0;else c[f]=t.value;log('শ্রেণি বদল: '+c.n);R.cls()};
IN.sub=t=>{SUBS[t.dataset.k]=t.value};
ACT.clsDel=t=>del2(t,()=>{const i=+t.dataset.i;if(STU.some(s=>s.cls===i)){t.textContent='শিক্ষার্থী আছে';return}
  if(CL.length<2)return;if(i<CL.length-1){t.textContent='শেষ শ্রেণি মুছুন';return}CL.splice(i,1);log('শ্রেণি মুছেছে');R.cls()});
SUB.cf=f=>{CL.push({n:$('cn').value.trim(),shift:'দিবা',secs:['A'],fee:600,ct:''});log('নতুন শ্রেণি: '+$('cn').value);f.reset();R.cls()};

/* ---------- হাজিরা ---------- */
V.att=()=>'<h2 class="pt">হাজিরা — '+TODAY+'</h2>'+tabs([['s','শিক্ষার্থী'],['t','শিক্ষক ও কর্মচারী']],U.att.tab,'attTab')+(U.att.tab==='s'?'<div class="bar"><div><label for="ac">শ্রেণি</label><select id="ac" data-ch="attC">'+clsOpts(U.att.c)+'</select></div><div><label for="as">শাখা</label><select id="as" data-ch="attS">'+secOpts(U.att.c,U.att.s)+'</select></div><button class="b o" data-act="allP">সবাইকে উপস্থিত</button><button class="b" data-act="attSave">সংরক্ষণ</button></div>':'<div class="bar"><button class="b o" data-act="allP">সবাইকে উপস্থিত</button><button class="b" data-act="attSave">সংরক্ষণ</button></div>')+'<div id="res"></div>';
ACT.attTab=t=>{U.att.tab=t.dataset.t;go('att')};
CH.attC=t=>{U.att.c=+t.value;U.att.s=CL[U.att.c].secs[0];$('as').innerHTML=secOpts(U.att.c,U.att.s);R.att()};
CH.attS=t=>{U.att.s=t.value;R.att()};
const seg=(id,v,k)=>'<span class="seg"><button type="button" class="p'+(v==='P'?' on':'')+'" data-act="mk" data-k="'+k+'" data-id="'+id+'" data-v="P">উপস্থিত</button><button type="button" class="l'+(v==='L'?' on':'')+'" data-act="mk" data-k="'+k+'" data-id="'+id+'" data-v="L">দেরি</button><button type="button" class="a'+(v==='A'?' on':'')+'" data-act="mk" data-k="'+k+'" data-id="'+id+'" data-v="A">অনুপস্থিত</button></span>';
R.att=()=>{
  if(U.att.tab==='s'){const L=STU.filter(s=>s.cls===U.att.c&&s.sec===U.att.s);let p=0,a=0,l=0;L.forEach(s=>{const x=ATT[s.id].s;x==='A'?a++:x==='L'?l++:p++});
    $('res').innerHTML='<p class="note">উপস্থিত '+bn(p)+' · দেরিতে '+bn(l)+' · অনুপস্থিত '+bn(a)+' · যাদের মেশিনে পাঞ্চ আছে তাদের অবস্থা নিজে থেকে বসেছে।</p>'+table(['রোল','নাম','অবস্থা','উৎস'],L.map(s=>[bn(s.roll),esc(s.name),seg(s.id,ATT[s.id].s,'s'),ATT[s.id].src==='ডিভাইস'?pill('ডিভাইস','fp'):pill('হাতে','')]))}
  else{$('res').innerHTML=table(['আইডি','নাম','পদবী','অবস্থা','উৎস'],TCH.map(t=>[t.id,esc(t.name),esc(t.des),seg(t.id,ATTT[t.id].s,'t'),ATTT[t.id].src==='ডিভাইস'?pill('ডিভাইস','fp'):pill('হাতে','')]))}};
ACT.mk=t=>{const m=t.dataset.k==='s'?ATT:ATTT;m[t.dataset.id]={s:t.dataset.v,src:'হাতে'};R.att()};
ACT.allP=()=>{if(U.att.tab==='s')STU.filter(s=>s.cls===U.att.c&&s.sec===U.att.s).forEach(s=>ATT[s.id]={s:'P',src:'হাতে'});else TCH.forEach(t=>ATTT[t.id]={s:'P',src:'হাতে'});R.att()};
ACT.attSave=()=>{log('হাজিরা সংরক্ষিত ('+(U.att.tab==='s'?CL[U.att.c].n+' '+U.att.s:'শিক্ষক')+')');$('res').insertAdjacentHTML('afterbegin','<p class="msgok">হাজিরা সংরক্ষিত হয়েছে।</p>')};

/* ---------- পরীক্ষা ও ফলাফল ---------- */
V.exm=()=>{const u=U.exm;let h='<h2 class="pt">পরীক্ষা ও ফলাফল</h2>'+tabs([['list','পরীক্ষা তালিকা'],['entry','নম্বর এন্ট্রি'],['sheet','ফলাফল শিট']],u.tab,'exmTab');
  if(u.tab==='list')return h+'<form id="ef" class="bar"><div><label for="en">নতুন পরীক্ষার নাম</label><input id="en" required></div><button class="b" type="submit">+ যোগ করুন</button></form><div id="res"></div>';
  return h+'<div class="bar"><div><label for="ee">পরীক্ষা</label><select id="ee" data-ch="exE">'+EX.map(x=>'<option value="'+x.id+'"'+(x.id===u.e?' selected':'')+'>'+esc(x.n)+'</option>').join('')+'</select></div><div><label for="ec">শ্রেণি</label><select id="ec" data-ch="exC">'+clsOpts(u.c)+'</select></div><div><label for="es">শাখা</label><select id="es" data-ch="exS">'+secOpts(u.c,u.s)+'</select></div>'+(u.tab==='entry'?'<button class="b" data-act="exSave">নম্বর সংরক্ষণ</button>':'')+'</div><div id="res"></div>'};
ACT.exmTab=t=>{U.exm.tab=t.dataset.t;go('exm')};
CH.exE=t=>{U.exm.e=+t.value;R.exm()};
CH.exC=t=>{U.exm.c=+t.value;U.exm.s=CL[U.exm.c].secs[0];$('es').innerHTML=secOpts(U.exm.c,U.exm.s);R.exm()};
CH.exS=t=>{U.exm.s=t.value;R.exm()};
SUB.ef=f=>{EX.push({id:EX.length+1,n:$('en').value.trim(),pub:false});log('নতুন পরীক্ষা: '+$('en').value);f.reset();R.exm()};
ACT.pubT=t=>{const x=EX.find(e=>e.id===+t.dataset.id);x.pub=!x.pub;log('ফলাফল '+(x.pub?'প্রকাশ':'প্রত্যাহার')+': '+x.n);R.exm()};
ACT.exSave=()=>{log('নম্বর সংরক্ষিত: '+CL[U.exm.c].n+' '+U.exm.s);$('res').insertAdjacentHTML('afterbegin','<p class="msgok">নম্বর সংরক্ষিত হয়েছে।</p>')};
R.exm=()=>{const u=U.exm;
  if(u.tab==='list'){$('res').innerHTML=table(['পরীক্ষা','ওয়েবসাইটে ফলাফল','কাজ'],EX.map(x=>[esc(x.n),x.pub?pill('প্রকাশিত','ok'):pill('অপ্রকাশিত','warn'),'<button class="b o s" data-act="pubT" data-id="'+x.id+'">'+(x.pub?'প্রত্যাহার':'প্রকাশ করুন')+'</button>']))+'<p class="note">প্রকাশ করলে ওয়েবসাইটের "পাবলিক পরীক্ষার ফলাফল" পেজে যুক্ত হয়।</p>';return}
  const L=STU.filter(s=>s.cls===u.c&&s.sec===u.s),subs=subsOf(u.c);
  if(u.tab==='entry'){$('res').innerHTML='<p class="note">প্রতি বিষয়ে পূর্ণমান ১০০। নম্বর লিখলেই মোট, জিপিএ ও ফলাফল নিজে থেকে বসে। ৩৩ এর কম হলে লাল হয়।</p><div class="sc"><table class="dt"><thead><tr><th>রোল</th><th>নাম</th>'+subs.map(x=>'<th>'+esc(x)+'</th>').join('')+'<th>মোট</th><th>জিপিএ</th><th>ফল</th></tr></thead><tbody>'+L.map(s=>{const r=calc(u.e,s);return '<tr><td>'+bn(s.roll)+'</td><td>'+esc(s.name)+'</td>'+subs.map((x,i)=>'<td><input type="number" min="0" max="100" class="mk'+(gp(r.ms[i])[2]===0?' bad':'')+'" data-in="mk" data-s="'+s.id+'" data-i="'+i+'" value="'+r.ms[i]+'"></td>').join('')+'<td id="tot_'+s.id+'">'+bn(r.tot)+'</td><td id="gpa_'+s.id+'">'+bn(r.gpa.toFixed(2))+'</td><td id="res_'+s.id+'">'+(r.pass?pill('উত্তীর্ণ','ok'):pill('অনুত্তীর্ণ','bad'))+'</td></tr>'}).join('')+'</tbody></table></div>';return}
  const rs=L.map(s=>({s,r:calc(u.e,s)})).sort((a,b)=>(b.r.pass-a.r.pass)||(b.r.gpa-a.r.gpa)||(b.r.tot-a.r.tot));
  const ps=rs.filter(x=>x.r.pass).length,ap=rs.filter(x=>x.r.gpa===5).length;
  $('res').innerHTML='<p class="note">পাস '+bn(ps)+'/'+bn(rs.length)+' · পাসের হার '+bn(rs.length?Math.round(ps/rs.length*100):0)+'% · জিপিএ ৫.০০: '+bn(ap)+' জন (নিজে থেকে হিসাব)</p>'+table(['মেধাক্রম','রোল','নাম','মোট','জিপিএ','গ্রেড','ফল','মার্কশিট'],rs.map((x,i)=>[x.r.pass?bn(i+1):'—',bn(x.s.roll),esc(x.s.name),bn(x.r.tot),bn(x.r.gpa.toFixed(2)),x.r.letter,x.r.pass?pill('উত্তীর্ণ','ok'):pill('অনুত্তীর্ণ','bad'),'<button class="lk" data-act="stuView" data-id="'+x.s.id+'">দেখুন</button>']))};
IN.mk=t=>{const s=STU.find(x=>x.id===t.dataset.s),sub=subsOf(s.cls)[+t.dataset.i];let v=Math.max(0,Math.min(100,+t.value||0));MK[U.exm.e+'|'+s.id+'|'+sub]=v;
  const r=calc(U.exm.e,s);t.classList.toggle('bad',gp(v)[2]===0);$('tot_'+s.id).textContent=bn(r.tot);$('gpa_'+s.id).textContent=bn(r.gpa.toFixed(2));$('res_'+s.id).innerHTML=r.pass?pill('উত্তীর্ণ','ok'):pill('অনুত্তীর্ণ','bad')};

/* ---------- ফি ও পেমেন্ট ---------- */
V.fee=()=>{const u=U.fee;let h='<h2 class="pt">ফি ও পেমেন্ট</h2>'+tabs([['col','ফি আদায়'],['his','পেমেন্ট ইতিহাস'],['due','বকেয়া তালিকা']],u.tab,'feeTab');
  if(u.tab==='col')return h+'<div class="bar"><div><label for="fid">শিক্ষার্থীর আইডি</label><input id="fid" data-in="feeId" value="'+esc(u.id)+'" placeholder="যেমন: '+(STU[10]||{id:yr()+'00001'}).id+'"></div></div><div id="res"></div>';
  if(u.tab==='due')return h+'<div class="bar"><div><label for="dc">শ্রেণি</label><select id="dc" data-ch="dueC">'+clsOpts(u.dc||'',1)+'</select></div><button class="b o" data-act="dueSms">বকেয়াদারদের এসএমএস</button></div><div id="res"></div>';
  return h+'<div id="res"></div>'};
ACT.feeTab=t=>{U.fee.tab=t.dataset.t;go('fee')};
IN.feeId=t=>{U.fee.id=t.value.trim();R.fee()};
CH.dueC=t=>{U.fee.dc=t.value;R.fee()};
ACT.dueSms=()=>{U.msg.aud='due';U.msg.tpl='due';U.msg.text=null;go('msg')};
R.fee=()=>{const u=U.fee;
  if(u.tab==='his'){$('res').innerHTML=table(['রসিদ','তারিখ','শিক্ষার্থী','বিবরণ','টাকা','মাধ্যম','রসিদ'],PAY.map((p,i)=>{const s=STU.find(x=>x.id===p.sid);return [p.rc,p.date,esc(s?s.name:p.sid),esc(p.what),taka(p.amt),p.mode,'<button class="lk" data-act="rcpt" data-i="'+i+'">দেখুন</button>']}))+'<p class="note">আজ আদায়: <b>'+taka(PAY.filter(p=>p.date===TODAY).reduce((a,p)=>a+p.amt,0))+'</b></p>';return}
  if(u.tab==='due'){const L=STU.filter(s=>dueAmt(s)>0&&(!u.dc||String(s.cls)===u.dc));
    $('res').innerHTML=table(['আইডি','নাম','শ্রেণি','বকেয়া মাস','বকেয়া'],L.map(s=>{const m=dueM(s);return [s.id,esc(s.name),CL[s.cls].n,MONTHS[m[0]]+(m.length>1?' থেকে '+MONTHS[m[m.length-1]]:''),taka(dueAmt(s))]}))+'<p class="note">মোট বকেয়া: <b>'+taka(L.reduce((a,s)=>a+dueAmt(s),0))+'</b></p>';return}
  const s=STU.find(x=>x.id===u.id);
  if(!u.id){$('res').innerHTML='<p class="note">আইডি লিখলে শিক্ষার্থীর তথ্য ও বকেয়া নিজে থেকে বসবে।</p>';return}
  if(!s){$('res').innerHTML='<p class="msgerr">এই আইডির কোনো শিক্ষার্থী পাওয়া যায়নি।</p>';return}
  const dm=dueM(s),fee=CL[s.cls].fee;if(!u.n||u.n>dm.length)u.n=dm.length;
  $('res').innerHTML='<dl class="dl"><dt>নাম</dt><dd>'+esc(s.name)+'</dd><dt>শ্রেণি / শাখা / রোল</dt><dd>'+CL[s.cls].n+' / '+s.sec+' / '+bn(s.roll)+'</dd><dt>মাসিক ফি</dt><dd>'+taka(fee)+'</dd><dt>বকেয়া মাস</dt><dd>'+bn(dm.length)+' টি</dd></dl>'+
    '<div class="bar" style="margin-top:12px"><div><label for="fn">কত মাসের বেতন</label><select id="fn" data-ch="feeN">'+Array.from({length:dm.length+1},(_,i)=>'<option value="'+i+'"'+(i===u.n?' selected':'')+'>'+bn(i)+' মাস</option>').join('')+'</select></div><div><label for="fm">মাধ্যম</label><select id="fm"><option>নগদ</option><option>বিকাশ</option><option>নগদ (Nagad)</option><option>ব্যাংক</option></select></div></div>'+
    '<div>অন্যান্য ফি:'+OTH.map((o,i)=>'<label class="chk"><input type="checkbox" data-ch="feeH" data-i="'+i+'"'+(u.h[i]?' checked':'')+'> '+esc(o.n)+' ('+taka(o.a)+')</label>').join('')+'</div>'+
    '<p style="font-size:18px">মোট: <b id="ftot"></b></p><button class="b" data-act="collect">আদায় করুন</button>';
  feeTot()};
function feeTot(){const s=STU.find(x=>x.id===U.fee.id);if(!s||!$('ftot'))return;let t=U.fee.n*CL[s.cls].fee;OTH.forEach((o,i)=>{if(U.fee.h[i])t+=o.a});$('ftot').textContent=taka(t);return t}
CH.feeN=t=>{U.fee.n=+t.value;feeTot()};
CH.feeH=t=>{U.fee.h[t.dataset.i]=t.checked;feeTot()};
ACT.collect=()=>{const s=STU.find(x=>x.id===U.fee.id),dm=dueM(s),n=U.fee.n;let what=[];
  const amt=feeTot();if(!amt){$('res').insertAdjacentHTML('afterbegin','<p class="msgerr">আদায়ের জন্য কিছু বাছাই করুন।</p>');return}
  if(n>0){what.push(MONTHS[dm[0]]+(n>1?' থেকে '+MONTHS[dm[n-1]]:'')+' মাসের বেতন');s.paidTo=dm[n-1]}
  OTH.forEach((o,i)=>{if(U.fee.h[i])what.push(o.n)});
  const p={rc:'RC-২০২৬-'+bn(pad(PAY.length+1,4)),sid:s.id,date:TODAY,what:what.join(', '),amt,mode:$('fm').value};PAY.push(p);log('ফি আদায়: '+s.name+' '+taka(amt));
  U.fee.n=0;U.fee.h={};R.fee();ACT.rcpt({dataset:{i:PAY.length-1}})};
ACT.rcpt=t=>{const p=PAY[+t.dataset.i],s=STU.find(x=>x.id===p.sid);
  modal('<div class="cert"><h4>ফি আদায়ের রসিদ</h4><b>'+esc(S.name)+'</b><br>রসিদ নং: '+p.rc+' · তারিখ: '+p.date+'<br>শিক্ষার্থী: '+esc(s?s.name:p.sid)+' ('+p.sid+')<br>বিবরণ: '+esc(p.what)+'<br>টাকা: <b>'+taka(p.amt)+'</b> ('+p.mode+')<div class="sig"><span>আদায়কারী: '+ROLE+'</span><span>স্বাক্ষর</span></div></div><p class="note">ডেমো প্রিভিউ। ওয়ার্ডপ্রেসে এটা প্রিন্ট ও পিডিএফ হবে।</p>')};
AFTER.fee=()=>{if(U.fee.tab==='col'&&U.fee.id)$('fid').focus()};

/* ---------- ক্লাস রুটিন ---------- */
V.rtn=()=>'<h2 class="pt">ক্লাস রুটিন</h2><div class="bar"><div><label for="rc">শ্রেণি</label><select id="rc" data-ch="rtC">'+clsOpts(U.rtn.c)+'</select></div></div><div id="res"></div>';
CH.rtC=t=>{U.rtn.c=+t.value;R.rtn()};
R.rtn=()=>{const ci=U.rtn.c,g=rout(ci),sb=subsOf(ci);
  $('res').innerHTML='<div class="sc"><table class="dt rtg"><thead><tr><th>বার</th>'+PTIME.map((p,i)=>'<th>'+bn(i+1)+'ম ঘণ্টা<br><small>'+p+'</small></th>').join('')+'</tr></thead><tbody>'+DAYS.map((d,di)=>'<tr><td><b>'+d+'</b></td>'+PTIME.map((p,pi)=>'<td><select data-ch="rtCell" data-d="'+di+'" data-p="'+pi+'">'+sb.map(x=>'<option'+(x===g[di][pi]?' selected':'')+'>'+esc(x)+'</option>').join('')+'</select><small>'+esc(SUBT[g[di][pi]]||'')+'</small></td>').join('')+'</tr>').join('')+'</tbody></table></div><p class="note">বিষয় বাছলে শিক্ষকের নাম নিজে থেকে বসে। শুক্রবার বন্ধ।</p>'};
CH.rtCell=t=>{rout(U.rtn.c)[+t.dataset.d][+t.dataset.p]=t.value;log('রুটিন বদল: '+CL[U.rtn.c].n);R.rtn()};

/* ---------- ভর্তি আবেদন ---------- */
V.app=()=>'<h2 class="pt">ভর্তি আবেদন</h2><p class="note">ওয়েবসাইটের "ভর্তি ফরম" থেকে আসা আবেদন এখানে জমা হয়।</p><div id="res"></div>';
R.app=()=>{$('res').innerHTML=table(['আবেদন নং','নাম','পিতা','শ্রেণি','মোবাইল','অবস্থা','কাজ'],APPS.map((a,i)=>[a.no,esc(a.n),esc(a.f),CL[a.cls].n,esc(a.mob),a.st==='p'?pill('অপেক্ষমাণ','warn'):a.st==='ok'?pill('অনুমোদিত','ok')+'<br><small>আইডি: '+a.id+'</small>':pill('বাতিল','bad'),a.st==='p'?'<button class="b s" data-act="appOk" data-i="'+i+'">অনুমোদন</button> <button class="b r s" data-act="appNo" data-i="'+i+'">বাতিল</button>':'']))};
ACT.appOk=t=>{const a=APPS[+t.dataset.i],s=mkStu({cls:a.cls,sec:(CL[a.cls].secs[0]||'A'),sex:a.sex,name:a.n,father:a.f,mother:a.mother||'—',dob:a.dob||'—',addr:a.addr||'—',mob:a.mob,paidTo:CURM});ATT[s.id]={s:'A',src:'হাতে'};a.st='ok';a.id=s.id;log('ভর্তি অনুমোদন: '+a.n+' ('+s.id+')');R.app()};
ACT.appNo=t=>{APPS[+t.dataset.i].st='no';log('ভর্তি বাতিল: '+APPS[+t.dataset.i].n);R.app()};

/* ---------- নোটিশ ও ইভেন্ট ---------- */
V.ntc=()=>'<h2 class="pt">নোটিশ ও ইভেন্ট</h2><form id="nf" class="fg"><div class="full"><label for="nt">নোটিশের শিরোনাম</label><input id="nt" required></div><div><label for="na">কাদের জন্য</label><select id="na"><option>সবাই</option><option>অভিভাবক</option><option>শিক্ষক</option><option>শিক্ষার্থী</option></select></div><div><label class="chk" style="margin-top:22px"><input type="checkbox" id="nw" checked> ওয়েবসাইটে প্রকাশ</label></div><div class="full"><button class="b" type="submit">প্রকাশ করুন</button></div></form><h3 class="st">নোটিশ</h3><div id="res"></div><h3 class="st">ইভেন্ট</h3><form id="vf" class="bar"><div><label for="vt">ইভেন্টের নাম</label><input id="vt" required></div><div><label for="vd">তারিখ</label><input type="date" id="vd" required></div><button class="b" type="submit">+ যোগ</button></form><div id="res2"></div>';
R.ntc=()=>{$('res').innerHTML=table(['তারিখ','শিরোনাম','কাদের জন্য','ওয়েবসাইট','কাজ'],NOT.map((n,i)=>[n.d,esc(n.t),n.aud,n.web?pill('প্রকাশিত','ok'):pill('শুধু ভেতরে',''),'<button class="b r s" data-act="ntDel" data-i="'+i+'">মুছুন</button>']));
  $('res2').innerHTML=table(['তারিখ','ইভেন্ট','কাজ'],EVT.map((e,i)=>[e.d,esc(e.t),'<button class="b r s" data-act="evDel" data-i="'+i+'">মুছুন</button>']))};
SUB.nf=f=>{NOT.unshift({d:TODAY,t:$('nt').value.trim(),aud:$('na').value,web:$('nw').checked});log('নোটিশ প্রকাশ: '+$('nt').value);f.reset();$('nw').checked=true;R.ntc()};
SUB.vf=f=>{const d=$('vd').value.split('-');EVT.push({d:bn(d[2]+'/'+d[1]+'/'+d[0]),t:$('vt').value.trim()});log('নতুন ইভেন্ট: '+$('vt').value);f.reset();R.ntc()};
ACT.ntDel=t=>del2(t,()=>{log('নোটিশ মুছেছে: '+NOT[+t.dataset.i].t);NOT.splice(+t.dataset.i,1);R.ntc()});
ACT.evDel=t=>del2(t,()=>{EVT.splice(+t.dataset.i,1);R.ntc()});

/* ---------- বার্তা ---------- */
const TPL={abs:'{নাম} আজ ({তারিখ}) অনুপস্থিত। — {প্রতিষ্ঠান}',due:'{নাম} এর {মাস} মাসের বেতন বকেয়া। পরিমাণ {পরিমাণ} টাকা। — {প্রতিষ্ঠান}',ntc:'নোটিশ: {প্রতিষ্ঠান} আগামীকাল সকাল ৮টায় অভিভাবক সমাবেশ। সবার উপস্থিতি কাম্য।'};
function rcpts(){const m=U.msg;let L=[];
  if(m.aud==='all')L=STU.map(s=>({n:s.name,mob:s.mob,s}));
  else if(m.aud==='cls')L=STU.filter(s=>s.cls===m.c).map(s=>({n:s.name,mob:s.mob,s}));
  else if(m.aud==='abs')L=STU.filter(s=>ATT[s.id].s==='A').map(s=>({n:s.name,mob:s.mob,s}));
  else if(m.aud==='due')L=STU.filter(s=>dueAmt(s)>0).map(s=>({n:s.name,mob:s.mob,s}));
  else L=TCH.map(t=>({n:t.name,mob:t.mob,s:null}));return L}
const fillT=(t,r)=>t.replace('{নাম}',r?r.n:'').replace('{তারিখ}',TODAY).replace('{প্রতিষ্ঠান}',S.name).replace('{মাস}',r&&r.s&&dueM(r.s).length?MONTHS[dueM(r.s)[0]]:'').replace('{পরিমাণ}',r&&r.s?bn(dueAmt(r.s)):'');
V.msg=()=>{const m=U.msg;if(m.text===null)m.text=TPL[m.tpl]||TPL.abs;
  return '<h2 class="pt">বার্তা (এসএমএস)</h2><div class="fg"><div><label for="ma">কাদের পাঠাবেন</label><select id="ma" data-ch="msgA"><option value="all"'+(m.aud==='all'?' selected':'')+'>সব অভিভাবক</option><option value="cls"'+(m.aud==='cls'?' selected':'')+'>নির্দিষ্ট শ্রেণি</option><option value="abs"'+(m.aud==='abs'?' selected':'')+'>আজ অনুপস্থিতদের অভিভাবক</option><option value="due"'+(m.aud==='due'?' selected':'')+'>বকেয়াদারদের অভিভাবক</option><option value="tch"'+(m.aud==='tch'?' selected':'')+'>শিক্ষক ও কর্মচারী</option></select></div><div><label for="mc">শ্রেণি</label><select id="mc" data-ch="msgC"'+(m.aud==='cls'?'':' disabled')+'>'+clsOpts(m.c)+'</select></div><div><label for="mt">টেমপ্লেট</label><select id="mt" data-ch="msgT"><option value="abs"'+(m.tpl==='abs'?' selected':'')+'>অনুপস্থিতি</option><option value="due"'+(m.tpl==='due'?' selected':'')+'>ফি বকেয়া</option><option value="ntc"'+(m.tpl==='ntc'?' selected':'')+'>নোটিশ</option></select></div><div></div><div class="full"><label for="mx">বার্তা</label><textarea id="mx" rows="3" data-in="msgX">'+esc(m.text)+'</textarea></div><div class="full" id="mi"></div><div class="full"><button class="b" data-act="msgSend">পাঠান</button></div></div><h3 class="st">পাঠানো বার্তার লগ</h3><div id="res"></div>'};
function msgInfo(){const L=rcpts(),len=U.msg.text.length,parts=len<=70?1:Math.ceil(len/67);
  $('mi').innerHTML='<p class="note">প্রাপক: <b>'+bn(L.length)+' জন</b> · বর্ণ '+bn(len)+' · প্রতি জনের জন্য '+bn(parts)+' টি এসএমএস (বাংলায় প্রতি এসএমএসে ৭০ বর্ণ)</p><div class="ck" style="--c:#1565c0"><b>প্রথম প্রাপকের প্রিভিউ:</b><br>'+esc(fillT(U.msg.text,L[0]||null))+'</div>'}
R.msg=()=>{$('res').innerHTML=table(['সময়','প্রাপক','সংখ্যা','বার্তা','অবস্থা'],MSGS.map(x=>[x.t,esc(x.aud),bn(x.n)+' জন ('+bn(x.n*x.parts)+' এসএমএস)',esc(x.text),pill(x.st,'warn')]));msgInfo()};
CH.msgA=t=>{U.msg.aud=t.value;$('mc').disabled=t.value!=='cls';msgInfo()};
CH.msgC=t=>{U.msg.c=+t.value;msgInfo()};
CH.msgT=t=>{U.msg.tpl=t.value;U.msg.text=TPL[t.value];$('mx').value=U.msg.text;msgInfo()};
IN.msgX=t=>{U.msg.text=t.value;msgInfo()};
ACT.msgSend=()=>{const L=rcpts();if(!L.length||!U.msg.text.trim())return;const len=U.msg.text.length;
  MSGS.unshift({t:nowT(),aud:$('ma').selectedOptions[0].text,n:L.length,parts:len<=70?1:Math.ceil(len/67),text:U.msg.text,st:'ডেমো: এসএমএস গেটওয়ে যুক্ত নয়'});log('বার্তা: '+L.length+' জন');R.msg()};

/* ---------- রিপোর্ট ---------- */
V.rep=()=>'<h2 class="pt">রিপোর্ট</h2><div class="bar"><div><label for="rtsel">রিপোর্ট</label><select id="rtsel" data-ch="repT"><option value="stu">শিক্ষার্থী তালিকা</option><option value="att">আজকের উপস্থিতি</option><option value="due">বকেয়া</option><option value="pay">ফি আদায়</option><option value="res">ফলাফল সারাংশ</option></select></div><div><label for="rcc">শ্রেণি</label><select id="rcc" data-ch="repC">'+clsOpts(U.rep.c,1)+'</select></div><button class="b o" data-act="repCopy">CSV কপি</button></div><div id="res"></div>';
let REP=[];
R.rep=()=>{const t=U.rep.t,c=U.rep.c,L=STU.filter(s=>!c||String(s.cls)===c);let head,rows;
  if(t==='stu'){head=['আইডি','নাম','শ্রেণি','শাখা','রোল','অভিভাবকের মোবাইল'];rows=L.map(s=>[s.id,s.name,CL[s.cls].n,s.sec,bn(s.roll),s.mob])}
  else if(t==='att'){head=['আইডি','নাম','শ্রেণি','অবস্থা','উৎস'];rows=L.map(s=>[s.id,s.name,CL[s.cls].n,{P:'উপস্থিত',L:'দেরিতে',A:'অনুপস্থিত'}[ATT[s.id].s],ATT[s.id].src])}
  else if(t==='due'){head=['আইডি','নাম','শ্রেণি','বকেয়া (৳)'];rows=L.filter(s=>dueAmt(s)).map(s=>[s.id,s.name,CL[s.cls].n,bn(dueAmt(s))])}
  else if(t==='pay'){head=['রসিদ','তারিখ','শিক্ষার্থী','বিবরণ','টাকা','মাধ্যম'];rows=PAY.map(p=>[p.rc,p.date,p.sid,p.what,bn(p.amt),p.mode])}
  else{head=['শ্রেণি','শিক্ষার্থী','পাস','পাসের হার','জিপিএ ৫.০০'];rows=CL.map((cl,i)=>{const l=STU.filter(s=>s.cls===i),r=l.map(s=>calc(U.rep.e,s)),p=r.filter(x=>x.pass).length;return [cl.n,bn(l.length),bn(p),bn(l.length?Math.round(p/l.length*100):0)+'%',bn(r.filter(x=>x.gpa===5).length)]})}
  REP=[head].concat(rows);$('res').innerHTML=table(head,rows)};
CH.repT=t=>{U.rep.t=t.value;R.rep()};CH.repC=t=>{U.rep.c=t.value;R.rep()};
ACT.repCopy=t=>{const txt=REP.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n');
  const ok=()=>{t.textContent='কপি হয়েছে'},bad=()=>{t.textContent='কপি করা যায়নি'};
  if(navigator.clipboard)navigator.clipboard.writeText(txt).then(ok,bad);else bad()};

/* ---------- ফিঙ্গার মেশিন ---------- */
const lateMin=()=>{const p=DS.late.split(':');return (+p[0])*60+(+p[1])};
const hm=m=>bn(pad(Math.floor(m/60),2)+':'+pad(m%60,2));
V.dev=()=>{const fpc=STU.filter(s=>s.fp).length,fco=STU.filter(s=>!s.fp&&s.fc).length;
  return '<h2 class="pt">ফিঙ্গার মেশিন</h2><div class="cards"><div class="kcard" style="--c:#0b7a3e"><b>'+bn(DEV.length)+'</b><span>ডিভাইস অনলাইন</span></div><div class="kcard" style="--c:#1565c0"><b>'+bn(fpc)+'</b><span>আঙুলের ছাপে</span></div><div class="kcard" style="--c:#6a2a9a"><b>'+bn(fco)+'</b><span>শুধু ফেসে (ছাপ নেই)</span></div><div class="kcard" style="--c:#f59e0b"><b>'+bn(PUN.length)+'</b><span>আজকের নতুন পাঞ্চ</span></div></div>'+
  '<h3 class="st">সংযোগ সেটিং</h3><div class="fg"><div><label for="dm">ডিভাইসের মডেল</label><select id="dm" data-ch="dsM">'+['ZKTeco (ADMS পুশ)','Hikvision (ISAPI)','অন্য ব্র্যান্ড (সাধারণ API)'].map(x=>'<option'+(x===DS.model?' selected':'')+'>'+x+'</option>').join('')+'</select></div><div><label for="dl">দেরির সময়সীমা</label><input type="time" id="dl" value="'+DS.late+'" data-ch="dsL"></div><div><label for="du">সার্ভার ঠিকানা (ডিভাইসে বসাবেন)</label><input id="du" value="'+esc(DS.url)+'" readonly></div><div><label for="dk">API কী</label><input id="dk" value="'+esc(DS.key)+'" readonly></div><div class="full"><p class="note">ডিভাইসের PIN হবে শিক্ষার্থী বা শিক্ষকের আইডি। আঙুলের ছাপ না থাকলে ফেস ডিভাইসের পাঞ্চ ধরা হয়। দেরির সময়সীমা বদলালে হাজিরায় সাথে সাথে বদলায়।</p></div></div>'+
  '<h3 class="st">ডিভাইস</h3><div id="dvl"></div><form id="df" class="bar"><div><label for="dn">নাম</label><input id="dn" required></div><div><label for="dt2">ধরন</label><select id="dt2"><option>ফিঙ্গারপ্রিন্ট</option><option>ফেস রিকগনিশন</option></select></div><div><label for="dlc">অবস্থান</label><input id="dlc" required></div><div><label for="dsn">সিরিয়াল নম্বর (SN)</label><input id="dsn" placeholder="মেশিনের পেছনে লেখা"></div><button class="b" type="submit">+ ডিভাইস যোগ</button></form>'+
  (DEMO?'<div class="bar"><button class="b" data-act="punch">ডিভাইসে নতুন পাঞ্চ (সিমুলেশন)</button></div>':'')+'<div id="res"></div>'+
  '<h3 class="st">কে কোন পদ্ধতিতে পাঞ্চ দেবে</h3><div class="bar"><div><label for="dg">দল</label><select id="dg" data-ch="devG"><option value="t"'+(U.dev.g==='t'?' selected':'')+'>শিক্ষক ও কর্মচারী</option>'+CL.map((c,i)=>'<option value="'+i+'"'+(String(U.dev.g)===String(i)?' selected':'')+'>'+c.n+' শ্রেণি</option>').join('')+'</select></div></div><div id="enr"></div>'};
R.dev=()=>{
  $('dvl').innerHTML=table(['ডিভাইস','ধরন','অবস্থান','SN','অবস্থা','কাজ'],DEV.map((d,i)=>[esc(d.n),pill(d.type,d.type==='ফিঙ্গারপ্রিন্ট'?'fp':'fc'),esc(d.loc),esc(d.sn||'—'),pill('অনলাইন','ok'),'<button class="b r s" data-act="dvDel" data-i="'+i+'">মুছুন</button>']));
  $('res').innerHTML='<h3 class="st">লাইভ পাঞ্চ</h3>'+table(['সময়','নাম','পদ্ধতি','অবস্থা'],PUN.slice().reverse().map(p=>[hm(p.m),esc(p.n),pill(p.fp?'আঙুলের ছাপ':'ফেস',p.fp?'fp':'fc'),p.m>lateMin()?pill('দেরিতে','warn'):pill('উপস্থিত','ok')]));
  const g=U.dev.g,L=g==='t'?TCH:STU.filter(s=>String(s.cls)===String(g));
  $('enr').innerHTML=table(['নাম','আঙুলের ছাপ','ফেস','ব্যবহৃত পদ্ধতি'],L.map(x=>['<span>'+esc(x.name)+'</span>','<label class="chk"><input type="checkbox" data-ch="enr" data-k="fp" data-id="'+x.id+'"'+(x.fp?' checked':'')+'> আছে</label>','<label class="chk"><input type="checkbox" data-ch="enr" data-k="fc" data-id="'+x.id+'"'+(x.fc?' checked':'')+'> আছে</label>',pill(x.fp?'আঙুলের ছাপ':'ফেস',x.fp?'fp':'fc')]))};
CH.dsM=t=>{DS.model=t.value;log('ডিভাইস মডেল: '+t.value)};
CH.dsL=t=>{DS.late=t.value||'08:15';log('দেরির সময়সীমা: '+DS.late);R.dev()};
CH.devG=t=>{U.dev.g=t.value;R.dev()};
CH.enr=t=>{const x=TCH.find(a=>a.id===t.dataset.id)||STU.find(a=>a.id===t.dataset.id);x[t.dataset.k]=t.checked;if(!x.fp&&!x.fc){x.fc=true}log('ডিভাইস নিবন্ধন বদল: '+x.name);R.dev()};
SUB.df=f=>{DEV.push({n:$('dn').value.trim(),type:$('dt2').value,loc:$('dlc').value.trim(),sn:$('dsn').value.trim()});log('নতুন ডিভাইস: '+$('dn').value);f.reset();R.dev()};
ACT.dvDel=t=>{DEV.splice(+t.dataset.i,1);R.dev()};
ACT.punch=()=>{let x=STU.find(s=>ATT[s.id].s==='A'&&(s.fp||s.fc)),m=ATT,isT=false;
  if(!x){x=TCH.find(s=>ATTT[s.id].s==='A');m=ATTT;isT=true}
  if(!x){return}
  clock+=3;const late=clock>lateMin();m[x.id]={s:late?'L':'P',src:'ডিভাইস'};PUN.push({m:clock,n:x.name,fp:x.fp});log('ডিভাইস পাঞ্চ: '+x.name);go('dev')};
AFTER.dev=()=>{};

/* ---------- সেটআপ ---------- */
V.set=()=>'<h2 class="pt">ওয়েবসাইট ও সেটআপ</h2>'+tabs([['info','প্রতিষ্ঠানের তথ্য'],['grade','গ্রেড স্কেল'],['fees','ফি খাত'],['perm','ভূমিকা ও অনুমতি'],['web','ওয়েবসাইট'],['chk','চেকলিস্ট'],['log','কার্যলগ ও ব্যাকআপ']].concat(DEMO?[]:[['acc','লগইন অ্যাকাউন্ট']]),U.set.tab,'setTab')+'<div id="res"></div>';
ACT.setTab=t=>{U.set.tab=t.dataset.t;go('set')};
R.set=()=>{const t=U.set.tab,r=$('res');
  if(t==='info'){const F=[['name','প্রতিষ্ঠানের নাম'],['sub','উপজেলা, জেলা (ব্যানারে)'],['name_en','ইংরেজি নাম'],['eiin','EIIN'],['road','সড়কের বিবরণ'],['ward','ওয়ার্ড নম্বর'],['union','ইউনিয়ন/পৌরসভা'],['po','পোস্ট অফিস'],['pc','পোস্ট কোড'],['ps','পুলিশ স্টেশন'],['upazila','উপজেলা'],['district','জেলা'],['division','বিভাগ'],['phone','টেলিফোন'],['email','ইমেইল'],['web','ওয়েবসাইট'],['year','শিক্ষাবর্ষ']];
    r.innerHTML='<p class="note">এখানে একবার লিখলে ওয়েবসাইটের ব্যানার, পরিচিতি, যোগাযোগ, রসিদ, সার্টিফিকেট ও এসএমএসে নিজে থেকে বসে।</p><div class="fg">'+F.map(f=>'<div><label for="i_'+f[0]+'">'+f[1]+'</label><input id="i_'+f[0]+'" data-in="inf" data-k="'+f[0]+'" value="'+esc(S[f[0]])+'"></div>').join('')+'</div>'}
  else if(t==='grade'){r.innerHTML='<p class="note">নম্বর অনুযায়ী গ্রেড ও পয়েন্ট। বদলালে সব ফলাফল সাথে সাথে নতুন করে হিসাব হয়। কোনো এক বিষয়ে ফেল করলে জিপিএ ০.০০।</p>'+table(['ন্যূনতম নম্বর','গ্রেড','পয়েন্ট'],G.map((g,i)=>['<input type="number" min="0" max="100" style="width:80px" data-in="gs" data-i="'+i+'" data-j="0" value="'+g[0]+'">','<input style="width:70px" data-in="gs" data-i="'+i+'" data-j="1" value="'+esc(g[1])+'">','<input type="number" step="0.5" style="width:80px" data-in="gs" data-i="'+i+'" data-j="2" value="'+g[2]+'">']))}
  else if(t==='fees'){r.innerHTML='<p class="note">মাসিক বেতন "শ্রেণি ও শাখা" থেকে বদলায়। অন্যান্য ফি এখানে:</p>'+table(['ফি খাত','পরিমাণ','কাজ'],OTH.map((o,i)=>['<input data-in="oth" data-i="'+i+'" data-f="n" value="'+esc(o.n)+'">','<input type="number" min="0" style="width:100px" data-in="oth" data-i="'+i+'" data-f="a" value="'+o.a+'">','<button class="b r s" data-act="othDel" data-i="'+i+'">মুছুন</button>']))+'<form id="of" class="bar" style="margin-top:10px"><div><label for="on">নতুন খাত</label><input id="on" required></div><div><label for="oa">পরিমাণ</label><input id="oa" type="number" min="0" required></div><button class="b" type="submit">+ যোগ</button></form>'}
  else if(t==='perm'){r.innerHTML='<p class="note">কোন ভূমিকা কোন মডিউল দেখতে পাবে তা এখানে ঠিক হয়। উপরের "ভূমিকা (ডেমো)" বদলে দেখুন মেনু কীভাবে বদলায়।</p><div class="sc"><table class="dt"><thead><tr><th>মডিউল</th>'+ROLES.map(x=>'<th class="c">'+x+'</th>').join('')+'</tr></thead><tbody>'+MODS.map(m=>'<tr><td>'+m[1]+'</td>'+ROLES.map(x=>'<td class="c"><input type="checkbox" data-ch="perm" data-r="'+x+'" data-m="'+m[0]+'"'+(PERM[x][m[0]]||['dash','pwd','out'].includes(m[0])?' checked':'')+(x==='অ্যাডমিন'||['dash','pwd','out'].includes(m[0])?' disabled':'')+'></td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
  else if(t==='web'){r.innerHTML='<p>ওয়েবসাইটের এই অংশগুলো এখান থেকেই নিয়ন্ত্রণ হয়:</p><p>'+(CFG.editUrl?'<a class="b" href="'+esc(CFG.editUrl)+'">Elementor দিয়ে ওয়েবসাইট এডিট করুন</a>':'<button class="b" data-act="editSite">এডিট মোডে ওয়েবসাইট খুলুন</button>')+'</p><div class="ck">নোটিশ ও ভর্তি আবেদন: "নোটিশ ও ইভেন্ট" ও "ভর্তি আবেদন" মডিউল থেকে</div><div class="ck">ফলাফল প্রকাশ: "পরীক্ষা ও ফলাফল" থেকে এক ক্লিকে</div><div class="ck">প্রতিষ্ঠানের তথ্য: "প্রতিষ্ঠানের তথ্য" ট্যাব থেকে সব জায়গায়</div><div class="ck" style="--c:#f59e0b">মেনু, ব্যানার, লোগো, গ্যালারী, পরিচালক, সাইডবারের লিংক: এডিট মোড (ওয়ার্ডপ্রেসে Elementor ও মেনু/কাস্টমাইজার) দিয়ে সরাসরি বদলানো যাবে</div>'}
  else if(t==='chk'){const C=[['শিক্ষার্থীর তথ্য: নাম, পিতা-মাতা, জন্ম তারিখ, ধর্ম, বিভাগ, জন্ম নিবন্ধন, মুক্তিযোদ্ধার সন্তান','✓ ডেমোতে আছে','#0b7a3e'],['শিক্ষক ও কর্মচারীর তথ্য ও বেতন','✓ ডেমোতে আছে','#0b7a3e'],['হাজিরা: হাতে ও ডিভাইস, দেরি ও অনুপস্থিতি','✓ ডেমোতে আছে','#0b7a3e'],['পরীক্ষা, জিপিএ ও মেধাক্রম, মার্কশিট','✓ ডেমোতে আছে','#0b7a3e'],['ফি আদায়, রসিদ, বকেয়া তালিকা','✓ ডেমোতে আছে','#0b7a3e'],['ভূমিকা অনুযায়ী অনুমতি','✓ ডেমোতে আছে','#0b7a3e'],['কার্যলগ: কে কখন কী বদলেছে','✓ ডেমোতে আছে','#0b7a3e'],['ডেটা ব্যাকআপ ও পুনরুদ্ধার','জিপে হবে (হোস্টিং বা ব্যাকআপ প্লাগইন সহ)','#f59e0b'],['শিক্ষা বোর্ড বা অধিদপ্তরের নির্দিষ্ট ফরম্যাটে ডেটা (যেমন EMIS, বোর্ডের তালিকা)','কর্তৃপক্ষের ফরম্যাট পেলে যোগ হবে','#c62828'],['প্রকৃত এসএমএস গেটওয়ে ও অনলাইন পেমেন্ট','পছন্দের সেবা ঠিক হলে যোগ হবে','#c62828'],['ব্যক্তিগত তথ্যের সুরক্ষা: পাসওয়ার্ড এনক্রিপশন, শুধু অনুমোদিত ভূমিকা দেখতে পারবে','ওয়ার্ডপ্রেসের নিজস্ব নিরাপত্তায় হবে','#f59e0b']];
    r.innerHTML='<p class="note">নির্দিষ্ট কর্তৃপক্ষের সব নিয়ম আমার জানা নেই। এটা সাধারণভাবে যা যা দরকার তার তালিকা। আপনার কর্তৃপক্ষের নিয়ম পেলে মিলিয়ে নেওয়া হবে।</p>'+C.map(c=>'<div class="ck" style="--c:'+c[2]+'"><b>'+c[0]+'</b><br><small>'+c[1]+'</small></div>').join('')}
  else if(t==='acc'){r.innerHTML='<p class="note">শিক্ষক ও শিক্ষার্থীর (অভিভাবকের) জন্য লগইন আইডি তৈরি হয় আইডি নম্বর দিয়ে। যাদের এখনো অ্যাকাউন্ট নেই, শুধু তাদের জন্য নতুন পাসওয়ার্ড তৈরি হবে। পাসওয়ার্ড শুধু একবার দেখানো হয়, তাই তালিকা সাথে সাথে কপি করে রাখুন। কর্মী (সুপার, হিসাবরক্ষক, অফিস সহকারী) তৈরি হয় ওয়ার্ডপ্রেসের Users পেজ থেকে।</p><div class="bar"><button class="b" data-act="prov">নতুন লগইন অ্যাকাউন্ট তৈরি করুন</button></div><div id="provout"></div>'}
  else{r.innerHTML='<div class="bar"><button class="b" data-act="backup">ব্যাকআপ নিন (ডেমো)</button></div>'+table(['সময়','ভূমিকা','কাজ'],LOG.map(l=>[l.t,l.u,esc(l.a)]))}};
IN.inf=t=>{S[t.dataset.k]=t.value;$('inst').textContent=S.name+' · শিক্ষাবর্ষ '+S.year};
IN.gs=t=>{const g=G[+t.dataset.i],j=+t.dataset.j;g[j]=j===1?t.value:(+t.value||0)};
IN.oth=t=>{const o=OTH[+t.dataset.i];o[t.dataset.f]=t.dataset.f==='a'?(+t.value||0):t.value};
ACT.othDel=t=>{OTH.splice(+t.dataset.i,1);R.set()};
SUB.of=f=>{OTH.push({n:$('on').value.trim(),a:+$('oa').value});log('নতুন ফি খাত: '+$('on').value);R.set()};
CH.perm=t=>{PERM[t.dataset.r][t.dataset.m]=t.checked;log('অনুমতি বদল: '+t.dataset.r);if(t.dataset.r===ROLE)nav()};
ACT.prov=t=>{t.disabled=true;t.textContent='তৈরি হচ্ছে…';api('provision',{method:'POST'}).then(d=>{const L=d.created||[];window.__prov=L;$('provout').innerHTML=(L.length?table(['আইডি (ইউজারনেম)','নাম','ধরন','পাসওয়ার্ড'],L.map(x=>[esc(x.id),esc(x.name),x.role,'<code>'+esc(x.password)+'</code>']))+'<div class="bar" style="margin-top:8px"><button class="b o" data-act="provCopy">CSV কপি</button></div>':'<p class="msgok">সবার অ্যাকাউন্ট আগেই তৈরি আছে।</p>');t.disabled=false;t.textContent='নতুন লগইন অ্যাকাউন্ট তৈরি করুন'}).catch(e=>{$('provout').innerHTML='<p class="msgerr">ব্যর্থ: '+esc(e.message||'')+'</p>';t.disabled=false})};
ACT.provCopy=t=>{const txt=['id,name,role,password'].concat((window.__prov||[]).map(x=>[x.id,x.name,x.role,x.password].map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(','))).join('\n');if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>{t.textContent='কপি হয়েছে'})};
ACT.backup=()=>{log('ব্যাকআপ নেওয়া হয়েছে (ডেমো)');R.set()};

/* ---------- পাসওয়ার্ড ---------- */
V.pwd=()=>'<h2 class="pt">পাসওয়ার্ড পরিবর্তন</h2><form id="pf" class="fg"><div class="full"><label for="p0">বর্তমান পাসওয়ার্ড</label><input type="password" id="p0" required></div><div class="full"><label for="p1">নতুন পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)</label><input type="password" id="p1" data-in="pst" required></div><div class="full"><label for="p2">আবার লিখুন</label><input type="password" id="p2" required></div><div class="full" id="pm"></div><div class="full"><button class="b" type="submit">পরিবর্তন করুন</button></div></form>';
IN.pst=t=>{const v=t.value;let s=0;if(v.length>=8)s++;if(/[A-Za-z]/.test(v)&&/\d/.test(v))s++;if(/[^A-Za-z0-9]/.test(v)||v.length>=12)s++;$('pm').innerHTML='<span class="pill '+(s>=3?'ok':s===2?'warn':'bad')+'">শক্তি: '+['খুব দুর্বল','দুর্বল','মাঝারি','শক্তিশালী'][s]+'</span>'};
SUB.pf=()=>{const a=$('p1').value;if(a.length<8){$('pm').innerHTML='<p class="msgerr">পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।</p>';return}
  if(a!==$('p2').value){$('pm').innerHTML='<p class="msgerr">দুটো পাসওয়ার্ড মেলেনি।</p>';return}
  log('পাসওয়ার্ড পরিবর্তন');$('pf').reset();$('pm').innerHTML='<p class="msgok">পাসওয়ার্ড বদলেছে (ডেমো)।</p>'};

/* ---------- লগইন, ভূমিকা ---------- */

/* ---------- সংরক্ষণ, সার্ভার সংযোগ ও বাইরে থেকে ব্যবহারের API ---------- */
const REG={S,CL,TCH,STU,ATT,ATTT,PAY,OTH,EX,SUBS,MK,G,NOT,EVT,APPS,DEV,DS,ROUT,PERM,MSGS,LOG};
const rep=(t,x)=>{if(Array.isArray(t)){t.length=0;(x||[]).forEach(v=>t.push(v))}else{Object.keys(t).forEach(k=>delete t[k]);Object.assign(t,x||{})}};
function ensureAtt(){STU.forEach(s=>{if(!ATT[s.id])ATT[s.id]={s:'A',src:'হাতে'}});TCH.forEach(t=>{if(!ATTT[t.id])ATTT[t.id]={s:'A',src:'হাতে'}})}
function hydrate(o){o=o||{};Object.keys(o).forEach(k=>{if(REG[k]!==undefined)rep(REG[k],o[k])});if(o.PUN)PUN=o.PUN;ensureAtt();API.ver++}
function api(path,o){o=o||{};const h={'Content-Type':'application/json','X-WP-Nonce':CFG.nonce||''};
  return fetch((CFG.rest||'')+path,Object.assign({credentials:'same-origin',headers:h},o)).then(r=>r.text().then(t=>{let j={};try{j=JSON.parse(t)}catch(e){}
    if(!r.ok){const er=new Error(j.message||('HTTP '+r.status));er.data=j;throw er}return j}))}
let last={},timer=null;
const snap=k=>JSON.stringify(REG[k]);
function markClean(){Object.keys(REG).forEach(k=>{last[k]=snap(k)})}
function note(t){const e=$('svnote');if(e)e.textContent=t}
function save(){const ch={};Object.keys(REG).forEach(k=>{const j=snap(k);if(j!==last[k])ch[k]=JSON.parse(j)});
  if(!Object.keys(ch).length)return Promise.resolve();
  return api('state',{method:'POST',body:JSON.stringify({keys:ch})}).then(r=>{Object.keys(ch).forEach(k=>{last[k]=JSON.stringify(ch[k])});
    note(r&&r.denied&&r.denied.length?'এই ভূমিকায় সংরক্ষণের অনুমতি নেই: '+r.denied.join(', '):'সংরক্ষিত ✓')}).catch(e=>note('সংরক্ষণ ব্যর্থ: '+(e.message||'নেটওয়ার্ক সমস্যা')))}
function changed(){API.ver++;if(!DEMO&&API.canSave){note('সংরক্ষণ হচ্ছে…');clearTimeout(timer);timer=setTimeout(save,1000)}}
ACT.site=()=>{if(API.onSite)API.onSite();else location.href=CFG.home||'/'};
ACT.editSite=()=>{if(API.onEditSite)API.onEditSite()};
const TPLH='<div class="app" id="app"><aside class="sd" id="sd"><div class="br"><b id="brT">অ্যাডমিন</b><small id="brS">অ্যাডমিন প্যানেল</small></div><nav id="nav" aria-label="ইআরপি মেনু"></nav></aside><section class="mn"><div class="tp"><button class="hb" type="button" data-act="menu" aria-label="মেনু খুলুন">☰ মেনু</button><span id="inst"></span><span class="sp"></span><span id="svnote" role="status"></span><label for="roleSw" id="roleLbl">ভূমিকা (ডেমো):</label><select id="roleSw"></select></div><div id="mainc"></div></section></div><div class="ov" id="ov"><div class="mod"><button class="x" type="button" data-act="close" aria-label="বন্ধ করুন">×</button><div id="mbody"></div></div></div>';
const API={cfg:CFG,demo:DEMO,ver:0,canSave:false,me:null,
  S,CL,TCH,STU,ATT,ATTT,PAY,OTH,EX,MK,G,NOT,EVT,APPS,DEV,DS,SUBS,ROUT,PERM,
  calc,gp,dueM,dueAmt,subsOf,rout,PTIME,DAYS,MONTHS,CURM,TODAY,bn,esc,yr,pill,attPill,table,taka,ROLES,
  getRole:()=>ROLE,
  hydrate,
  mount(el,opt){opt=opt||{};el.id='erproot';el.innerHTML=TPLH;if(opt.role)ROLE=opt.role;
    $('roleSw').innerHTML=ROLES.map(r=>'<option>'+r+'</option>').join('');$('roleSw').value=ROLE;
    const lock=!!opt.lock||!DEMO;$('roleSw').style.display=$('roleLbl').style.display=lock?'none':'';
    $('roleSw').addEventListener('change',e=>{ROLE=e.target.value;log('ভূমিকা বদল (ডেমো): '+ROLE);go(can(CUR)?CUR:'dash')});
    CUR='dash';go('dash')},
  loadPublic(){return DEMO?Promise.resolve():api('public').then(d=>{hydrate(d.data);API.canSave=false})},
  loadState(){return DEMO?Promise.resolve():api('state').then(d=>{hydrate(d.data);ROLE=d.role;if(d.adms){DS.url=d.adms.url;DS.key=d.adms.key}markClean();API.canSave=true;return d})},
  loadMe(){return DEMO?Promise.resolve():api('me').then(d=>{hydrate(d.data);API.me=d.me;API.canSave=false;return d})},
  login(role,uid,pw){return api('login',{method:'POST',body:JSON.stringify({role,uid,pw})}).then(r=>{if(r.nonce)CFG.nonce=r.nonce;return r})},
  logout(){return api('logout',{method:'POST'}).catch(()=>{}).then(()=>{CFG.nonce=''})},
  submitApp(a){
    if(!DEMO)return api('admission',{method:'POST',body:JSON.stringify(a)});
    const no='ভ-'+bn(yr())+'-'+bn(pad(APPS.length+1,3));
    const d=a.dob?a.dob.split('-'):[];
    APPS.push({no,n:a.name,f:a.father,mother:a.mother||'',cls:+a.cls,mob:a.mob,sex:a.sex,dob:d.length===3?bn(d[2]+'/'+d[1]+'/'+d[0]):'',addr:a.addr||'',en:a.en||'',st:'p'});
    log('ওয়েবসাইট থেকে নতুন ভর্তি আবেদন: '+a.name,'ওয়েবসাইট');API.ver++;
    return Promise.resolve({no});
  }
};
window.MERP=API;
})();
