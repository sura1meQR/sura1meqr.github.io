// 간판 사진 다듬기: 네 귀퉁이를 맞추면 반듯하게 펴고, 색을 정리해 항상 1520x400 간판으로 다시 그린다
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
// 색 정리: 밝기를 펴고, 주된 색 5가지로 모아 그림자·얼룩·잡티를 없앤다
function clean(img){flatten(img);var D=img.data,n=D.length/4,i,k,hist=new Array(256).fill(0);
 for(i=0;i<n;i++)hist[(D[i*4]*3+D[i*4+1]*6+D[i*4+2])/10|0]++;
 var lo=0,hi=255,c=0;while(lo<120&&(c+=hist[lo])<n*.01)lo++;c=0;while(hi>135&&(c+=hist[hi])<n*.01)hi--;
 for(i=0;i<n*4;i+=4)for(k=0;k<3;k++)D[i+k]=Math.max(0,Math.min(255,(D[i+k]-lo)*255/(hi-lo)));
 var P=[],step=Math.max(1,n/6000|0);for(i=0;i<n;i+=step)P.push([D[i*4],D[i*4+1],D[i*4+2]]);
 function d2(a,b){var x=a[0]-b[0],y=a[1]-b[1],z=a[2]-b[2];return x*x+y*y+z*z;}
 var C=[P[0]];while(C.length<5){var far=null,fd=-1;P.forEach(function(p){var m=Math.min.apply(null,C.map(function(q){return d2(p,q);}));if(m>fd){fd=m;far=p;}});C.push(far);}
 for(var it=0;it<12;it++){var sum=C.map(function(){return[0,0,0,0];});P.forEach(function(p){var b=0,bd=1e9;for(var j=0;j<C.length;j++){var d=d2(p,C[j]);if(d<bd){bd=d;b=j;}}var s=sum[b];s[0]+=p[0];s[1]+=p[1];s[2]+=p[2];s[3]++;});
  C=sum.map(function(s,j){return s[3]?[s[0]/s[3],s[1]/s[3],s[2]/s[3]]:C[j];});}
 var w=[0,0,0,0,0];
 for(i=0;i<n*4;i+=4){var p=[D[i],D[i+1],D[i+2]],t=0,j;for(j=0;j<5;j++){var d=d2(p,C[j])+1;w[j]=1/(d*d*d);t+=w[j];}var r=0,g=0,b=0;for(j=0;j<5;j++){var f=w[j]/t;r+=C[j][0]*f;g+=C[j][1]*f;b+=C[j][2]*f;}D[i]=r;D[i+1]=g;D[i+2]=b;}
 return img;}
function edgeColor(img){var D=img.data,w=img.width,h=img.height,r=[],g=[],b=[];function add(x,y){var i=(y*w+x)*4;r.push(D[i]);g.push(D[i+1]);b.push(D[i+2]);}
 for(var x=0;x<w;x+=4){add(x,2);add(x,h-3);}for(var y=0;y<h;y+=4){add(2,y);add(w-3,y);}function med(a){a.sort(function(p,q){return p-q;});return a[a.length>>1];}return 'rgb('+med(r)+','+med(g)+','+med(b)+')';}
// 사진(src 캔버스)의 네 귀퉁이 q 로 간판 한 장을 만든다. 비율이 비슷하면 꽉 채우고, 다르면 글씨가 찌그러지지 않게 남는 곳을 간판 바탕색으로 채운다
function render(src,q,redraw){function len(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
 var ratio=(len(q[0],q[1])+len(q[3],q[2]))/Math.max(1,len(q[0],q[3])+len(q[1],q[2])),w=W,h=H;
 if(Math.abs(ratio/(W/H)-1)>.16){if(ratio>W/H)h=Math.max(40,Math.round(W/ratio));else w=Math.max(40,Math.round(H*ratio));}
 var img=warp(src,q,w,h);if(redraw)clean(img);var part=cv(w,h);part.getContext('2d').putImageData(img,0,0);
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
  function make(){out=render(src,q,redraw);view.getContext('2d').drawImage(out,0,0);}
  var drag=-1;
  function at(e){var b=pad.getBoundingClientRect();return[Math.max(0,Math.min(pad.width,(e.clientX-b.left)*pad.width/b.width)),Math.max(0,Math.min(pad.height,(e.clientY-b.top)*pad.height/b.height))];}
  pad.onpointerdown=function(e){var p=at(e),best=0;q.forEach(function(c,i){if(Math.hypot(c[0]-p[0],c[1]-p[1])<Math.hypot(q[best][0]-p[0],q[best][1]-p[1]))best=i;});drag=best;pad.setPointerCapture(e.pointerId);q[drag]=p;draw();};
  pad.onpointermove=function(e){if(drag<0)return;q[drag]=at(e);draw();};
  pad.onpointerup=pad.onpointercancel=function(){if(drag<0)return;drag=-1;make();};
  function button(row,text,cls,fn){var b=document.createElement('button');b.type='button';b.textContent=text;b.className=cls;b.onclick=fn;row.appendChild(b);return b;}
  function row(){var d=document.createElement('div');d.className='acts';d.style.cssText='margin-top:8px;grid-template-columns:1fr 1fr';box.appendChild(d);return d;}
  var m=row(),a=button(m,'깔끔하게 다시 그리기','',function(){mode(true);}),b=button(m,'사진 색 그대로','sub',function(){mode(false);});
  function mode(v){redraw=v;a.className=v?'':'sub';b.className=v?'sub':'';make();}
  var s=row();button(s,'이 간판 저장','',function(){done(out.toDataURL('image/jpeg',.88).split(',')[1]);});button(s,'취소','sub',function(){cancel();});
  draw();make();};
 im.src=url;};
})();
