var TOK='',ROLE='',D=null,tab='',timer,tt,waitN=0,seatN=0;
var ERR={closed:'지금은 새로 만들 수 없습니다. 이미 비밀번호가 있거나 시간이 지났습니다.',short:'8자 이상으로 정해 주세요.',pw:'비밀번호가 틀렸습니다.',nopw:'사장 비밀번호가 없습니다.',locked:'여러 번 틀려 10분간 잠겼습니다.',pin:'직원 번호가 틀렸습니다.',nopin:'직원 번호가 아직 없습니다. 사장 로그인 후 설정에서 정해 주세요.',
 sum:'확률 합계가 100이어야 합니다.',prizes:'상품 이름과 숫자를 확인해 주세요.',pinformat:'숫자 4~8자리로 정해 주세요.',nomember:'등록되지 않은 번호입니다.',invalid:'이미 썼거나 기간이 지난 쿠폰입니다.',sameday:'오늘 받은 쿠폰은 다음 방문부터 쓸 수 있습니다.',oneperday:'이 손님은 오늘 이미 1장을 썼습니다.'};
var TABS=[['home','현황',1],['wait','웨이팅',0],['coupon','쿠폰',0],['member','손님',1],['set','설정',1]];
function toast(t){var e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(function(){e.hidden=true;},3500);}
function net(){toast('연결이 안 됩니다.');return {};}
function keep(){try{if(TOK)sessionStorage.setItem('sm',JSON.stringify([ROLE,TOK]));else sessionStorage.removeItem('sm');}catch(e){}}
function logout(msg){TOK='';ROLE='';D=null;keep();clearInterval(timer);$('nav').hidden=true;$('out').hidden=true;$('login').hidden=false;
 TABS.forEach(function(t){$(t[0]).hidden=true;});['wlist','mlist','cbox','stats'].forEach(function(i){$(i).textContent='';});if(msg)toast(msg);}
function admin(action,data){return rpc('ev_admin',{p_token:TOK,p_action:action,p_data:data||{}}).then(function(j){
 if(j.error==='login')logout('다시 로그인해 주세요.');else if(!j.ok)toast(ERR[j.error]||'처리하지 못했습니다.');return j;}).catch(net);}
function show(id){tab=id;TABS.forEach(function(t){$(t[0]).hidden=t[0]!==id;});
 Array.prototype.forEach.call($('nav').children,function(b){b.className=b.dataset.t===id?'on':'';});window.scrollTo(0,0);
 if(ROLE==='owner'&&(id==='home'||id==='member'))load();if(id==='wait')waiting();}
function enter(){$('login').hidden=true;$('out').hidden=false;var n=$('nav');n.hidden=false;n.textContent='';
 TABS.forEach(function(t){if(t[2]&&ROLE!=='owner')return;var b=el('button',t[1]);b.dataset.t=t[0];b.onclick=function(){show(t[0]);};n.appendChild(b);});
 clearInterval(timer);timer=setInterval(function(){waiting();},10000);
 if(ROLE==='owner'){load(true);show('home');waiting();}else show('wait');}

/* 웨이팅 */
function waiting(id,status){if(!TOK)return;rpc('ev_wait_staff',{p_pin:TOK,p_id:id||null,p_status:status||null}).then(function(j){
 if(!TOK)return;if(!j.ok){logout(ROLE==='owner'?'다시 로그인해 주세요.':ERR[j.error]);return;}
 waitN=j.list.length;seatN=j.counts.seated;var nb=$('nav').querySelector('[data-t=wait]');if(nb){nb.textContent='웨이팅';if(waitN)nb.appendChild(el('i',waitN));}
 $('wsum').textContent='대기 '+waitN+'팀 · 오늘 접수 '+j.counts.total+' · 착석 '+j.counts.seated+' · 취소 '+j.counts.cancelled+' (10초마다 갱신)';
 var l=$('wlist');l.textContent='';if(!waitN)l.appendChild(el('div','대기 중인 손님이 없습니다.','card'));
 j.list.forEach(function(w){var c=el('div',null,'card'+(w.status==='called'?' called':''));
  c.appendChild(el('h2',w.no+'번'+(w.status==='called'?' (호출함)':'')));
  c.appendChild(el('div','총 '+(w.adults+w.kids+w.infants)+'명 · 성인 '+w.adults+' 초등 '+w.kids+' 유아 '+w.infants));
  if(w.seat)c.appendChild(el('b',w.seat==='together'?'옆으로 나란히 희망':'따로 앉기 가능'));
  c.appendChild(el('div',w.at+' 접수','small'));
  var r=el('div',null,'acts');[['호출 표시','called'],['착석','seated'],['취소','cancelled']].forEach(function(s){var b=el('button',s[0],'sub');
   b.onclick=function(){if(s[1]!=='cancelled'||confirm(w.no+'번을 취소할까요?'))waiting(w.id,s[1]);};r.appendChild(b);});c.appendChild(r);l.appendChild(c);});
 stats();
}).catch(net);}

/* 현황·손님·설정 */
function load(fill){admin('load').then(function(j){if(!j.ok)return;render(j,fill);});}
function lastBackup(){try{return localStorage.getItem('smbk')||'';}catch(e){return '';}}
function stats(){if(!D)return;var s=D.stats,g=$('stats');g.textContent='';
 [['지금 대기',waitN+'팀'],['오늘 룰렛',s.today+'명'],['전체 손님',s.members+'명'],['광고 동의',s.marketing+'명'],['단골(3회 이상)',s.regulars+'명'],['오늘 착석',seatN+'팀'],['발급 쿠폰',s.issued+'장'],['사용 쿠폰',s.used+'장']].forEach(function(x){var d=el('div',x[0]);d.appendChild(el('b',x[1]));g.appendChild(d);});
 var l=lastBackup(),todo=[];if(!l||Date.now()-new Date(l)>7*864e5)todo.push('⚠ 백업한 지 일주일이 넘었거나 아직 없습니다 (설정 → 백업).');if(!D.has_pin)todo.push('⚠ 직원 번호를 정해 주세요.');
 $('todo').textContent=todo.join(' ');$('lastbk').textContent='이 기기의 마지막 백업: '+(l?new Date(l).toLocaleDateString('ko-KR'):'없음');}
function render(j,fill){D=j;stats();members();
 if(!fill&&tab==='set')return;$('video').value=j.video_url;var p=$('prizes');p.textContent='';
 j.prizes.forEach(function(x){var tr=el('tr');[['text',x.name],['number',x.pct],['number',x.cap||0]].forEach(function(f){var td=el('td'),i=el('input');i.type=f[0];i.value=f[1];if(f[0]==='number'){i.step='any';i.min='0';}i.style.cssText='font-size:15px;padding:6px';td.appendChild(i);tr.appendChild(td);});p.appendChild(tr);});}
function members(){if(!D)return;var q=$('q').value.trim(),n=digits(q),only=$('only').checked,reg=$('reg').checked,l=$('mlist');l.textContent='';
 var f=D.members.filter(function(x){return(!only||x.marketing)&&(!reg||x.spins>=3)&&(!q||(x.name||'').indexOf(q)>=0||(n&&x.phone.indexOf(n)>=0));});
 if($('sort').checked)f.sort(function(a,b){return b.spins-a.spins;});
 $('mcount').textContent=f.length+'명'+(f.length>300?' (앞 300명 표시, 검색해 주세요)':'')+(f.length?' · 줄을 누르면 상세 내역':'');
 if(!f.length)return;
 var tb=el('table',null,'mt'),head=el('tr');['성함','휴대폰','광고','게임','사용','최근'].forEach(function(h,i){head.appendChild(el('th',h,i?'':'nm'));});tb.appendChild(head);
 var today=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Seoul'});
 f.slice(0,300).forEach(function(x){var tr=el('tr',null,'r');
  tr.appendChild(el('td',(x.spins>=3?'⭐':'')+(x.name||'-'),'nm'));
  [x.phone.replace(/^(\d{3})(\d{4})(\d{4})$/,'$1-$2-$3'),x.marketing?'○':'-',x.spins,x.used,x.games.length?x.games[0].day.slice(5):'-'].forEach(function(v){tr.appendChild(el('td',v));});
  var det=null;tr.onclick=function(){if(det){det.remove();det=null;tr.className='r';return;}
   tr.className='r open';det=el('tr');var c=el('td',null,'det');c.colSpan=6;det.appendChild(c);
   c.appendChild(el('div','가입 '+x.joined,'small'));
   x.games.forEach(function(g){c.appendChild(el('div',g.day+' · '+g.name+' · '+(g.used?g.used+' 사용':g.expires<today?'기간 만료':'미사용')));});
   var r=el('div',null,'acts');function btn(t,a,ask){var b=el('button',t,'sub');b.onclick=function(){if(confirm(x.phone+' '+ask))admin(a,{phone:x.phone}).then(function(k){if(k.ok){render(k);toast('처리했습니다.');}});};r.appendChild(b);}
   var cp=el('button','쿠폰 보기','sub');cp.onclick=function(){$('cphone').value=x.phone;show('coupon');coupon(null);};r.appendChild(cp);
   if(x.marketing)btn('수신거부','optout','광고 수신거부 처리할까요?');btn('삭제','delete','손님 정보와 쿠폰을 모두 지울까요? 되돌릴 수 없습니다.');c.appendChild(r);
   tr.parentNode.insertBefore(det,tr.nextSibling);};
  tb.appendChild(tr);});
 l.appendChild(tb);}

/* 쿠폰 */
var cph='';
function coupon(use,name){if(!use)cph=digits($('cphone').value);rpc('ev_staff',{p_pin:TOK,p_phone:cph,p_use:use}).then(function(j){
 var box=$('cbox');if(!j.ok){if(j.error==='pin'){logout('다시 로그인해 주세요.');return;}toast(ERR[j.error]||'처리하지 못했습니다.');if(!use)box.hidden=true;return;}
 box.hidden=false;box.textContent='';if(!j.coupons.length)box.appendChild(el('p','사용할 쿠폰이 없습니다.'));
 j.coupons.forEach(function(c){var r=el('div',null,'row'),a=el('div');a.appendChild(el('b',c.rank+'등 · '+c.name));a.appendChild(el('div',c.expires+' 까지','small'));r.appendChild(a);
  if(c.usable){var b=el('button','사용 완료','sub');b.onclick=function(){if(confirm(c.name+' 쿠폰을 사용 처리할까요? 되돌릴 수 없습니다.'))coupon(c.id,c.name);};r.appendChild(b);}else r.appendChild(el('span','다음 방문부터','small'));box.appendChild(r);});
 if(use)toast(name+' 사용 처리했습니다.');}).catch(net);}

function owner(setup){rpc('ev_login',{p_pw:$('pw').value,p_setup:setup}).then(function(j){if(!j.ok){toast(ERR[j.error]||'로그인하지 못했습니다.');return;}
 TOK=j.token;ROLE='owner';$('pw').value='';keep();enter();}).catch(net);};
$('inOwner').onclick=function(){owner(false);};$('setup').onclick=function(){owner(true);};
$('inStaff').onclick=function(){var p=$('pw').value;rpc('ev_wait_staff',{p_pin:p}).then(function(j){if(!j.ok){toast(ERR[j.error]||'로그인하지 못했습니다.');return;}
 TOK=p;ROLE='staff';$('pw').value='';keep();enter();}).catch(net);};
$('out').onclick=function(){logout();};
$('find').onclick=function(){coupon(null);};$('cphone').oninput=function(){$('cbox').hidden=true;};
$('q').oninput=members;$('sform').onsubmit=function(e){e.preventDefault();members();document.activeElement.blur();toast('검색 결과 '+$('mcount').textContent.split(' · ')[0]);};$('only').onchange=members;$('reg').onchange=members;$('sort').onchange=members;
$('copy').onclick=function(){if(!D)return;var l=D.members.filter(function(x){return x.marketing;}).map(function(x){return x.phone;});
 navigator.clipboard.writeText(l.join('\n')).then(function(){toast(l.length+'개 번호를 복사했습니다.');});};
$('save').onclick=function(){var pz=Array.prototype.map.call($('prizes').rows,function(r,i){var a=r.querySelectorAll('input');return{rank:i+1,name:a[0].value.trim(),pct:Number(a[1].value),cap:Math.floor(Number(a[2].value))};});
 admin('save',{prizes:pz,video_url:$('video').value.trim()}).then(function(j){if(j.ok){render(j,true);toast('저장했습니다.');}});};
$('savepin').onclick=function(){admin('pin',{pin:$('pin').value}).then(function(j){if(j.ok){$('pin').value='';render(j);toast('직원 번호를 바꿨습니다.');}});};
$('backup').onclick=function(){admin('backup').then(function(j){if(!j.ok)return;var a=el('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(j)],{type:'application/json'}));a.download='suraillmi-'+j.at.slice(0,10)+'.json';a.click();
 try{localStorage.setItem('smbk',new Date().toISOString());}catch(e){}stats();toast('손님 '+j.members.length+'명을 백업했습니다.');});};
$('restore').onclick=function(){$('file').click();};
$('file').onchange=function(){var f=this.files[0];this.value='';if(!f)return;f.text().then(function(t){var d=JSON.parse(t);if(!d.members||!d.coupons)throw 0;
 return admin('restore',d).then(function(j){if(!j.ok)return;toast('손님 '+j.members+'명, 쿠폰 '+j.coupons+'장, 방문 '+j.visits+'건을 되살렸습니다.');load();});}).catch(function(){toast('백업 파일이 아닙니다.');});};
try{var s=JSON.parse(sessionStorage.getItem('sm'));if(s){ROLE=s[0];TOK=s[1];enter();}}catch(e){}
