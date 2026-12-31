// 간판 사진: 네 귀퉁이를 맞추면 글씨를 따내 네온 간판(1536x400)으로 만들거나, 사진 그대로(1520x400) 반듯하게 편다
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
// 글씨 따내기: 사진에서 바탕과 다른 글씨 모양만 골라, 검은 바탕 1536x400 에 네온 색으로 다시 그린다
// 큰 글씨(가게 이름)는 노랑, 작은 글씨는 흰색, 색이 있는 네모 표시는 원래 색 그대로
var NW=1536,NH=400;
function neonize(img){flatten(img);var D=img.data,w=img.width,h=img.height,n=w*h,i,j,x,y,bins={},best=null;
 for(i=0;i<n;i+=3){var k=(D[i*4]>>5)*64+(D[i*4+1]>>5)*8+(D[i*4+2]>>5),o=bins[k]||(bins[k]=[0,0,0,0]);o[0]++;o[1]+=D[i*4];o[2]+=D[i*4+1];o[3]+=D[i*4+2];if(!best||o[0]>best[0])best=o;}
 var bg=[best[1]/best[0],best[2]/best[0],best[3]/best[0]],dist=new Uint8Array(n),hist=new Array(256).fill(0);
 for(i=0;i<n;i++){var d=Math.min(255,Math.hypot(D[i*4]-bg[0],D[i*4+1]-bg[1],D[i*4+2]-bg[2])*.7)|0;dist[i]=d;hist[d]++;}
 var total=0;for(i=0;i<256;i++)total+=i*hist[i];var wb=0,sb=0,bv=0,thr=60;
 for(i=0;i<256;i++){wb+=hist[i];if(!wb)continue;if(wb===n)break;sb+=i*hist[i];var m1=sb/wb,m2=(total-sb)/(n-wb),v=wb*(n-wb)*(m1-m2)*(m1-m2);if(v>bv){bv=v;thr=i;}}
 thr=Math.max(45,thr);
 var lab=new Int32Array(n),comps=[],stack=[];
 for(i=0;i<n;i++){if(lab[i]||dist[i]<=thr)continue;var c={id:comps.length+1,x0:w,y0:h,x1:0,y1:0,area:0,sat:0};stack.push(i);lab[i]=c.id;
  while(stack.length){j=stack.pop();x=j%w;y=j/w|0;c.area++;if(x<c.x0)c.x0=x;if(x>c.x1)c.x1=x;if(y<c.y0)c.y0=y;if(y>c.y1)c.y1=y;var r=D[j*4],g=D[j*4+1],bl=D[j*4+2],mx=Math.max(r,g,bl);c.sat+=mx?(mx-Math.min(r,g,bl))/mx:0;
   [x>0?j-1:-1,x<w-1?j+1:-1,j-w,j+w].forEach(function(q){if(q>=0&&q<n&&!lab[q]&&dist[q]>thr){lab[q]=c.id;stack.push(q);}});}
  comps.push(c);}
 var keep=comps.filter(function(c){var cw=c.x1-c.x0+1,ch=c.y1-c.y0+1,edge=c.x0<3||c.y0<3||c.x1>w-4||c.y1>h-4;
  if(c.area<h*h*.0004)return false;if(edge&&(cw>w*.3||ch>h*.6||c.area<h*h*.004))return false;if((cw>w*.45&&(ch<h*.07||c.area<cw*ch*.18))||(ch>h*.6&&cw<h*.05))return false;
  c.sat/=c.area;c.badge=c.sat>.35&&c.area>cw*ch*.55&&cw>h*.18&&ch>h*.12&&cw<ch*6&&cw>ch*.8&&cw*ch>h*h*.04;return true;});
 // 가까이 있는 조각끼리 한 글자로 묶어 글자 높이를 잰다
 var par=keep.map(function(c,i){return i;});function find(a){while(par[a]!==a)a=par[a]=par[par[a]];return a;}
 var pad=h*.018;keep.forEach(function(a,i){keep.forEach(function(b,j){if(j>i&&!a.badge&&!b.badge&&a.x0-pad<=b.x1+pad&&b.x0-pad<=a.x1+pad&&a.y0-pad<=b.y1+pad&&b.y0-pad<=a.y1+pad)par[find(i)]=find(j);});});
 var grp={};keep.forEach(function(c,i){var g=find(i),o=grp[g]||(grp[g]=[c.y0,c.y1]);o[0]=Math.min(o[0],c.y0);o[1]=Math.max(o[1],c.y1);});
 var big=0;keep.forEach(function(c,i){var o=grp[find(i)];c.tall=o[1]-o[0];if(!c.badge)big=Math.max(big,c.tall);});
 var kind=new Uint8Array(comps.length+1),x0=w,y0=h,x1=0,y1=0,area=0;
 // 외따로 떨어진 납작한 티(빛 반사 등)는 버린다
 keep=keep.filter(function(c){return c.badge||c.tall>=big*.22;});
 keep.forEach(function(c){kind[c.id]=c.badge?3:(c.tall>=big*.68?1:2);x0=Math.min(x0,c.x0);y0=Math.min(y0,c.y0);x1=Math.max(x1,c.x1);y1=Math.max(y1,c.y1);area+=c.area;});
 if(!keep.length||area<n*.01||area>n*.6)return null;
 var cw=x1-x0+1,ch=y1-y0+1,s=Math.min((NW-90)/cw,(NH-64)/ch),ow=cw*s,oh=ch*s,ox=(NW-ow)/2,oy=(NH-oh)/2;
 var out=cv(NW,NH),g=out.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,NW,NH);g.imageSmoothingQuality='high';
 var photo=cv(w,h);photo.getContext('2d').putImageData(img,0,0);
 keep.forEach(function(c){if(c.badge)g.drawImage(photo,c.x0,c.y0,c.x1-c.x0+1,c.y1-c.y0+1,ox+(c.x0-x0)*s,oy+(c.y0-y0)*s,(c.x1-c.x0+1)*s,(c.y1-c.y0+1)*s);});
 [[1,[255,212,26]],[2,[244,248,255]]].forEach(function(p){
  var m=new ImageData(w,h),M=m.data;
  // 글씨 가장자리는 바탕과의 차이 정도를 그대로 써서 매끈하게
  for(var i=0;i<n;i++){var near=kind[lab[i]]===p[0]||(!lab[i]&&((i%w>0&&kind[lab[i-1]]===p[0])||(i%w<w-1&&kind[lab[i+1]]===p[0])||(i>=w&&kind[lab[i-w]]===p[0])||(i<n-w&&kind[lab[i+w]]===p[0])));
   if(near){M[i*4]=M[i*4+1]=M[i*4+2]=255;M[i*4+3]=Math.max(0,Math.min(255,(dist[i]-thr*.6)*255/(thr*.8)));}}
  var small=cv(w,h);small.getContext('2d').putImageData(m,0,0);var big=cv(NW,NH),bg2=big.getContext('2d');bg2.imageSmoothingQuality='high';bg2.drawImage(small,x0,y0,cw,ch,ox,oy,ow,oh);
  var im=bg2.getImageData(0,0,NW,NH),B=im.data;for(i=0;i<B.length;i+=4){var a=Math.max(0,Math.min(1,(B[i+3]-70)/115));B[i]=p[1][0];B[i+1]=p[1][1];B[i+2]=p[1][2];B[i+3]=a*255;}
  bg2.putImageData(im,0,0);g.drawImage(big,0,0);});
 return out;}
// 저장 전 미리보기: 나무판 위에 네온 글씨
function board(src){var c=cv(NW,NH),g=c.getContext('2d');g.fillStyle='#2b211c';g.fillRect(0,0,NW,NH);g.fillStyle='#46362c';for(var x=14;x<NW;x+=30)g.fillRect(x,8,15,NH-16);
 var small=cv(NW/12|0,NH/12|0);small.getContext('2d').drawImage(src,0,0,small.width,small.height);g.globalCompositeOperation='lighter';g.drawImage(small,0,0,NW,NH);g.drawImage(src,0,0);return c;}
function edgeColor(img){var D=img.data,w=img.width,h=img.height,r=[],g=[],b=[];function add(x,y){var i=(y*w+x)*4;r.push(D[i]);g.push(D[i+1]);b.push(D[i+2]);}
 for(var x=0;x<w;x+=4){add(x,2);add(x,h-3);}for(var y=0;y<h;y+=4){add(2,y);add(w-3,y);}function med(a){a.sort(function(p,q){return p-q;});return a[a.length>>1];}return 'rgb('+med(r)+','+med(g)+','+med(b)+')';}
// 사진(src 캔버스)의 네 귀퉁이 q 로 간판 한 장을 만든다. 비율이 비슷하면 꽉 채우고, 다르면 글씨가 찌그러지지 않게 남는 곳을 간판 바탕색으로 채운다
function render(src,q,redraw){function len(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
 var ratio=(len(q[0],q[1])+len(q[3],q[2]))/Math.max(1,len(q[0],q[3])+len(q[1],q[2])),w=W,h=H;
 if(Math.abs(ratio/(W/H)-1)>.16){if(ratio>W/H)h=Math.max(40,Math.round(W/ratio));else w=Math.max(40,Math.round(H*ratio));}
 if(redraw){var nw=Math.max(500,Math.min(2000,Math.round(H*ratio)));return neonize(warp(src,q,nw,H));}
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
  var drag=-1,save=null,warn=document.createElement('p');warn.className='info';warn.hidden=true;warn.textContent='이 사진에서는 글씨를 따내지 못했습니다. 네 귀퉁이를 다시 맞추거나 [사진 그대로]를 눌러 주세요.';box.appendChild(warn);
  function at(e){var b=pad.getBoundingClientRect();return[Math.max(0,Math.min(pad.width,(e.clientX-b.left)*pad.width/b.width)),Math.max(0,Math.min(pad.height,(e.clientY-b.top)*pad.height/b.height))];}
  pad.onpointerdown=function(e){var p=at(e),best=0;q.forEach(function(c,i){if(Math.hypot(c[0]-p[0],c[1]-p[1])<Math.hypot(q[best][0]-p[0],q[best][1]-p[1]))best=i;});drag=best;pad.setPointerCapture(e.pointerId);q[drag]=p;draw();};
  pad.onpointermove=function(e){if(drag<0)return;q[drag]=at(e);draw();};
  pad.onpointerup=pad.onpointercancel=function(){if(drag<0)return;drag=-1;make();};
  function button(row,text,cls,fn){var b=document.createElement('button');b.type='button';b.textContent=text;b.className=cls;b.onclick=fn;row.appendChild(b);return b;}
  function row(){var d=document.createElement('div');d.className='acts';d.style.cssText='margin-top:8px;grid-template-columns:1fr 1fr';box.appendChild(d);return d;}
  var m=row(),a=button(m,'네온 간판으로','',function(){mode(true);}),b=button(m,'사진 그대로','sub',function(){mode(false);});
  function mode(v){redraw=v;a.className=v?'':'sub';b.className=v?'sub':'';make();}
  var s=row();save=button(s,'이 간판 저장','',function(){done(out.toDataURL('image/jpeg',.88).split(',')[1]);});button(s,'취소','sub',function(){cancel();});save.disabled=!out;
  draw();make();};
 im.src=url;};
})();
