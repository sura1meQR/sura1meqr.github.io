// 간판 사진: 네 귀퉁이를 맞추면 글씨를 원래 색 그대로 따라 그리거나(투명 PNG 1536x400), 사진 그대로(1520x400) 반듯하게 편다
(function(){
var W=1520,H=400;
function cv(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function solve(A,b){var n=8,i,j,k;for(i=0;i<n;i++){var m=i;for(k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[m][i]))m=k;var t=A[i];A[i]=A[m];A[m]=t;var u=b[i];b[i]=b[m];b[m]=u;
 for(k=i+1;k<n;k++){var f=A[k][i]/A[i][i];for(j=i;j<n;j++)A[k][j]-=f*A[i][j];b[k]-=f*b[i];}}
 var x=[];for(i=n-1;i>=0;i--){var s=b[i];for(j=i+1;j<n;j++)s-=A[i][j]*x[j];x[i]=s/A[i][i];}return x;}
// 반듯한 w x h 사각형의 점을 사진 속 네 귀퉁이(왼위, 오위, 오아래, 왼아래)로 옮기는 식
function homography(w,h,q){var from=[[0,0],[w,0],[w,h],[0,h]],A=[],b=[];for(var i=0;i<4;i++){var x=from[i][0],y=from[i][1],X=q[i][0],Y=q[i][1];A.push([x,y,1,0,0,0,-x*X,-y*X]);b.push(X);A.push([0,0,0,x,y,1,-x*Y,-y*Y]);b.push(Y);}return solve(A,b);}
function warp(src,q,w,h){var s=src.getContext('2d').getImageData(0,0,src.width,src.height),m=homography(w,h,q),out=new ImageData(w,h),S=s.data,D=out.data,sw=s.width,sh=s.height;
 for(var y=0;y<h;y++)for(var x=0;x<w;x++){var z=m[6]*(x+.5)+m[7]*(y+.5)+1,u=(m[0]*(x+.5)+m[1]*(y+.5)+m[2])/z-.5,v=(m[3]*(x+.5)+m[4]*(y+.5)+m[5])/z-.5;
  u=Math.max(0,Math.min(sw-1.001,u));v=Math.max(0,Math.min(sh-1.001,v));var a=u|0,c=v|0,fx=u-a,fy=v-c,p=(c*sw+a)*4,r=p+sw*4,o=(y*w+x)*4;
  for(var k=0;k<3;k++)D[o+k]=(S[p+k]*(1-fx)+S[p+4+k]*fx)*(1-fy)+(S[r+k]*(1-fx)+S[r+4+k]*fx)*fy;D[o+3]=255;}
 return out;}
// 한쪽만 어둡게 찍힌 사진: 바탕색 점들의 밝기 기울기를 구해 고르게 편다
function flatten(img){var D=img.data,w=img.width,h=img.height,bins={},i,x,y,best,bn=0;
 function key(i){var s=D[i]+D[i+1]+D[i+2]+1;return (D[i]*6/s|0)*8+(D[i+1]*6/s|0);}
 for(i=0;i<D.length;i+=16){var k=key(i);bins[k]=(bins[k]||0)+1;if(bins[k]>bn){bn=bins[k];best=k;}}
 var S=[[0,0,0],[0,0,0],[0,0,0]],t=[0,0,0],mean=0,n=0;
 for(y=0;y<h;y+=3)for(x=0;x<w;x+=3){i=(y*w+x)*4;if(key(i)!==+best)continue;var L=D[i]+D[i+1]+D[i+2],v=[1,x/w,y/h];for(var a=0;a<3;a++){for(var b=0;b<3;b++)S[a][b]+=v[a]*v[b];t[a]+=v[a]*L;}mean+=L;n++;}
 if(n<50)return;mean/=n;
 for(var c=0;c<3;c++)for(var r=c+1;r<3;r++){var f=S[r][c]/S[c][c];for(var q=c;q<3;q++)S[r][q]-=f*S[c][q];t[r]-=f*t[c];}
 var z=[0,0,0];for(r=2;r>=0;r--){var u=t[r];for(q=r+1;q<3;q++)u-=S[r][q]*z[q];z[r]=u/S[r][r];}
 if(!isFinite(z[0]+z[1]+z[2]))return;
 for(y=0;y<h;y++)for(x=0;x<w;x++){i=(y*w+x)*4;var g=Math.max(.6,Math.min(1.7,mean/Math.max(1,z[0]+z[1]*x/w+z[2]*y/h)));D[i]=Math.min(255,D[i]*g);D[i+1]=Math.min(255,D[i+1]*g);D[i+2]=Math.min(255,D[i+2]*g);}}
// 따라 그리기: 사진에서 바탕과 다른 글씨·그림만 골라 원래 색 그대로, 매끈한 가장자리로 다시 그린다 (투명 바탕 1536x400)
var NW=1536,NH=400;
function trace(img){flatten(img);var D=img.data,w=img.width,h=img.height,n=w*h,i,j,x,y,bins={},best=null;
 // 1. 바탕색: 가장 많은 색
 for(i=0;i<n;i+=3){var k=(D[i*4]>>5)*64+(D[i*4+1]>>5)*8+(D[i*4+2]>>5),o=bins[k]||(bins[k]=[0,0,0,0]);o[0]++;o[1]+=D[i*4];o[2]+=D[i*4+1];o[3]+=D[i*4+2];if(!best||o[0]>best[0])best=o;}
 var bg=[best[1]/best[0],best[2]/best[0],best[3]/best[0]],dist=new Float32Array(n),hist=new Array(256).fill(0);
 for(i=0;i<n;i++){var d=Math.min(255,Math.hypot(D[i*4]-bg[0],D[i*4+1]-bg[1],D[i*4+2]-bg[2])*.7);dist[i]=d;hist[d|0]++;}
 // 2. 바탕과 글씨를 가르는 기준 (오츠)
 var total=0;for(i=0;i<256;i++)total+=i*hist[i];var wb=0,sb=0,bv=0,thr=60;
 for(i=0;i<256;i++){wb+=hist[i];if(!wb)continue;if(wb===n)break;sb+=i*hist[i];var m1=sb/wb,m2=(total-sb)/(n-wb),v=wb*(n-wb)*(m1-m2)*(m1-m2);if(v>bv){bv=v;thr=i;}}
 thr=Math.max(40,thr);
 // 3. 덩어리 나누기, 테두리에 붙은 큰 덩어리·가는 선·티 버리기
 var lab=new Int32Array(n),comps=[],stack=[];
 for(i=0;i<n;i++){if(lab[i]||dist[i]<=thr)continue;var c={id:comps.length+1,x0:w,y0:h,x1:0,y1:0,area:0};stack.push(i);lab[i]=c.id;
  while(stack.length){j=stack.pop();x=j%w;y=j/w|0;c.area++;if(x<c.x0)c.x0=x;if(x>c.x1)c.x1=x;if(y<c.y0)c.y0=y;if(y>c.y1)c.y1=y;
   if(x>0&&!lab[j-1]&&dist[j-1]>thr){lab[j-1]=c.id;stack.push(j-1);}if(x<w-1&&!lab[j+1]&&dist[j+1]>thr){lab[j+1]=c.id;stack.push(j+1);}
   if(j>=w&&!lab[j-w]&&dist[j-w]>thr){lab[j-w]=c.id;stack.push(j-w);}if(j<n-w&&!lab[j+w]&&dist[j+w]>thr){lab[j+w]=c.id;stack.push(j+w);}}
  comps.push(c);}
 var keep=comps.filter(function(c){var cw=c.x1-c.x0+1,ch=c.y1-c.y0+1,edge=c.x0<3||c.y0<3||c.x1>w-4||c.y1>h-4;
  if(c.area<h*h*.0003)return false;if(edge&&(cw>w*.3||ch>h*.6||c.area<h*h*.004))return false;if((cw>w*.45&&(ch<h*.07||c.area<cw*ch*.18))||(ch>h*.6&&cw<h*.05))return false;return true;});
 var par=keep.map(function(c,i){return i;});function find(a){while(par[a]!==a)a=par[a]=par[par[a]];return a;}
 var pad=h*.018;keep.forEach(function(a,i){keep.forEach(function(b,j){if(j>i&&a.x0-pad<=b.x1+pad&&b.x0-pad<=a.x1+pad&&a.y0-pad<=b.y1+pad&&b.y0-pad<=a.y1+pad)par[find(i)]=find(j);});});
 var grp={};keep.forEach(function(c,i){var g=find(i),o=grp[g]||(grp[g]=[c.y0,c.y1]);o[0]=Math.min(o[0],c.y0);o[1]=Math.max(o[1],c.y1);});
 var big=0;keep.forEach(function(c,i){var o=grp[find(i)];c.tall=o[1]-o[0];big=Math.max(big,c.tall);});
 keep=keep.filter(function(c){return c.tall>=big*.22;});
 var on=new Uint8Array(comps.length+1),x0=w,y0=h,x1=0,y1=0,area=0;
 keep.forEach(function(c){on[c.id]=1;x0=Math.min(x0,c.x0);y0=Math.min(y0,c.y0);x1=Math.max(x1,c.x1);y1=Math.max(y1,c.y1);area+=c.area;});
 if(!keep.length||area<n*.008||area>n*.65)return null;
 // 4. 색 고르기: 글씨 색을 최대 6가지로 모으고, 아주 가까운 색은 합친다
 function d2(a,b){var p=a[0]-b[0],q=a[1]-b[1],r=a[2]-b[2];return p*p+q*q+r*r;}
 var P=[],step=Math.max(1,area/8000|0),cnt=0;for(i=0;i<n;i++)if(on[lab[i]]&&(cnt++%step===0))P.push([D[i*4],D[i*4+1],D[i*4+2]]);
 var C=[P[0]];while(C.length<6){var far=null,fd=-1;P.forEach(function(p){var m=1e9;C.forEach(function(q){m=Math.min(m,d2(p,q));});if(m>fd){fd=m;far=p;}});if(fd<900)break;C.push(far);}
 for(var it=0;it<14;it++){var S=C.map(function(){return[0,0,0,0];});P.forEach(function(p){var bi=0,bd=1e9;C.forEach(function(q,k){var e=d2(p,q);if(e<bd){bd=e;bi=k;}});var t=S[bi];t[0]+=p[0];t[1]+=p[1];t[2]+=p[2];t[3]++;});
  C=S.filter(function(t){return t[3]>P.length*.004;}).map(function(t){return[t[0]/t[3],t[1]/t[3],t[2]/t[3]];});
  for(var a=0;a<C.length;a++)for(var b=C.length-1;b>a;b--)if(d2(C[a],C[b])<1600){C[a]=[(C[a][0]+C[b][0])/2,(C[a][1]+C[b][1])/2,(C[a][2]+C[b][2])/2];C.splice(b,1);}}
 // 5. 칸마다 색 번호. 가장자리 바깥 3칸은 옆 글씨 색을 이어받아 부드럽게
 var cl=new Int8Array(n).fill(-1),A=new Float32Array(n),near=function(i){var p=[D[i*4],D[i*4+1],D[i*4+2]],bi=0,bd=1e9;for(var k=0;k<C.length;k++){var e=d2(p,C[k]);if(e<bd){bd=e;bi=k;}}return bi;};
 for(i=0;i<n;i++)if(on[lab[i]]){cl[i]=near(i);A[i]=1;}
 for(var ring=0;ring<3;ring++){var add=[];for(i=0;i<n;i++){if(cl[i]>=0)continue;x=i%w;var f=-1;if(x>0&&cl[i-1]>=0)f=i-1;else if(x<w-1&&cl[i+1]>=0)f=i+1;else if(i>=w&&cl[i-w]>=0)f=i-w;else if(i<n-w&&cl[i+w]>=0)f=i+w;
  if(f>=0){var al=Math.max(0,Math.min(1,(dist[i]-thr*.45)/(thr*.55)));if(al>.02)add.push(i,cl[f],al);}}
  for(j=0;j<add.length;j+=3){cl[add[j]]=add[j+1];A[add[j]]=add[j+2];}}
 // 6. 색마다 판을 만들어 매끈하게 깎은 뒤, 1536x400 안에 비율 그대로 꽉 맞춘다
 x0=Math.max(0,x0-3);y0=Math.max(0,y0-3);x1=Math.min(w-1,x1+3);y1=Math.min(h-1,y1+3);
 var cw=x1-x0+1,ch=y1-y0+1,sc=Math.min((NW-80)/cw,(NH-56)/ch),ow=cw*sc,oh=ch*sc,ox=(NW-ow)/2,oy=(NH-oh)/2;
 var share=C.map(function(){return 0;});for(i=0;i<n;i++)if(cl[i]>=0)share[cl[i]]++;
 var order=C.map(function(c,k){return k;}).sort(function(a,b){return share[b]-share[a];});
 var out=cv(NW,NH),g=out.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 order.forEach(function(k,rank){var col=C[k],mx=Math.max(col[0],col[1],col[2]),mn=Math.min(col[0],col[1],col[2]),l=(mx+mn)/2;
  // 선명하게: 채도를 조금 올린다 (색 자체는 그대로)
  var r=col.map(function(v){return Math.max(0,Math.min(255,l+(v-l)*1.12));});
  var later={};order.slice(rank+1).forEach(function(q){later[q]=1;});
  var m=new ImageData(cw,ch),M=m.data;
  for(y=0;y<ch;y++)for(x=0;x<cw;x++){var p=(y0+y)*w+x0+x,o=(y*cw+x)*4,a=0;
   if(cl[p]===k)a=A[p];else if(later[cl[p]]&&A[p]>.5){var X=x0+x;if((X>0&&cl[p-1]===k)||(X<w-1&&cl[p+1]===k)||(p>=w&&cl[p-w]===k)||(p<n-w&&cl[p+w]===k))a=1;}
   if(a>0){var t=Math.max(0,Math.min(1,(a-.3)/.4));M[o]=r[0];M[o+1]=r[1];M[o+2]=r[2];M[o+3]=t*t*(3-2*t)*255;}}
  var layer=cv(cw,ch);layer.getContext('2d').putImageData(m,0,0);g.drawImage(layer,ox,oy,ow,oh);});
 out.isPng=true;return out;}
// 저장 전 미리보기: 나무판 위에 그린 간판과 번지는 빛
function board(src){var c=cv(NW,NH),g=c.getContext('2d');g.fillStyle='#2b211c';g.fillRect(0,0,NW,NH);g.fillStyle='#46362c';for(var x=14;x<NW;x+=30)g.fillRect(x,8,15,NH-16);
 if(src.isPng){g.globalCompositeOperation='lighter';[[10,.5],[22,.45]].forEach(function(p){var s=cv(NW/p[0]|0,NH/p[0]|0);s.getContext('2d').drawImage(src,0,0,s.width,s.height);g.globalAlpha=p[1];g.drawImage(s,0,0,NW,NH);});g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(src,0,0);return c;}
 var small=cv(NW/12|0,NH/12|0);small.getContext('2d').drawImage(src,0,0,small.width,small.height);g.globalCompositeOperation='lighter';g.drawImage(small,0,0,NW,NH);g.drawImage(src,0,0);return c;}
function render(src,q,redraw){function len(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
 var ratio=(len(q[0],q[1])+len(q[3],q[2]))/Math.max(1,len(q[0],q[3])+len(q[1],q[2])),w=W,h=H;
 if(Math.abs(ratio/(W/H)-1)>.16){if(ratio>W/H)h=Math.max(40,Math.round(W/ratio));else w=Math.max(40,Math.round(H*ratio));}
 if(redraw){var th=Math.max(400,Math.min(800,Math.round(Math.max(len(q[0],q[3]),len(q[1],q[2]))*2))),nw=Math.max(th,Math.min(3200,Math.round(th*ratio)));return trace(warp(src,q,nw,th));}
 var img=warp(src,q,w,h);var part=cv(w,h);part.getContext('2d').putImageData(img,0,0);
 var out=cv(W,H),g=out.getContext('2d');g.fillStyle=edgeColor(img);g.fillRect(0,0,W,H);g.drawImage(part,(W-w)/2,(H-h)/2);return out;}
// 사진 둘레의 민무늬 여백(검은 띠 등)을 빼고 시작점을 잡는다
function inner(src){var D=src.getContext('2d').getImageData(0,0,src.width,src.height).data,w=src.width,h=src.height;
 function flat(x0,y0,dx,dy,n){var lo=999,hi=-1,sum=0,c=0;for(var i=0;i<n;i+=3){var p=((y0+dy*i)*w+x0+dx*i)*4,v=(D[p]+D[p+1]+D[p+2])/3;sum+=v;c++;if(v<lo)lo=v;if(v>hi)hi=v;}return{same:hi-lo<14,v:sum/c};}
 function scan(from,step,limit,get){var first=get(from),i=0;if(!first.same)return 0;while(i<limit){var l=get(from+step*i);if(!l.same||Math.abs(l.v-first.v)>8)break;i++;}return i>=limit?0:i;}
 function col(x){return flat(x,0,0,1,h);}function row(y){return flat(0,y,1,0,w);}
 var l=scan(0,1,w*.4|0,col),r=scan(w-1,-1,w*.4|0,col),t=scan(0,1,h*.4|0,row),b=scan(h-1,-1,h*.4|0,row);
 if(l+r+t+b<8)return[[.05*w,.05*h],[.95*w,.05*h],[.95*w,.95*h],[.05*w,.95*h]];
 return[[l,t],[w-r,t],[w-r,h-b],[l,h-b]];}
// 편집 화면을 box 안에 연다. done(base64 jpeg)
window.signEditor=function(file,box,done,cancel){var url=typeof file==='string'?file:URL.createObjectURL(file),im=new Image();
 im.onerror=function(){if(typeof file!=='string')URL.revokeObjectURL(url);cancel(true);};
 im.onload=function(){if(typeof file!=='string')URL.revokeObjectURL(url);var k=Math.min(1,1600/Math.max(im.width,im.height)),src=cv(Math.round(im.width*k),Math.round(im.height*k));src.getContext('2d').drawImage(im,0,0,src.width,src.height);
  var q=inner(src),redraw=true,out;
  box.textContent='';
  var tip=document.createElement('p');tip.className='info';tip.textContent='점 4개를 끌어서 간판의 네 귀퉁이에 맞추세요.';box.appendChild(tip);
  var pad=cv(src.width,src.height);pad.className='signpad';pad.style.cssText='display:block;max-width:100%;max-height:60vh;margin:8px auto;touch-action:none;cursor:crosshair';box.appendChild(pad);
  var cap=document.createElement('p');cap.className='info';cap.textContent='손님에게 보이는 모습';box.appendChild(cap);
  var view=document.createElement('canvas');view.className='signview';view.width=W;view.height=H;view.style.cssText='display:block;width:100%;border-radius:8px';box.appendChild(view);
  function draw(){var g=pad.getContext('2d'),r=pad.width/Math.max(1,pad.clientWidth||pad.width);g.drawImage(src,0,0);g.strokeStyle='#ffd400';g.lineWidth=3*r;g.beginPath();q.forEach(function(p,i){g[i?'lineTo':'moveTo'](p[0],p[1]);});g.closePath();g.stroke();
   q.forEach(function(p){g.beginPath();g.arc(p[0],p[1],11*r,0,7);g.fillStyle='rgba(255,212,0,.55)';g.fill();g.stroke();});}
  function make(){out=render(src,q,redraw);var g=view.getContext('2d');view.width=out?out.width:W;if(save)save.disabled=!out;
   warn.hidden=!!out;if(out)g.drawImage(redraw?board(out):out,0,0);}
  var drag=-1,save=null,warn=document.createElement('p');warn.className='info';warn.hidden=true;warn.textContent='이 사진에서는 글씨를 따라 그리지 못했습니다. 네 귀퉁이를 간판 안쪽에 맞추거나 [사진 그대로]를 눌러 주세요.';box.appendChild(warn);
  function at(e){var b=pad.getBoundingClientRect();return[Math.max(0,Math.min(pad.width,(e.clientX-b.left)*pad.width/b.width)),Math.max(0,Math.min(pad.height,(e.clientY-b.top)*pad.height/b.height))];}
  pad.onpointerdown=function(e){var p=at(e),best=0;q.forEach(function(c,i){if(Math.hypot(c[0]-p[0],c[1]-p[1])<Math.hypot(q[best][0]-p[0],q[best][1]-p[1]))best=i;});drag=best;pad.setPointerCapture(e.pointerId);q[drag]=p;draw();};
  pad.onpointermove=function(e){if(drag<0)return;q[drag]=at(e);draw();};
  pad.onpointerup=pad.onpointercancel=function(){if(drag<0)return;drag=-1;make();};
  function button(row,text,cls,fn){var b=document.createElement('button');b.type='button';b.textContent=text;b.className=cls;b.onclick=fn;row.appendChild(b);return b;}
  function row(){var d=document.createElement('div');d.className='acts';d.style.cssText='margin-top:8px;grid-template-columns:1fr 1fr';box.appendChild(d);return d;}
  var m=row(),a=button(m,'똑같이 따라 그리기','',function(){mode(true);}),b=button(m,'사진 그대로','sub',function(){mode(false);});
  function mode(v){redraw=v;a.className=v?'':'sub';b.className=v?'sub':'';make();}
  var s=row();save=button(s,'이 간판 저장','',function(){done(out.isPng?out.toDataURL('image/png').split(',')[1]:out.toDataURL('image/jpeg',.88).split(',')[1]);});button(s,'취소','sub',function(){cancel();});save.disabled=!out;
  draw();make();};
 im.src=url;};
})();
