// 화면을 누르면 전체화면(주소창 숨김). 아이폰은 지원하지 않아 그대로 둔다.
var FULL=(function(){var d=document,e=d.documentElement,f=e.requestFullscreen||e.webkitRequestFullscreen;
 var can=!!f&&!!(d.fullscreenEnabled||d.webkitFullscreenEnabled),app=window.matchMedia&&matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches;
 function go(){if(!can||d.fullscreenElement||d.webkitFullscreenElement)return;try{var p=f.call(e,{navigationUI:'hide'});if(p&&p.catch)p.catch(function(){});}catch(x){}}
 d.addEventListener('click',go);d.addEventListener('keydown',function(k){if(k.keyCode===13)go();});
 return {can:can&&!app,go:go};})();
