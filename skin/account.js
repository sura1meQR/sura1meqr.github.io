// 이메일 인증 코드 요청 (가입·비밀번호 찾기·이메일 연결·본사 계정 공통)
var AERR={img:'간판 사진을 올리지 못했습니다. 다른 사진으로 해 주세요.',biz:'사업자 정보를 입력해 주세요. 화면을 새로고침하면 입력 칸이 보입니다.',bizno:'사업자등록번호 10자리를 확인해 주세요.',ceo:'대표자 이름을 적어 주세요.',addr:'사업장 주소를 적어 주세요.',biztype:'업태를 적어 주세요.',bizitem:'종목을 적어 주세요.',doc:'사업자등록증 사진이나 PDF(3MB 이하)를 첨부해 주세요.',nodoc:'첨부된 등록증이 없습니다.',region:'지역(시·도와 시·군)을 골라 주세요.',category:'업종을 골라 주세요.',sign:'간판 글씨를 확인해 주세요. 빈칸 없이 적어 주세요.',email:'이메일 주소를 확인해 주세요.',email_taken:'이미 가입된 이메일입니다.',code_taken:'이미 쓰는 매장 코드입니다.',code:'매장 코드는 영어 소문자·숫자 3~20자입니다.',name:'가게 이름은 1~12자입니다.',phone:'연락처를 확인해 주세요.',
 short:'비밀번호는 8자 이상이어야 합니다.',short10:'본사 비밀번호는 10자 이상이어야 합니다.',otp:'인증 코드가 틀렸거나 시간이 지났습니다.',invite:'초대 번호가 틀렸거나 기간이 지났습니다.',too_many:'요청이 많습니다. 1시간 뒤 다시 해 주세요.',mail_failed:'메일을 보내지 못했습니다.',mail_off:'메일 발송 설정이 없습니다.',pw:'아이디나 비밀번호가 맞지 않습니다.',locked:'여러 번 틀려 10분간 잠겼습니다.',pending:'가입 승인을 기다리는 중입니다.',stopped:'이용이 중지된 매장입니다. 본사에 문의해 주세요.',login:'다시 로그인해 주세요.'};
function sendCode(email,purpose){return fetch(SB+'/functions/v1/dg-mail',{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY},body:JSON.stringify({email:email,purpose:purpose})}).then(function(r){return r.json();});}
// 사업자등록증 파일 읽기: 사진은 긴 변 2000px JPEG로 줄이고, PDF는 3MB까지
function readDoc(f){return new Promise(function(ok,no){var bad=function(){no(new Error('doc'));};
 function read(blob,mime){var r=new FileReader();r.onload=function(){var d=String(r.result).split(',')[1]||'';if(!d||d.length>4200000)return bad();ok({name:f.name,mime:mime,data:d});};r.onerror=bad;r.readAsDataURL(blob);}
 if(f.type==='application/pdf')return f.size>3000000?bad():read(f,f.type);
 var u=URL.createObjectURL(f),im=new Image();im.onerror=function(){URL.revokeObjectURL(u);bad();};
 im.onload=function(){var k=Math.min(1,2000/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(function(b){b?read(b,'image/jpeg'):bad();},'image/jpeg',.82);};im.src=u;});}
// 간판 사진: 어떤 사진이든 1520x400 칸에 비율 그대로 맞춰 넣는다 (항상 같은 크기)
function signImage(f){return new Promise(function(ok,no){var u=URL.createObjectURL(f),im=new Image();im.onerror=function(){URL.revokeObjectURL(u);no(new Error('img'));};
 im.onload=function(){var W=1520,H=400,c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d');g.fillStyle='#1a1512';g.fillRect(0,0,W,H);
  var k=Math.min(W/im.width,H/im.height),w=im.width*k,h=im.height*k;g.drawImage(im,(W-w)/2,(H-h)/2,w,h);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.85).split(',')[1]);};im.src=u;});}
