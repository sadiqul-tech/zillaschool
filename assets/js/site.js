/* ওয়েবসাইটের পেজ, লগইন, অভিভাবক পোর্টাল ও ইআরপির সাথে সংযোগ। ডেটা আসে MERP (erp.js) থেকে। */
(function(){
var M=window.MERP;if(!M)return;
var bn=M.bn,esc=M.esc;
var $=function(id){return document.getElementById(id)};
var q=function(s,r){return (r||document).querySelector(s)};
var qa=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var S=M.S,CL=M.CL,STU=M.STU,TCH=M.TCH;
var SPA=!!($('sitepage')&&q('[data-view="home"]'));
var SH={'প্রভাতি':'Morning','দিবা':'Day'};
function shEn(ci){var c=CL[ci];return c?(SH[c.shift]||c.shift):''}
function norm(v){return String(v||'').trim().replace(/[০-৯]/g,function(d){return '০১২৩৪৫৬৭৮৯'.indexOf(d)}).toUpperCase()}
function findStu(id){id=norm(id);for(var i=0;i<STU.length;i++)if(STU[i].id===id)return STU[i];return null}
function opt(v,t){return '<option value="'+esc(v)+'">'+esc(t)+'</option>'}
function reset(sel,txt){if(sel)sel.innerHTML='<option value="">'+txt+'</option>'}

/* ---------- ডেটা থেকে পেজ আঁকা ---------- */
var rendered=-1;
function fill(){qa('[data-fill]').forEach(function(e){e.textContent=S[e.dataset.fill]||''})}
function renderCount(){
  var st=$('stt');if(!st)return;
  var t='<tr><th colspan="3"></th><th colspan="3">শিক্ষার্থী</th><th colspan="4">ধর্ম</th><th colspan="3">বিভাগ</th></tr><tr><th>শ্রেণি</th><th>শিফট</th><th>সেকশন</th><th>ছেলে</th><th>মেয়ে</th><th>মোট</th><th>মুসলিম</th><th>হিন্দু</th><th>বৌদ্ধ</th><th>খ্রিস্টান</th><th>বিজ্ঞান</th><th>ব্যব.শি</th><th>মানবিক</th></tr>';
  var T={b:0,g:0,mu:0,hi:0,bu:0,ch:0,sc:0,bz:0,hu:0};
  function nz(n){return n?bn(n):''}
  CL.forEach(function(c,ci){
    var secs=c.secs.length?c.secs:['—'];
    secs.forEach(function(sec,k){
      var L=STU.filter(function(s){return s.cls===ci&&s.sec===sec});
      var x={b:0,g:0,mu:0,hi:0,bu:0,ch:0,sc:0,bz:0,hu:0};
      L.forEach(function(s){s.sex==='মেয়ে'?x.g++:x.b++;
        if(s.rel==='হিন্দু')x.hi++;else if(s.rel==='বৌদ্ধ')x.bu++;else if(s.rel==='খ্রিস্টান')x.ch++;else x.mu++;
        if(s.grp==='বিজ্ঞান')x.sc++;else if(s.grp==='ব্যবসায় শিক্ষা')x.bz++;else if(s.grp==='মানবিক')x.hu++});
      Object.keys(T).forEach(function(k){T[k]+=x[k]});
      t+='<tr>'+(k===0?'<td rowspan="'+secs.length+'">'+esc(c.n)+'</td>':'')+'<td>'+esc(SH[c.shift]||c.shift)+'</td><td class="c">'+esc(sec)+'</td><td class="c">'+bn(x.b)+'</td><td class="c">'+bn(x.g)+'</td><td class="c">'+bn(x.b+x.g)+'</td><td class="c">'+bn(x.mu)+'</td><td class="c">'+nz(x.hi)+'</td><td class="c">'+nz(x.bu)+'</td><td class="c">'+nz(x.ch)+'</td><td class="c">'+nz(x.sc)+'</td><td class="c">'+nz(x.bz)+'</td><td class="c">'+nz(x.hu)+'</td></tr>';
    });
  });
  st.innerHTML=t;
  $('sum').innerHTML='<tr><td class="k">মোট শিক্ষার্থীর সংখ্যা</td><td colspan="3">'+bn(T.b+T.g)+'</td></tr><tr><td class="k">ছেলে</td><td>'+bn(T.b)+'</td><td class="k">মেয়ে</td><td>'+bn(T.g)+'</td></tr><tr><td class="k">মুসলিম</td><td>'+bn(T.mu)+'</td><td class="k">হিন্দু</td><td>'+bn(T.hi)+'</td></tr><tr><td class="k">বিজ্ঞান বিভাগ</td><td>'+bn(T.sc)+'</td><td class="k">ব্যবসায় শিক্ষা বিভাগ</td><td>'+bn(T.bz)+'</td></tr><tr><td class="k">মানবিক বিভাগ</td><td colspan="3">'+bn(T.hu)+'</td></tr>';
}
function renderTeachers(){
  var tt=$('tt');if(!tt)return;
  var h='<tr><th>ক্রমিক</th><th>ছবি</th><th>শিক্ষক আইডি<br>নাম<br>মূলপদ</th><th>পদবী<br>বর্তমান কর্মস্থলে যোগদান</th><th>নিজ জেলা<br>মোবাইল ফোন নম্বর</th></tr>';
  TCH.forEach(function(t,i){h+='<tr><td class="n">'+bn(i+1)+'</td><td><span class="ph"></span></td><td>'+bn(t.id)+'<br>'+esc(t.name)+'<br>'+esc(t.des)+'</td><td>'+esc(t.des)+'<br>'+esc(t.join)+'</td><td>'+esc(S.district)+'<br>'+esc(t.mob)+'</td></tr>'});
  tt.innerHTML=h;
}
function renderSlistOpts(){
  var cs=$('sl-class');if(!cs)return;var v=cs.value;
  reset(cs,'Select Class');CL.forEach(function(c,i){cs.insertAdjacentHTML('beforeend',opt(i,c.n))});
  if(v!==''&&CL[+v])cs.value=v;else{reset($('sl-shift'),'Select Shift');reset($('sl-sec'),'Select Section')}
  var y=$('sl-year');if(y)y.value=M.yr();
}
function renderNotices(){
  var ul=$('noticeList');if(!ul)return;
  var L=M.NOT.filter(function(n){return n.web}).slice(0,6);
  ul.innerHTML=L.length?L.map(function(n){return '<li><a href="#">'+esc(n.t)+'</a></li>'}).join(''):'<li>এখনো কোনো নোটিশ নেই</li>';
  var nr=q('.newsrow > div');
  if(nr&&M.EVT.length)nr.innerHTML=M.EVT.map(function(e){return '<a href="#">'+esc(e.d)+' · '+esc(e.t)+'</a>'}).join('');
}
function renderGallery(){
  var g=$('ggrid');if(!g||!g.dataset.sample||g.children.length)return;
  var gc=['#6b8fb5','#a05a4a','#4f7f52','#b08a3e','#7a6aa5','#4a8f94','#9a4a62'],h='';
  for(var i=0;i<+g.dataset.sample;i++)h+='<a href="#"><span style="background:'+gc[i%gc.length]+'">ছবি '+bn(i+1)+'</span></a>';
  g.innerHTML=h;
}
function renderPublicResults(){
  var rt=$('rt');if(!rt||rt.children.length)return;
  var EXN=['ইবতেদায়ি সমাপনী','জেডিসি','দাখিল','আলিম'],YR=[2025,2024,2023,2022,2021,2020,2019];
  var rh='<tr><th rowspan="2">পরীক্ষার নাম</th><th rowspan="2">সাল</th><th colspan="3">মোট পরীক্ষার্থী</th><th colspan="3">পাসকৃত শিক্ষার্থী</th><th colspan="3">জিপিএ ৫.০০</th><th rowspan="2">পাসের হার</th><th colspan="3">বৃত্তিপ্রাপ্ত শিক্ষার্থী</th></tr><tr>';
  for(var k=0;k<4;k++)rh+='<th>ছেলে</th><th>মেয়ে</th><th>মোট</th>';
  rh+='</tr>';var ry='';
  EXN.forEach(function(e,ei){YR.forEach(function(y,yi){
    var b=110+((y*7+ei*13)%50),g=80+((y*5+ei*11)%45),pb=b-((y+ei)%6),pg=g-((y+ei*2)%5);
    var ab=Math.round(pb*(.1+.05*ei)),ag=Math.round(pg*(.12+.05*ei));
    var sb=ei===0?Math.round(b*.1):0,sg=ei===0?Math.round(g*.12):0,rate=Math.round((pb+pg)/(b+g)*100);
    ry+='<tr>'+(yi===0?'<td class="ex" rowspan="'+YR.length+'">'+e+'</td>':'')+'<td>'+bn(y)+'</td><td>'+bn(b)+'</td><td>'+bn(g)+'</td><td>'+bn(b+g)+'</td><td>'+bn(pb)+'</td><td>'+bn(pg)+'</td><td>'+bn(pb+pg)+'</td><td>'+bn(ab)+'</td><td>'+bn(ag)+'</td><td>'+bn(ab+ag)+'</td><td>'+bn(rate)+'</td><td>'+bn(sb)+'</td><td>'+bn(sg)+'</td><td>'+bn(sb+sg)+'</td></tr>';
  })});
  rt.innerHTML=rh+ry;
}
function renderAdmOpts(){
  var c=$('ad-cls');if(!c)return;var v=c.value;
  c.innerHTML='<option value="">শ্রেণি বাছাই করুন</option>';CL.forEach(function(x,i){c.insertAdjacentHTML('beforeend',opt(i,x.n))});c.value=v;
}
function renderInternalOpts(){
  var e=$('in-exam');if(!e)return;var v=e.value,cv=$('in-class').value;
  reset(e,'Select Exam');M.EX.filter(function(x){return x.pub}).forEach(function(x){e.insertAdjacentHTML('beforeend',opt(x.id,x.n))});e.value=v;
  var c=$('in-class');reset(c,'Select Class');CL.forEach(function(x,i){c.insertAdjacentHTML('beforeend',opt(i,x.n))});c.value=cv;
  $('in-note').textContent=M.EX.some(function(x){return x.pub})?'':'এখনো কোনো পরীক্ষার ফলাফল প্রকাশ করা হয়নি।';
}
function payFill(){
  var inp=$('sid');if(!inp)return null;var s=findStu(inp.value);
  $('i-name').textContent=s?s.name:'';$('i-ses').textContent=s?M.yr():'';
  $('i-cls').textContent=s?CL[s.cls].n:'';$('i-sh').textContent=s?shEn(s.cls):'';
  $('i-sec').textContent=s?s.sec:'';$('i-roll').textContent=s?s.roll:'';
  if(!s)$('paytable').classList.remove('on');
  return s;
}
function payTable(s){
  var fee=CL[s.cls].fee,h='<tr><th>মাস</th><th>ফি</th><th>পরিমাণ</th><th>অবস্থা</th></tr>';
  for(var m=Math.max(0,s.paidTo-2);m<=M.CURM;m++)h+='<tr><td>'+M.MONTHS[m]+'</td><td>মাসিক বেতন</td><td>'+bn(fee)+'</td><td>'+(m<=s.paidTo?'পরিশোধিত':'অপেক্ষমাণ')+'</td></tr>';
  M.PAY.filter(function(p){return p.sid===s.id&&p.what.indexOf('মাসের বেতন')<0}).forEach(function(p){h+='<tr><td>'+esc(p.date)+'</td><td>'+esc(p.what)+'</td><td>'+bn(p.amt)+'</td><td>পরিশোধিত</td></tr>'});
  $('paytable').innerHTML=h;$('paytable').classList.add('on');
}
function refresh(force){
  if(!force&&rendered===M.ver)return;rendered=M.ver;
  S.students=bn(STU.length);
  fill();renderCount();renderTeachers();renderSlistOpts();renderNotices();renderGallery();renderPublicResults();renderAdmOpts();renderInternalOpts();
  var tip=$('sid-tip');if(tip){var sm=STU.filter(function(s){return s.cls===Math.min(6,CL.length-1)})[0]||STU[0];tip.textContent=sm?'নমুনা আইডি: '+sm.id+' (আইডি লিখলেই তথ্য নিজে থেকে বসবে)':''}
  if($('sid')){var s=payFill();if(s&&$('paytable').classList.contains('on'))payTable(s)}
}
M.refresh=refresh;

/* ---------- ফিল্ড ইভেন্ট ---------- */
(function(){
  var cs=$('sl-class'),ss=$('sl-shift'),sc=$('sl-sec');
  function clr(){if(!$('sl-total'))return;$('sl-total').textContent='';$('sl-box').style.display='none'}
  if(cs)cs.addEventListener('change',function(){reset(ss,'Select Shift');reset(sc,'Select Section');clr();if(cs.value!=='')ss.insertAdjacentHTML('beforeend',opt(shEn(+cs.value),shEn(+cs.value)))});
  if(ss)ss.addEventListener('change',function(){reset(sc,'Select Section');clr();if(ss.value)CL[+cs.value].secs.forEach(function(x){sc.insertAdjacentHTML('beforeend',opt(x,x))})});
  if(sc)sc.addEventListener('change',function(){
    if(sc.value===''){clr();return}
    var ci=+cs.value,L=STU.filter(function(s){return s.cls===ci&&s.sec===sc.value}).sort(function(a,b){return a.roll-b.roll});
    var b=L.filter(function(s){return s.sex!=='মেয়ে'}).length;
    $('sl-total').textContent=bn(L.length)+' জন (ছেলে '+bn(b)+', মেয়ে '+bn(L.length-b)+')';
    var h='<tr><th>রোল</th><th>আইডি</th><th>নাম</th><th>পিতার নাম</th><th>লিঙ্গ</th></tr>';
    L.forEach(function(s){h+='<tr><td class="n">'+bn(s.roll)+'</td><td>'+s.id+'</td><td>'+esc(s.name)+'</td><td>'+esc(s.father)+'</td><td>'+esc(s.sex)+'</td></tr>'});
    $('sl-table').innerHTML=h;$('sl-box').style.display='block';
  });
  if($('sid')){$('sid').addEventListener('input',payFill);$('sbtn').addEventListener('click',function(){var s=payFill();if(s)payTable(s)})}
  /* অভ্যন্তরীণ ফলাফল */
  var ie=$('in-exam'),ic=$('in-class'),is=$('in-sec');
  function inRender(){
    var box=$('in-box');if(ie.value===''||ic.value===''||is.value===''){box.style.display='none';return}
    var e=+ie.value,ci=+ic.value;
    var rs=STU.filter(function(s){return s.cls===ci&&s.sec===is.value}).map(function(s){return {s:s,r:M.calc(e,s)}})
      .sort(function(a,b){return (b.r.pass-a.r.pass)||(b.r.gpa-a.r.gpa)||(b.r.tot-a.r.tot)});
    var p=rs.filter(function(x){return x.r.pass}).length;
    $('in-sum').textContent=bn(p)+' / '+bn(rs.length)+' (পাসের হার '+bn(rs.length?Math.round(p/rs.length*100):0)+'%)';
    var h='<tr><th>মেধাক্রম</th><th>রোল</th><th>নাম</th><th>মোট নম্বর</th><th>জিপিএ</th><th>গ্রেড</th><th>ফল</th></tr>';
    rs.forEach(function(x,i){h+='<tr><td class="n">'+(x.r.pass?bn(i+1):'—')+'</td><td class="n">'+bn(x.s.roll)+'</td><td>'+esc(x.s.name)+'</td><td class="n">'+bn(x.r.tot)+'</td><td class="n">'+bn(x.r.gpa.toFixed(2))+'</td><td class="n">'+x.r.letter+'</td><td>'+(x.r.pass?'উত্তীর্ণ':'অনুত্তীর্ণ')+'</td></tr>'});
    $('in-table').innerHTML=h;box.style.display='block';
  }
  if(ie){
    ic.addEventListener('change',function(){reset(is,'Select Section');if(ic.value!=='')CL[+ic.value].secs.forEach(function(x){is.insertAdjacentHTML('beforeend',opt(x,x))});inRender()});
    ie.addEventListener('change',inRender);is.addEventListener('change',inRender);
  }
  /* ভর্তি ফরম */
  var af=$('admform');
  if(af){
    $('ad-dob').addEventListener('change',function(){var y=parseInt(this.value.slice(0,4),10);if(!y)return;$('ad-cls').value=String(Math.min(CL.length-1,Math.max(0,new Date().getFullYear()-y-4)))});
    af.addEventListener('submit',function(e){
      e.preventDefault();
      if($('ad-hp').value)return;
      var msg=$('ad-msg');msg.textContent='জমা দেওয়া হচ্ছে…';
      M.submitApp({name:$('ad-name').value,en:$('ad-en').value,father:$('ad-f').value,mother:$('ad-m').value,dob:$('ad-dob').value,sex:$('ad-sex').value,cls:+$('ad-cls').value,addr:$('ad-addr').value,mob:$('ad-mob').value,hp:$('ad-hp').value})
      .then(function(r){msg.textContent='আবেদন জমা হয়েছে। আবেদন নম্বর: '+r.no+'। এটি এখন অ্যাডমিন প্যানেলের "ভর্তি আবেদন" অংশে দেখা যাচ্ছে।';af.reset()})
      .catch(function(er){msg.textContent='জমা হয়নি: '+(er.message||'আবার চেষ্টা করুন')});
    });
  }
})();

/* ---------- লগইন ---------- */
var loginRole='t',CURSTU=null,CURTCH=null;
function lerr(t){var e=$('lg-err');if(e)e.textContent=t||''}
function setLoginRole(r){
  loginRole=r;var lb=$('uidlabel');if(!lb)return;
  lb.textContent=r==='t'?'শিক্ষক আইডি':r==='s'?'শিক্ষার্থী/অভিভাবক আইডি':'ইউজারনেম';
  qa('input[name=role]').forEach(function(x){x.checked=x.value===r});
  var h=$('lg-hint');if(h)h.style.display=M.demo?'':'none';
}
if($('loginform')){
  qa('input[name=role]').forEach(function(r){r.addEventListener('change',function(){setLoginRole(r.value);lerr('')})});
  if(/[?&]as=admin/.test(location.search))setLoginRole('a');
  $('loginform').addEventListener('submit',function(e){
    e.preventDefault();lerr('');
    var uid=norm($('uid').value),pw=$('pw').value;
    if(M.demo){
      if(loginRole==='t'){
        var t=TCH.filter(function(x){return x.id.toUpperCase()===(uid||'T-1007')})[0];
        if(!t){lerr('এই আইডির শিক্ষক পাওয়া যায়নি');return}
        CURTCH=t;show('teacher');
      }else if(loginRole==='s'){
        var s=uid?findStu(uid):(STU.filter(function(x){return x.cls===Math.min(6,CL.length-1)})[0]||STU[0]);
        if(!s){lerr('এই আইডির শিক্ষার্থী পাওয়া যায়নি');return}
        CURSTU=s;show('dash');
      }else show('admin');
      return;
    }
    M.login(loginRole,uid,pw).then(function(r){location.href=r.redirect||'/'}).catch(function(er){lerr(er.message||'আইডি বা পাসওয়ার্ড ভুল')});
  });
  if(!M.demo&&$('admlink'))$('admlink').addEventListener('click',function(e){e.preventDefault();setLoginRole('a')});
}

/* ---------- অভিভাবক/শিক্ষার্থী পোর্টাল ---------- */
function ptab(n){
  qa('#portal-root .tb,[data-merp=portal] .tb,.tb').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===n)});
  qa('[data-tab]').forEach(function(e){e.classList.toggle('on',e.dataset.tab===n)});
}
function renderPortal(){
  if(!$('pwho'))return;
  var s=CURSTU||STU.filter(function(x){return x.cls===Math.min(6,CL.length-1)})[0]||STU[0];
  if(!s){$('pwho').textContent='শিক্ষার্থীর তথ্য পাওয়া যায়নি';return}
  var c=CL[s.cls],a=M.ATT[s.id]||{s:'A',src:''};
  $('pwho').textContent=s.name+' · '+c.n+' শ্রেণি · শাখা '+s.sec+' · রোল '+bn(s.roll)+' · আইডি '+s.id;
  var pubs=M.EX.filter(function(x){return x.pub}),last=pubs[pubs.length-1];
  var notices=M.NOT.filter(function(n){return n.aud==='সবাই'||n.aud==='অভিভাবক'||n.aud==='শিক্ষার্থী'});
  function k(v,l){return '<div><b>'+v+'</b>'+l+'</div>'}
  $('pkp').innerHTML=k({P:'উপস্থিত',L:'দেরিতে',A:'অনুপস্থিত'}[a.s],'আজকের উপস্থিতি')+k(last?bn(M.calc(last.id,s).gpa.toFixed(2)):'—','সর্বশেষ ফলাফল (জিপিএ)')+k('৳ '+bn(M.dueAmt(s)),'বকেয়া ফি')+k(bn(notices.length),'নোটিশ');
  $('pinfo').innerHTML='<tr><th>নাম</th><td>'+esc(s.name)+'</td></tr><tr><th>আইডি</th><td>'+s.id+'</td></tr><tr><th>শ্রেণি / শাখা / রোল</th><td>'+esc(c.n)+' / '+esc(s.sec)+' / '+bn(s.roll)+'</td></tr><tr><th>শিফট</th><td>'+esc(c.shift)+'</td></tr><tr><th>পিতা</th><td>'+esc(s.father)+'</td></tr><tr><th>মাতা</th><td>'+esc(s.mother||'—')+'</td></tr><tr><th>জন্ম তারিখ</th><td>'+esc(s.dob||'—')+'</td></tr>';
  $('patt').innerHTML='<tr><th>তারিখ</th><th>অবস্থা</th><th>উৎস</th></tr><tr><td>'+esc(M.TODAY)+'</td><td>'+M.attPill(a.s)+'</td><td>'+esc(a.src||'')+'</td></tr>';
  var rh='';
  if(!pubs.length)rh='<p class="note">এখনো কোনো পরীক্ষার ফলাফল প্রকাশ করা হয়নি।</p>';
  pubs.forEach(function(x){var r=M.calc(x.id,s);
    rh+='<div class="sub2">'+esc(x.n)+'</div><div class="scroll"><table class="t" style="width:100%"><tr><th>বিষয়</th><th>নম্বর</th><th>গ্রেড</th></tr>'+r.subs.map(function(b,i){return '<tr><td>'+esc(b)+'</td><td class="n">'+bn(r.ms[i])+'</td><td class="n">'+M.gp(r.ms[i])[1]+'</td></tr>'}).join('')+'</table></div><p>মোট '+bn(r.tot)+' · জিপিএ <b>'+bn(r.gpa.toFixed(2))+'</b> ('+r.letter+') · '+(r.pass?'উত্তীর্ণ':'অনুত্তীর্ণ')+'</p>'});
  $('pres').innerHTML=rh;
  var dm=M.dueM(s);
  $('pdue').innerHTML='<tr><th>মাস</th><th>ফি</th><th>পরিমাণ</th><th>অবস্থা</th></tr>'+(dm.length?dm.map(function(m){return '<tr><td>'+M.MONTHS[m]+'</td><td>মাসিক বেতন</td><td>'+bn(c.fee)+'</td><td>বকেয়া</td></tr>'}).join(''):'<tr><td colspan="4">কোনো বকেয়া নেই</td></tr>');
  var ps=M.PAY.filter(function(p){return p.sid===s.id});
  $('phis').innerHTML='<tr><th>রসিদ</th><th>তারিখ</th><th>বিবরণ</th><th>টাকা</th></tr>'+(ps.length?ps.map(function(p){return '<tr><td>'+esc(p.rc)+'</td><td>'+esc(p.date)+'</td><td>'+esc(p.what)+'</td><td>'+bn(p.amt)+'</td></tr>'}).join(''):'<tr><td colspan="4">কোনো পরিশোধ নেই</td></tr>');
  var g=M.demo?M.rout(s.cls):M.ROUT[s.cls];
  $('prtn').innerHTML=g?'<tr><th>বার</th>'+M.PTIME.map(function(p,i){return '<th>'+bn(i+1)+'ম ঘণ্টা<br><small>'+p+'</small></th>'}).join('')+'</tr>'+M.DAYS.map(function(d,di){return '<tr><td><b>'+d+'</b></td>'+g[di].map(function(x){return '<td>'+esc(x)+'</td>'}).join('')+'</tr>'}).join(''):'<tr><td>রুটিন এখনো দেওয়া হয়নি</td></tr>';
  $('pntc').innerHTML='<tr><th>তারিখ</th><th>শিরোনাম</th></tr>'+(notices.length?notices.map(function(n){return '<tr><td>'+esc(n.d)+'</td><td>'+esc(n.t)+'</td></tr>'}).join(''):'<tr><td colspan="2">কোনো নোটিশ নেই</td></tr>');
}
qa('.tb').forEach(function(b){b.addEventListener('click',function(){ptab(b.dataset.t)})});
if($('plogout'))$('plogout').addEventListener('click',function(){
  if(M.demo){CURSTU=null;show('home')}else M.logout().then(function(){location.href=(M.cfg.loginUrl||'/')})});

/* ---------- ওয়েবসাইটের পেজ বদল (ডেমো ও স্ট্যাটিক সংস্করণ) ---------- */
var FULL={gallery:1,payment:1,intro:1,slist:1,dash:1,admission:1,internal:1};
function mountErp(role){M.mount($('erproot'),{role:role,lock:role!=='অ্যাডমিন'})}
function show(n){
  if(!SPA)return;
  var erp=n==='admin'||n==='teacher',lg=n==='login'||erp;
  $('sitepage').style.display=lg?'none':'';
  var lv=q('[data-view="login"]'),ev=q('[data-view="erp"]');
  if(lv)lv.classList.toggle('on',n==='login');
  if(ev)ev.classList.toggle('on',erp);
  if(erp)mountErp(n==='admin'?'অ্যাডমিন':'শিক্ষক');
  qa('main [data-view]').forEach(function(e){e.classList.toggle('on',e.dataset.view===n)});
  qa('.vb').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===n)});
  $('cols').classList.toggle('full',!!FULL[n]);
  refresh();
  if(n==='dash'){renderPortal();ptab('p1')}
  if(n==='login'){setLoginRole(loginRole);lerr('')}
  window.scrollTo(0,0);
}
M.onLogout=function(){show('home')};M.onSite=function(){show('home')};
M.onEditSite=function(){show('home');setEdit(true)};
if(SPA){
  qa('.vb').forEach(function(b){b.addEventListener('click',function(){show(b.dataset.v)})});
  qa('[data-go]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();show(a.dataset.go)})});
  if($('erplink'))$('erplink').addEventListener('click',function(e){e.preventDefault();show('login')});
  [$('admlink'),$('admlink2')].forEach(function(a){if(a)a.addEventListener('click',function(e){e.preventDefault();if(M.demo)show('admin');else{setLoginRole('a');show('login')}})});
}

/* ---------- এডিট মোড (ডেমো) ---------- */
var GROUPS=[['nav.main > ul','li'],['.side ul','li'],['.panel ul','li'],['.newsrow > div','a'],['.ggrid','a'],['.bgrid','.bcard'],['#tt tbody','tr:not(:first-child)'],['.ct tbody','tr'],['.it tbody','tr']];
function deco(item){
  item.classList.add('rmable');
  var host=item.tagName==='TR'?item.lastElementChild:item;
  var x=document.createElement('button');x.type='button';x.className='xbtn';x.textContent='×';x.title='মুছুন';x.setAttribute('contenteditable','false');
  x.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();item.remove()});
  host.appendChild(x);
}
function setEdit(on){
  document.body.classList.toggle('editing',on);
  if($('edtog'))$('edtog').setAttribute('aria-pressed',on);
  qa('#sitepage nav.main,#sitepage main,#sitepage aside,#sitepage .foot,#sitepage .bname').forEach(function(a){if(on)a.setAttribute('contenteditable','true');else a.removeAttribute('contenteditable')});
  qa('.xbtn,.addbtn').forEach(function(e){e.remove()});
  qa('.rmable').forEach(function(e){e.classList.remove('rmable')});
  if(!on)return;
  GROUPS.forEach(function(g){
    qa(g[0]).forEach(function(c){
      [].slice.call(c.querySelectorAll(':scope > '+g[1])).forEach(deco);
      var tgt=c.tagName==='TBODY'?c.parentElement:c;
      var b=document.createElement('button');b.type='button';b.className='addbtn';b.textContent='＋ যোগ করুন';b.setAttribute('contenteditable','false');
      b.addEventListener('click',function(){
        var all=c.querySelectorAll(':scope > '+g[1]);var last=all[all.length-1];if(!last)return;
        var cl=last.cloneNode(true);qa('.xbtn',cl).forEach(function(e){e.remove()});c.appendChild(cl);deco(cl);
      });
      tgt.insertAdjacentElement('afterend',b);
    });
  });
}
if($('edtog'))$('edtog').addEventListener('click',function(){setEdit($('edtog').getAttribute('aria-pressed')!=='true')});

/* ---------- ওয়ার্ডপ্রেস: আলাদা পেজে প্রয়োজনমতো লোড ---------- */
function boot(){
  var host=q('[data-merp=erp]'),por=q('[data-merp=portal]');
  if(host){
    M.loadState().then(function(){M.mount(host,{lock:true})}).catch(function(){host.innerHTML='<p class="msgerr">প্যানেল খুলতে লগইন করুন। <a href="'+esc(M.cfg.loginUrl||'/')+'"><u>লগইন পেজ</u></a></p>'});
  }else if(por){
    M.loadMe().then(function(){CURSTU=STU[0]||null;renderPortal();ptab('p1')}).catch(function(){var e=$('p-err');if(e)e.innerHTML='দেখতে লগইন করুন। <a href="'+esc(M.cfg.loginUrl||'/')+'"><u>লগইন পেজ</u></a>'});
  }else{
    M.loadPublic().then(function(){refresh(true)}).catch(function(){refresh(true)});
  }
}
refresh(true);
if(!M.demo&&q('[data-merp]'))boot();
if(SPA)show('home');
})();
