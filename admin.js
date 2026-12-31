var SH='',SNAME='',TOK='',ROLE='',D=null,tab='',timer,tt,waitN=0,seatN=0;
var ERR={closed:'지금은 이용할 수 없는 매장입니다.',short:'8자 이상으로 정해 주세요.',pw:'비밀번호가 틀렸습니다.',nopw:'사장 비밀번호가 없습니다.',locked:'여러 번 틀려 10분간 잠겼습니다.',pin:'직원 번호가 틀렸습니다.',nopin:'직원 번호가 아직 없습니다. 사장 로그인 후 설정에서 정해 주세요.',closed2:'',pending:'가입 승인을 기다리는 중입니다.',stopped:'이용이 중지된 매장입니다.',sign:'글씨를 확인해 주세요. 빈칸 없이 적어 주세요.',
 sum:'확률 합계가 100이어야 합니다.',prizes:'상품 이름과 숫자를 확인해 주세요.',pinformat:'숫자 4~8자리로 정해 주세요.',nomember:'등록되지 않은 번호입니다.',invalid:'이미 썼거나 기간이 지난 쿠폰입니다.',sameday:'오늘 받은 쿠폰은 다음 방문부터 쓸 수 있습니다.',oneperday:'이 손님은 오늘 이미 1장을 썼습니다.'};
var TABS=[['home','현황',1],['wait','웨이팅',0],['coupon','쿠폰',0],['member','손님',1],['set','설정',1]];
function toast(t){var e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(function(){e.hidden=true;},3500);}
function net(){toast('연결이 안 됩니다.');return {};}
function keep(){try{sessionStorage.removeItem('sm');sessionStorage.removeItem('smhq');localStorage.removeItem('smstaff');if(TOK){if(ROLE==='staff')localStorage.setItem('smstaff',JSON.stringify([SH,TOK]));else sessionStorage.setItem('sm',JSON.stringify([ROLE,TOK,SH]));}}catch(e){}}
function logout(msg){TOK='';ROLE='';D=null;$('qrs').textContent='';$('title').textContent='DB GUESTS 매장 관리';keep();clearInterval(timer);$('nav').hidden=true;$('out').hidden=true;$('login').hidden=false;
 TABS.forEach(function(t){$(t[0]).hidden=true;});['wlist','mlist','cbox','stats'].forEach(function(i){$(i).textContent='';});if(msg)toast(msg);}
function admin(action,data){return rpc('ev_admin',{p_token:TOK,p_action:action,p_data:data||{}}).then(function(j){
 if(j.error==='login')logout('다시 로그인해 주세요.');else if(!j.ok)toast(ERR[j.error]||'처리하지 못했습니다.');return j;}).catch(net);}
function show(id){tab=id;TABS.forEach(function(t){$(t[0]).hidden=t[0]!==id;});
 Array.prototype.forEach.call($('nav').children,function(b){b.className=b.dataset.t===id?'on':'';});window.scrollTo(0,0);
 if(ROLE==='owner'&&(id==='home'||id==='member'))load();if(id==='wait')waiting();if(id==='set')qrs();}
function enter(){$('login').hidden=true;$('out').hidden=false;var n=$('nav');n.hidden=false;n.textContent='';
 TABS.forEach(function(t){if(t[2]&&ROLE!=='owner')return;var b=el('button',t[1]);b.dataset.t=t[0];b.onclick=function(){show(t[0]);};n.appendChild(b);});
 clearInterval(timer);seen=null;timer=setInterval(function(){waiting();},5000);
 if(ROLE==='owner'){load(true);show('home');waiting();}else show('wait');}

/* 웨이팅: 호출한 손님은 위에 크게, 나머지는 순서대로 */
var seen=null,busy=false,NEXT={called:'호출했습니다',seated:'입장 완료',cancelled:'취소했습니다'};
function ding(){try{var A=window.AudioContext||window.webkitAudioContext;ding.c=ding.c||new A();var c=ding.c;c.resume();[880,1175].forEach(function(f,i){var o=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*.18;o.frequency.value=f;g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.4);});}catch(e){}}
document.addEventListener('pointerdown',function(){try{var A=window.AudioContext||window.webkitAudioContext;ding.c=ding.c||new A();ding.c.resume();}catch(e){}});
function undo(w,s){var e=$('toast');toast((w.name||w.no+'번')+' '+NEXT[s]);var b=el('button','되돌리기','sub');b.style.marginLeft='12px';b.onclick=function(){e.hidden=true;waiting(w.id,w.status);};e.appendChild(b);clearTimeout(tt);tt=setTimeout(function(){e.hidden=true;},7000);}
function mix(x){var a=['성인\u00a0'+x.adults];if(x.kids)a.push('초등\u00a0'+x.kids);if(x.infants)a.push('유아\u00a0'+x.infants);return x.kids||x.infants?a.join(' '):'';}
function waiting(id,status,w){if(!TOK||(id&&busy))return;if(id)busy=true;var seq=waiting.n=(waiting.n||0)+1;
 rpc('ev_wait_staff',{p_pin:TOK,p_id:id||null,p_status:status||null,p_shop:SH}).then(function(j){if(id)busy=false;
 if(!TOK)return;if(j.error==='locked'){toast(ERR.locked);return;}if(!j.ok){logout(ROLE==='owner'?'다시 로그인해 주세요.':ERR[j.error]);return;}
 if(j.shop)name(j.shop);
 if(seq<waiting.n)return;if(w)undo(w,status);
 var call=j.list.filter(function(x){return x.status==='called';}),line=j.list.filter(function(x){return x.status==='waiting';}),ppl=0,top=0;
 j.list.forEach(function(x){top=Math.max(top,x.no);});line.forEach(function(x){ppl+=x.people;});if(seen!==null&&top>seen){ding();toast('새 웨이팅이 들어왔습니다.');}seen=Math.max(seen||0,top);
 waitN=line.length;seatN=j.counts.seated;var nb=$('nav').querySelector('[data-t=wait]');if(nb){nb.textContent='웨이팅';if(waitN)nb.appendChild(el('i',waitN));}
 var h=$('wsum');h.textContent='';h.appendChild(el('span','대기'));h.appendChild(el('b',waitN+'팀 '+ppl+'명'));h.appendChild(el('span','입장 '+j.counts.seated+'팀'));
 var l=$('wlist');l.textContent='';
 function act(x,t,s,c){var b=el('button',t,c);b.onclick=function(){if(s==='cancelled'&&!confirm((x.name||x.no+'번')+' 님을 취소할까요?'))return;if(s==='called'){b.textContent='호출 중…';b.disabled=true;}waiting(x.id,s,x);};return b;}
 function tag(x){return x.seat?el('span',x.seat==='together'?'나란히 앉기':'따로 앉기 가능','tag'):document.createTextNode('');}
 call.forEach(function(x){var c=el('div',null,'wc');c.appendChild(el('small','호출한 손님 · '+(x.called_mins>0?x.called_mins+'분 전':'방금')));var p=el('p',(x.name||x.no+'번')+' '+x.people+'명 ');p.appendChild(tag(x));c.appendChild(p);if(mix(x))c.appendChild(el('div',mix(x),'mx'));
  var r=el('div',null,'wz');r.appendChild(act(x,'입장 완료','seated','g'));r.appendChild(act(x,'다시 호출','called',''));r.appendChild(act(x,'취소','cancelled','k'));c.appendChild(r);l.appendChild(c);});
 line.forEach(function(x,i){var c=el('div',null,'wl');c.appendChild(el('em',i+1));var m=el('div');m.appendChild(el('b',x.name||x.no+'번'));m.appendChild(document.createTextNode(' '));m.appendChild(el('strong',x.people+'명'));if(mix(x))m.appendChild(el('div',mix(x),'mx'));
  var s=el('div',x.no+'번 · '+x.mins+'분 기다림 ','wm');s.appendChild(tag(x));m.appendChild(s);c.appendChild(m);c.appendChild(act(x,'취소','cancelled','k'));c.appendChild(act(x,'호출','called',''));l.appendChild(c);});
 if(!j.list.length)l.appendChild(el('div','대기 중인 손님이 없습니다.','card'));
 stats();
}).catch(function(){busy=false;net();});}

/* 현황·손님·설정 */
function load(fill){admin('load').then(function(j){if(!j.ok)return;render(j,fill);});}
function lastBackup(){try{return localStorage.getItem('smbk')||'';}catch(e){return '';}}
function stats(){if(!D)return;var s=D.stats,g=$('stats');g.textContent='';
 [['지금 대기',waitN+'팀'],['오늘 룰렛',s.today+'명'],['광고 동의',s.marketing+'명'],['단골(3회 이상)',s.regulars+'명'],['오늘 착석',seatN+'팀'],['발급 쿠폰',s.issued+'장'],['사용 쿠폰',s.used+'장']].forEach(function(x){var d=el('div',x[0]);d.appendChild(el('b',x[1]));g.appendChild(d);});
 var l=lastBackup(),todo=[];if(!l||Date.now()-new Date(l)>7*864e5)todo.push('⚠ 백업한 지 일주일이 넘었거나 아직 없습니다 (설정 → 백업).');if(!D.has_pin)todo.push('⚠ 직원 번호를 정해 주세요.');
 $('todo').textContent=todo.join(' ');$('lastbk').textContent='이 기기의 마지막 백업: '+(l?new Date(l).toLocaleDateString('ko-KR'):'없음');}
function render(j,fill){D=j;stats();members();name(j.shop.name);$('mailnow').textContent=j.shop.email?'연결된 이메일: '+j.shop.email:'아직 없습니다. 연결하면 비밀번호를 잊어도 찾을 수 있습니다.';
 
 if(!fill&&tab==='set')return;$('video').value=j.video_url;var p=$('prizes');p.textContent='';
 j.prizes.forEach(function(x){var tr=el('tr');[['text',x.name],['number',x.pct],['number',x.cap||0]].forEach(function(f){var td=el('td'),i=el('input');i.type=f[0];i.value=f[1];if(f[0]==='number'){i.step='any';i.min='0';}i.style.cssText='font-size:15px;padding:6px';td.appendChild(i);tr.appendChild(td);});p.appendChild(tr);});
 var n0=$('nspin'),r0=j.prizes[0];if(!n0.value){var sv=0;try{sv=+localStorage.getItem('nspin_'+SH);}catch(e){}n0.value=sv>0?sv:(r0&&r0.cap>0&&r0.pct>0?Math.round(r0.cap/r0.pct*100):1000);}
 psum();}
function rowsIn(){return Array.prototype.map.call($('prizes').rows,function(r){return r.querySelectorAll('input');});}
function psum(){var s=0;rowsIn().forEach(function(a){s+=Number(a[1].value)||0;});s=Math.round(s*100)/100;var e=$('psum');e.textContent='확률 합계 '+s+'% '+(s===100?'✓':'(100이 되어야 저장됩니다)');}
function fromPct(a){var N=Number($('nspin').value);if(N>0&&(Math.floor(Number(a[2].value))||0)>0){a[2].value=Math.max(1,Math.round((Number(a[1].value)||0)*N/100));}var rs=rowsIn(),sum=0;rs.forEach(function(b,i){if(i<rs.length-1)sum+=Number(b[1].value)||0;});var L=rs[rs.length-1];if(L&&L!==a&&!(Math.floor(Number(L[2].value))>0)){L[1].value=Math.max(0,Math.round((100-sum)*100)/100);}psum();}
function recalc(){var N=Number($('nspin').value);if(!(N>0))return;try{localStorage.setItem('nspin_'+SH,N);}catch(e){}var rs=rowsIn(),sum=0;rs.forEach(function(a,i){var c=Math.floor(Number(a[2].value))||0;if(c>0){a[1].value=Math.round(c/N*10000)/100;}if(i<rs.length-1)sum+=Number(a[1].value)||0;});var L=rs[rs.length-1];if(L&&!(Math.floor(Number(L[2].value))>0)){L[1].value=Math.max(0,Math.round((100-sum)*100)/100);}psum();}

function members(){if(!D)return;var q=$('q').value.trim(),n=digits(q),only=$('only').checked,reg=$('reg').checked,l=$('mlist');l.textContent='';
 var f=D.members.filter(function(x){return(!only||x.marketing)&&(!reg||x.spins>=3)&&(!q||(x.name||'').indexOf(q)>=0||(n&&x.phone.indexOf(n)>=0));});
 if($('sort').checked)f.sort(function(a,b){return b.spins-a.spins;});
 $('mcount').textContent=f.length+'명'+(f.length>300?' (앞 300명 표시, 검색해 주세요)':'')+(f.length?' · 줄을 누르면 상세 내역':'');
 shown=f.slice(0,300);count();if(!f.length)return;
 var tb=el('table',null,'mt'),head=el('tr'),all=el('input');all.type='checkbox';all.id='all';
 all.onchange=function(){shown.forEach(function(x){if(all.checked)SEL[x.phone]=1;else delete SEL[x.phone];});members();};
 var h0=el('th',null,'ck');h0.appendChild(all);head.appendChild(h0);
 ['성함','휴대폰','광고','게임','사용','최근'].forEach(function(h,i){head.appendChild(el('th',h,i?'':'nm'));});tb.appendChild(head);
 var today=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Seoul'});
 shown.forEach(function(x){var tr=el('tr',null,'r'),ck=el('input'),c0=el('td',null,'ck');ck.type='checkbox';ck.checked=!!SEL[x.phone];ck.setAttribute('aria-label',x.name+' 선택');
  c0.onclick=function(e){e.stopPropagation();};ck.onchange=function(){if(ck.checked)SEL[x.phone]=1;else delete SEL[x.phone];count();};c0.appendChild(ck);tr.appendChild(c0);
  tr.appendChild(el('td',(x.spins>=3?'⭐':'')+(x.name||'-'),'nm'));
  [x.phone.replace(/^(\d{3})(\d{4})(\d{4})$/,'$1-$2-$3'),x.marketing?'○':'-',x.spins,x.used,x.games.length?x.games[0].day.slice(5):'-'].forEach(function(v){tr.appendChild(el('td',v));});
  var det=null;function toggle(){if(det){det.remove();det=null;tr.className='r';delete OPEN[x.phone];return;}
   OPEN[x.phone]=1;tr.className='r open';det=el('tr');var c=el('td',null,'det');c.colSpan=7;det.appendChild(c);
   c.appendChild(el('div','가입 '+x.joined+' · 게임 '+x.spins+'회 · 쿠폰 사용 '+x.used+'회 · '+(x.marketing?'광고 동의':'광고 미동의'),'small'));
   function sec(title,list,line){c.appendChild(el('h3',title+' '+list.length+'장'));if(!list.length)c.appendChild(el('div','없음','small'));list.forEach(function(g){c.appendChild(el('div',line(g)));});}
   sec('가지고 있는 쿠폰',x.games.filter(function(g){return!g.used&&g.expires>=today;}),function(g){return g.name+' · '+g.expires+' 까지 ('+g.day+' 받음)';});
   sec('사용한 쿠폰',x.games.filter(function(g){return g.used;}),function(g){return g.name+' · '+g.used+' 사용 ('+g.day+' 받음)';});
   sec('기간 지난 쿠폰',x.games.filter(function(g){return!g.used&&g.expires<today;}),function(g){return g.name+' · '+g.expires+' 만료 ('+g.day+' 받음)';});
   var r=el('div',null,'acts');function btn(t,a,ask){var b=el('button',t,'sub');b.onclick=function(){if(confirm(x.phone+' '+ask))admin(a,{phone:x.phone}).then(function(k){if(k.ok){if(a==='delete'){delete SEL[x.phone];delete OPEN[x.phone];}render(k);toast('처리했습니다.');}});};r.appendChild(b);}
   if(x.marketing)btn('수신거부','optout','광고 수신거부 처리할까요?');btn('삭제','delete','손님 정보와 쿠폰을 모두 지울까요? 되돌릴 수 없습니다.');c.appendChild(r);
   tr.parentNode.insertBefore(det,tr.nextSibling);}
  tr.onclick=toggle;tb.appendChild(tr);if(OPEN[x.phone])toggle();});
 l.appendChild(tb);count();}
/* 선택 (화면에 보이는 손님만) */
var SEL={},OPEN={},shown=[];
function picked(){return shown.filter(function(x){return SEL[x.phone];});}
function count(){var n=picked().length;$('selc').textContent='선택 '+n+'명';var a=$('all');if(a)a.checked=n>0&&n===shown.length;}
function ads(){var p=picked();if(!p.length){toast('손님을 먼저 체크해 주세요.');return null;}
 var ok=p.filter(function(x){return x.marketing;}).map(function(x){return x.phone;});
 if(!ok.length){toast('선택한 손님 중 광고 동의한 분이 없습니다.');return null;}
 if(ok.length<p.length&&!confirm('광고 동의하지 않은 '+(p.length-ok.length)+'명은 빼고 '+ok.length+'명만 진행할까요?'))return null;
 return ok;}

/* 쿠폰 */
var cph='';
function coupon(use,name){if(!use)cph=digits($('cphone').value);rpc('ev_staff',{p_pin:TOK,p_phone:cph,p_use:use,p_shop:SH}).then(function(j){
 var box=$('cbox');if(!j.ok){if(j.error==='pin'){logout('다시 로그인해 주세요.');return;}toast(ERR[j.error]||'처리하지 못했습니다.');if(!use)box.hidden=true;return;}
 box.hidden=false;box.textContent='';if(!j.coupons.length)box.appendChild(el('p','사용할 쿠폰이 없습니다.'));
 j.coupons.forEach(function(c){var r=el('div',null,'row'),a=el('div');a.appendChild(el('b',c.rank+'등 · '+c.name));a.appendChild(el('div',c.expires+' 까지','small'));r.appendChild(a);
  if(c.usable){var b=el('button','사용 완료','sub');b.onclick=function(){if(confirm(c.name+' 쿠폰을 사용 처리할까요? 되돌릴 수 없습니다.'))coupon(c.id,c.name);};r.appendChild(b);}else r.appendChild(el('span','다음 방문부터','small'));box.appendChild(r);});
 if(use)toast(name+' 사용 처리했습니다.');}).catch(net);}

function name(n){SNAME=n;$('title').textContent=n+' 관리';document.title=n+' 관리';}
function q(){return SH==='sura1me'?'':'?s='+SH;}
function links(){$('lw').href='./'+q();$('lg').href='event/'+q();$('lt').href='tv.html'+q();}
function sid(){var v=$('sid').value.trim().toLowerCase();if(!v){toast('매장 코드를 적어 주세요.');return '';}try{localStorage.setItem('smshop',v);}catch(e){}return v;}
$('inOwner').onclick=function(){var v=sid();if(!v)return;rpc('ev_login',{p_pw:$('pw').value,p_shop:v}).then(function(j){if(!j.ok){toast(AERR[j.error]||'로그인하지 못했습니다.');return;}
 TOK=j.token;SH=j.shop;ROLE='owner';$('pw').value='';keep();links();enter();}).catch(net);};
$('inStaff').onclick=function(){var v=sid(),p=$('pw').value;if(!v)return;rpc('ev_wait_staff',{p_pin:p,p_shop:v}).then(function(j){if(!j.ok){toast(ERR[j.error]||'로그인하지 못했습니다.');return;}
 TOK=p;SH=v;ROLE='staff';$('pw').value='';keep();links();name(j.shop);enter();}).catch(net);};

/* 가입·비밀번호 찾기 */
var jregion=regionPick($('jsido'),$('jsigun'));opts($('jcat'),CATS,'업종 선택');
var mode='register';
function acct(m){mode=m;$('login').hidden=!!m;$('join').hidden=!m;if(!m)return;var r=m==='register';$('jtitle').textContent=r?'새 매장 가입':'비밀번호 찾기';$('jnew').hidden=$('jagree').hidden=!r;$('jdo').textContent=r?'가입 신청':'비밀번호 바꾸기';}
$('goJoin').onclick=function(){acct('register');};$('goReset').onclick=function(){acct('reset');};$('jback').onclick=function(){acct('');$('login').hidden=false;};
function code(btn,email,purpose){btn.disabled=true;sendCode(email,purpose).then(function(j){btn.disabled=false;toast(j.ok?'메일을 확인해 주세요. 안 보이면 스팸함도 봐 주세요.':AERR[j.error]||'보내지 못했습니다.');}).catch(function(){btn.disabled=false;net();});}
$('jsend').onclick=function(){code(this,$('jemail').value,mode);};
$('jdo').onclick=function(){if(mode==='register'&&!$('jok').checked){toast('동의에 체크해 주세요.');return;}
 var r=mode==='register',f=$('jdoc').files[0],btn=this,a={p_email:$('jemail').value,p_otp:$('jotp').value,p_pw:$('jpw').value};if(r){a.p_code=$('jcode').value;a.p_name=$('jname').value;a.p_phone=$('jphone').value;a.p_region=jregion();a.p_category=$('jcat').value;}
 if(r&&!f){toast(AERR.doc);return;}
 btn.disabled=true;(r?readDoc(f):Promise.resolve(null)).then(function(d){if(d){a.p_biz={bizno:$('jbizno').value,ceo:$('jceo').value,addr:$('jaddr').value,biztype:$('jtype').value,bizitem:$('jitem').value,fname:d.name,mime:d.mime,doc:d.data};}
 return rpc(r?'dg_register':'dg_reset',a);}).then(function(j){btn.disabled=false;if(!j.ok){toast(AERR[j.error]||'처리하지 못했습니다.');return;}
  $('sid').value=r?j.code:$('jemail').value;$('jpw').value=$('jotp').value='';acct('');$('login').hidden=false;if(r)$('jdoc').value='';toast(r?'가입 신청했습니다. 본사 승인 후 로그인할 수 있습니다.':'비밀번호를 바꿨습니다.');}).catch(function(e){btn.disabled=false;e&&AERR[e.message]?toast(AERR[e.message]):net();});};
$('csend').onclick=function(){code(this,$('cemail').value,'claim');};
$('cdo').onclick=function(){rpc('dg_claim',{p_token:TOK,p_email:$('cemail').value,p_otp:$('cotp').value}).then(function(j){if(!j.ok){toast(AERR[j.error]||'처리하지 못했습니다.');return;}$('cotp').value='';toast('이메일을 연결했습니다.');load();}).catch(net);};

function qrs(){var box=$('qrs');if(box.firstChild)return;var base=location.href.replace(/[^\/]*([?#].*)?$/,'');
 [['웨이팅 접수 QR',base+q()],['3D 광고판·룰렛 QR',base+'event/'+q()]].forEach(function(x){var c=qrcode(0,'M');c.addData(x[1]);c.make();var im=el('img');im.src=c.createDataURL(8,32);im.alt=x[0];var a=el('a',x[1]);a.href=x[1];box.appendChild(el('b',x[0]));box.appendChild(im);box.appendChild(a);});
 box.appendChild(el('p','QR 그림을 길게 눌러 저장한 뒤 인쇄하세요.','small'));}
var HQ=false;
$('out').onclick=function(){var back=HQ;HQ=false;logout();if(back)location.href='hq.html';};
$('find').onclick=function(){coupon(null);};$('cphone').oninput=function(){$('cbox').hidden=true;};
$('q').oninput=members;$('sform').onsubmit=function(e){e.preventDefault();members();document.activeElement.blur();toast('검색 결과 '+$('mcount').textContent.split(' · ')[0]);};$('only').onchange=members;$('reg').onchange=members;$('sort').onchange=members;
$('copy').onclick=function(){var l=ads();if(!l)return;navigator.clipboard.writeText(l.join(',')).then(function(){toast(l.length+'명 번호를 복사했습니다.');}).catch(function(){toast('복사하지 못했습니다.');});};
/* 알리고 업로드용 엑셀(.xlsx) — 외부 라이브러리 없이 만든다. 번호는 글자로 넣어 앞의 0을 지킨다 */
var CRC=[];for(var i=0;i<256;i++){var c=i;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;CRC[i]=c>>>0;}
function zip(files){var enc=new TextEncoder(),out=[],dir=[],at=0;
 function num(a){var b=[];a.forEach(function(v){for(var i=0;i<v[1];i++)b.push((v[0]>>>(8*i))&255);});return new Uint8Array(b);}
 files.forEach(function(f){var n=enc.encode(f[0]),d=enc.encode(f[1]),c=0xFFFFFFFF;for(var i=0;i<d.length;i++)c=CRC[(c^d[i])&255]^(c>>>8);c=(c^0xFFFFFFFF)>>>0;
  var meta=[[20,2],[0x800,2],[0,2],[0,2],[33,2],[c,4],[d.length,4],[d.length,4],[n.length,2],[0,2]];
  out.push(num([[0x04034b50,4]].concat(meta)),n,d);
  dir.push(num([[0x02014b50,4],[20,2]].concat(meta,[[0,2],[0,2],[0,2],[0,4],[at,4]])),n);at+=30+n.length+d.length;});
 var size=dir.reduce(function(t,x){return t+x.length;},0);
 return new Blob(out.concat(dir,[num([[0x06054b50,4],[0,4],[files.length,2],[files.length,2],[size,4],[at,4],[0,2]])]),{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});}
function xlsx(rows){var esc=function(v){return String(v).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');};
 var sheet=rows.map(function(r){return'<row>'+r.map(function(v){return'<c t="inlineStr"><is><t>'+esc(v)+'</t></is></c>';}).join('')+'</row>';}).join('');
 var h='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',ns='http://schemas.openxmlformats.org/',ct='application/vnd.openxmlformats-officedocument.spreadsheetml.';
 function rel(t,to){return h+'<Relationships xmlns="'+ns+'package/2006/relationships"><Relationship Id="rId1" Type="'+ns+'officeDocument/2006/relationships/'+t+'" Target="'+to+'"/></Relationships>';}
 return zip([['[Content_Types].xml',h+'<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="'+ct+'sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="'+ct+'worksheet+xml"/></Types>'],
  ['_rels/.rels',rel('officeDocument','xl/workbook.xml')],
  ['xl/workbook.xml',h+'<workbook xmlns="'+ns+'spreadsheetml/2006/main" xmlns:r="'+ns+'officeDocument/2006/relationships"><sheets><sheet name="Sheet1" sheetId="1" r:id="rId1"/></sheets></workbook>'],
  ['xl/_rels/workbook.xml.rels',rel('worksheet','worksheets/sheet1.xml')],
  ['xl/worksheets/sheet1.xml',h+'<worksheet xmlns="'+ns+'spreadsheetml/2006/main"><cols><col min="1" max="2" width="18" customWidth="1"/></cols><sheetData>'+sheet+'</sheetData></worksheet>']]);}
$('excel').onclick=function(){var l=ads();if(!l)return;var names={};shown.forEach(function(x){names[x.phone]=x.name||'';});
 var a=document.createElement('a');a.href=URL.createObjectURL(xlsx([['핸드폰번호','이름']].concat(l.map(function(p){return[p,names[p]];}))));
 a.download='알리고 발송명단.xlsx';document.body.appendChild(a);a.click();a.remove();toast(l.length+'명을 엑셀로 저장했습니다.');};
$('sms').onclick=function(){var l=ads();if(!l)return;var h=Number(new Date().toLocaleString('en-GB',{timeZone:'Asia/Seoul',hour:'2-digit',hourCycle:'h23'}));
 if(h>=21||h<8){toast('밤 9시~아침 8시에는 광고 문자를 보낼 수 없습니다.');return;}
 if(l.length>1&&!confirm(l.length+'명에게 문자 화면을 엽니다. 단체대화방이 되면 손님끼리 번호가 보이니, 문자앱이 \'개별 전송\'인지 확인한 뒤 보내세요.'))return;
 var body=encodeURIComponent('(광고)['+SNAME+']\n\n\n무료수신거부 080-');
 location.href=/iP(hone|ad|od)/.test(navigator.userAgent)?'sms:/open?addresses='+l.join(',')+'&body='+body:'sms:'+l.join(',')+'?body='+body;};
$('prizes').addEventListener('input',function(e){var t=e.target,a=t.closest('tr').querySelectorAll('input');if(t===a[2])recalc();else if(t===a[1])fromPct(a);else psum();});$('nspin').addEventListener('input',recalc);
$('save').onclick=function(){var pz=Array.prototype.map.call($('prizes').rows,function(r,i){var a=r.querySelectorAll('input');return{rank:i+1,name:a[0].value.trim(),pct:Number(a[1].value),cap:Math.floor(Number(a[2].value))};});
 admin('save',{prizes:pz,video_url:$('video').value.trim()}).then(function(j){if(j.ok){render(j,true);toast('저장했습니다.');}});};
$('savepin').onclick=function(){admin('pin',{pin:$('pin').value}).then(function(j){if(j.ok){$('pin').value='';render(j);toast('직원 번호를 바꿨습니다.');}});};
$('backup').onclick=function(){admin('backup').then(function(j){if(!j.ok)return;var a=el('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(j)],{type:'application/json'}));a.download=SH+'-'+j.at.slice(0,10)+'.json';a.click();
 try{localStorage.setItem('smbk',new Date().toISOString());}catch(e){}stats();toast('손님 '+j.members.length+'명을 백업했습니다.');});};
$('restore').onclick=function(){$('file').click();};
$('file').onchange=function(){var f=this.files[0];this.value='';if(!f)return;f.text().then(function(t){var d=JSON.parse(t);if(!d.members||!d.coupons)throw 0;
 return admin('restore',d).then(function(j){if(!j.ok)return;toast('손님 '+j.members+'명, 쿠폰 '+j.coupons+'장, 방문 '+j.visits+'건을 되살렸습니다.');load();});}).catch(function(){toast('백업 파일이 아닙니다.');});};
try{var s=JSON.parse(sessionStorage.getItem('sm')),p=localStorage.getItem('smstaff');
 $('sid').value=(/[?&]s=([a-z0-9-]{3,20})/.exec(location.search)||[])[1]||localStorage.getItem('smshop')||'';
 if(p){p=p.charAt(0)==='['?JSON.parse(p):p==='staff'?null:['sura1me',p];}
 if(s&&s[1]==='staff')s=null;
 if(s){ROLE=s[0];TOK=s[1];SH=s[2]||'sura1me';if(sessionStorage.getItem('smhq')){HQ=true;$('out').textContent='← 본사';}links();enter();}else if(p){ROLE='staff';SH=p[0];TOK=p[1];links();enter();}}catch(e){}
