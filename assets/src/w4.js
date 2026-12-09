/* 위젯 모음 4: 10~13장 (소볼레프·FEM · 변분 · RKHS·신경 연산자 · 양자) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx;
var f3=window.FA.f3,integ=window.FA.integ;
function curve(s,f,a,b,X,Y,col,w,n,dash){var d='';n=n||400;for(var i=0;i<=n;i++){var x=a+(b-a)*i/n;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1);}var at={d:d,fill:'none',stroke:col,'stroke-width':w||2};if(dash)at['stroke-dasharray']=dash;return E('path',at,s);}
function poly(s,xs,ys,X,Y,col,w){var d='';xs.forEach(function(x,i){d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(ys[i]).toFixed(1);});return E('path',{d:d,fill:'none',stroke:col,'stroke-width':w||2},s);}
function thomas(a,b,c,d){var n=b.length,cp=[],dp=[];cp[0]=c[0]/b[0];dp[0]=d[0]/b[0];for(var i=1;i<n;i++){var m=b[i]-a[i]*cp[i-1];cp[i]=c[i]/m;dp[i]=(d[i]-a[i]*dp[i-1])/m;}var x=[];x[n-1]=dp[n-1];for(var j=n-2;j>=0;j--)x[j]=dp[j]-cp[j]*x[j+1];return x;}
function rng(seed){var s=seed;return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}

/* 10-1 · 부분적분 저울 */
var WD={tent:['지붕 1 − |2x − 1|',function(x){return 1-Math.abs(2*x-1);},function(x){return x<0.5?2:-2;},'v = ±2'],
  step:['계단 (0.5부터 1)',function(x){return x<0.5?0:1;},function(){return 0;},'v = 0 (후보)'],
  bump:['매끄러운 sin²(πx)',function(x){return Math.pow(Math.sin(Math.PI*x),2);},function(x){return Math.PI*Math.sin(2*Math.PI*x);},'v = π·sin(2πx)']};
W.weakderiv=function(el,o){
  var fn=o.fn||'tent',c=0.4;
  var s=svg(el,640,290,'함수와 약미분 후보, 시험 함수');
  var cc=ctrl(el);radio(cc,'함수 u:',Object.keys(WD).map(function(k){return [k,WD[k][0]];}),fn,function(v){fn=v;draw();});
  var c2=ctrl(el);slider(c2,'시험 함수 위치',0.27,0.73,0.01,c,function(v){c=v;draw();return v.toFixed(2);});
  var ou=out(el);
  function phi(x){var r=Math.abs(x-c)/0.25;return r<1?Math.exp(-1/(1-r*r)):0;}
  function dphi(x){var h=1e-5;return (phi(x+h)-phi(x-h))/(2*h);}
  function draw(){s.innerHTML='';var u=WD[fn][1],v=WD[fn][2];function X(x){return 40+x*330;}
    E('line',{x1:40,y1:110,x2:370,y2:110,stroke:C.rule},s);E('line',{x1:40,y1:250,x2:370,y2:250,stroke:C.rule},s);
    curve(s,u,0,1,X,function(y){return 110-y*80;},C.b,2.5,800);curve(s,function(x){return v(x)/2;},0,1,X,function(y){return 110-y*40;},C.r,1.5,800,'5 3');
    tx(s,44,20,'파랑: u   빨강 점선: '+WD[fn][3]+' (세로 ½배)',{'font-size':12,fill:C.mu});
    curve(s,phi,0,1,X,function(y){return 250-y*220;},C.g,2.5,400);tx(s,44,152,'초록: 시험 함수 φ (양 끝 근처 0)',{'font-size':12,fill:C.g});
    var L=integ(function(x){return u(x)*dphi(x);},0,1,8000),R=-integ(function(x){return v(x)*phi(x);},0,1,8000),ok=Math.abs(L-R)<1e-4;
    var x0=400;tx(s,x0,60,'∫ u·φ′ dx = '+L.toFixed(5),{'font-weight':700});tx(s,x0,90,'−∫ v·φ dx = '+R.toFixed(5),{'font-weight':700});
    tx(s,x0,130,ok?'같음 ✓':'다름 ✗',{'font-size':20,'font-weight':700,fill:ok?C.g:C.r});
    if(fn==='step')tx(s,x0,164,'−φ(0.5) = '+(-phi(0.5)).toFixed(5),{fill:C.a});
    ou.innerHTML='<p>'+(ok?'<b class="g">어디로 시험 함수를 옮겨도 같아요. v가 u의 약미분이에요.</b>'+(fn==='tent'?' 꺾인 점 하나는 적분에 아무 영향이 없어요.':''):'<b class="r">다르네요.</b> ∫u·φ′ = −φ(0.5)라서, 약미분은 0.5에 몰린 「충격」이어야 해요. 그건 L² 함수가 아니니 계단 함수는 H¹에 없어요.'+(Math.abs(c-0.5)>0.25?' (시험 함수가 0.5를 덮지 않으면 우연히 같아 보여요. 위치를 0.5 근처로 옮겨 보세요.)':''))+'</p>';}
  draw();
};

/* 10-2 · 줄 처짐 (약해) */
W.weakform=function(el,o){
  var load=o.load||'unif';
  var s=svg(el,640,280,'하중과 약형식으로 구한 처짐');
  var c=ctrl(el);radio(c,'하중:',[['unif','균일 f = 1'],['half','구간 (왼쪽 절반)'],['point','점 하중 (가운데)']],load,function(v){load=v;draw();});
  var ou=out(el);
  function solve(){var N=400,h=1/N,n=N-1,a=[],b=[],cc=[],d=[];for(var i=0;i<n;i++){var x=(i+1)*h;a.push(-1/h);b.push(2/h);cc.push(-1/h);
      var f=load==='unif'?1:load==='half'?(x<0.5?1:(x===0.5?0.5:0)):0;d.push(f*h);}
    if(load==='point')d[N/2-1]=1;var u=thomas(a,b,cc,d);return [0].concat(u).concat([0]);}
  function draw(){s.innerHTML='';var u=solve(),N=400;function X(x){return 40+x*560;}
    E('line',{x1:40,y1:90,x2:600,y2:90,stroke:C.rule},s);
    if(load==='point'){E('line',{x1:X(0.5),y1:90,x2:X(0.5),y2:30,stroke:C.a,'stroke-width':4},s);E('path',{d:'M'+X(0.5)+' 90 l-7 -12 l14 0Z',fill:C.a},s);}
    else curve(s,function(x){return load==='unif'?1:(x<0.5?1:0);},0,1,X,function(y){return 90-y*50;},C.a,2.5,400);
    tx(s,44,24,'하중 f',{fill:C.a,'font-size':12});
    var mx=0;u.forEach(function(v){mx=Math.max(mx,v);});var sc=150/Math.max(mx,0.13);
    E('line',{x1:40,y1:260,x2:600,y2:260,stroke:C.rule},s);var xs=u.map(function(_,i){return i/N;});poly(s,xs,u,X,function(v){return 260-v*sc;},C.b,2.5);
    tx(s,44,112,'처짐 u (약해, 위쪽이 아래로 처짐)',{fill:C.b,'font-size':12});
    var mid=u[N/2];ou.innerHTML='<p>'+(load==='unif'?'균일 하중: u = x(1 − x)/2, 가운데 처짐 '+mid.toFixed(4)+' (정확한 값 0.125). 매끄러운 포물선이에요.':load==='half'?'구간 하중: 하중이 0.5에서 끊겨도 처짐은 이어지고 기울기도 이어져요. 가운데 처짐 '+mid.toFixed(4)+'.':'점 하중: 처짐이 V자로 꺾였어요. 꼭대기 '+mid.toFixed(4)+' (정확한 값 0.25). 고전적 해는 아니지만 약해예요.')+' 어느 하중이든 해가 하나씩 있어요(락스-밀그램).</p>';}
  draw();
};

/* 10-3 · FEM */
W.fem=function(el,o){
  var N=o.N||4;
  var s=svg(el,640,300,'정확한 해와 FEM 해, 강성 행렬');
  var c=ctrl(el);slider(c,'조각 수 N',2,32,1,N,function(v){N=v;draw();return String(v);});
  var ou=out(el);
  function fem(n){var h=1/n,m=n-1,a=[],b=[],cc=[],d=[];for(var i=0;i<m;i++){a.push(-1/h);b.push(2/h);cc.push(-1/h);d.push(h);}var u=m>0?thomas(a,b,cc,d):[];return [0].concat(u).concat([0]);}
  function err(n){var d=fem(n),h=1/n,e=0;for(var k=0;k<n;k++){var sl=(d[k+1]-d[k])/h;e+=integ(function(x){var r=(0.5-x)-sl;return r*r;},k*h,(k+1)*h,200);}return Math.sqrt(e);}
  function draw(){s.innerHTML='';var d=fem(N),h=1/N;function X(x){return 40+x*330;}function Y(v){return 260-v*1600;}
    E('line',{x1:40,y1:260,x2:370,y2:260,stroke:C.rule},s);curve(s,function(x){return x*(1-x)/2;},0,1,X,Y,C.mu,4,200);
    var xs=d.map(function(_,i){return i*h;});poly(s,xs,d,X,Y,C.b,2.5);xs.forEach(function(x,i){E('circle',{cx:X(x),cy:Y(d[i]),r:4,fill:C.b},s);});
    tx(s,44,30,'회색: 정확한 해 x(1 − x)/2   파랑: FEM (N = '+N+')',{'font-size':12,fill:C.mu});
    var x0=390;if(N<=6){tx(s,x0,40,'강성 행렬 K = (1/h)·',{'font-size':12,'font-weight':700});var m=N-1;for(var i=0;i<m;i++){var row=[];for(var j=0;j<m;j++)row.push(i===j?' 2':Math.abs(i-j)===1?'−1':' 0');tx(s,x0+10,62+i*18,'[ '+row.join('  ')+' ]',{'font-size':12,'font-family':'monospace'});}}
    else tx(s,x0,40,'강성 행렬: '+(N-1)+' × '+(N-1)+' 띠 행렬',{'font-size':12,'font-weight':700});
    var e=err(N),eh=err(Math.max(2,Math.floor(N/2)));
    tx(s,x0,190,'에너지 오차 ‖u′ − u_h′‖ = '+e.toFixed(4),{'font-weight':700,fill:C.r});tx(s,x0,214,'공식 h/√12 = '+(h/Math.sqrt(12)).toFixed(4),{fill:C.mu});
    if(N>=4)tx(s,x0,238,'N/2 = '+Math.floor(N/2)+'일 때 '+eh.toFixed(4)+' → 비율 '+(e/eh).toFixed(3),{fill:C.mu});
    var nodal=0;d.forEach(function(v,i){nodal=Math.max(nodal,Math.abs(v-(i*h)*(1-i*h)/2));});
    ou.innerHTML='<p>N = '+N+': 꼭짓점 값의 최대 오차 '+nodal.toExponential(1)+'(이 문제에서는 꼭짓점이 정확해요). 에너지 오차 '+e.toFixed(4)+' = h/√12 — 조각을 2배로 하면 절반이 돼요.</p>';}
  draw();
};
DUELS.femrate=function(){function e(n){return (1/n)/Math.sqrt(12);}var r=e(8)/e(4);return {fly:Math.abs(r-0.5)<0.01,robo:Math.abs(r-0.25)<0.01,report:'N = 4의 에너지 오차 '+e(4).toFixed(4)+', N = 8은 '+e(8).toFixed(4)+' → 비율 <b>'+r.toFixed(3)+'</b>. 절반이에요(4분의 1은 함숫값의 L² 오차에서 나오는 비율).'};};

/* 11-1 · 산책로 */
W.pathlen=function(el,o){
  var t=o.t!=null?o.t:0.3,k=1,fun='len';
  var s=svg(el,640,280,'휜 길과 길이 그래프');
  var c=ctrl(el);slider(c,'휨 정도 t',-0.8,0.8,0.01,t,function(v){t=v;draw();return v.toFixed(2);});radio(c,'휨 모양 k:',[[1,'1'],[2,'2'],[3,'3']],1,function(v){k=v;draw();});
  var c2=ctrl(el);radio(c2,'비용:',[['len','길이 ∫√(1 + u′²)'],['en','에너지 ∫(½u′² − u)']],fun,function(v){fun=v;draw();});
  var ou=out(el);
  function cost(tt){return integ(function(x){var du=1+tt*k*Math.PI*Math.cos(k*Math.PI*x),u=x+tt*Math.sin(k*Math.PI*x);return fun==='len'?Math.sqrt(1+du*du):0.5*du*du-u;},0,1,800);}
  function draw(){s.innerHTML='';function X(x){return 40+x*230;}function Y(y){return 250-y*200;}
    E('rect',{x:30,y:20,width:260,height:250,fill:'#f6f8fa',stroke:C.rule,rx:6},s);E('line',{x1:X(0),y1:Y(0),x2:X(1),y2:Y(1),stroke:C.mu,'stroke-dasharray':'5 4'},s);
    curve(s,function(x){return x+t*Math.sin(k*Math.PI*x);},0,1,X,Y,C.b,3,200);E('circle',{cx:X(0),cy:Y(0),r:5,fill:C.k},s);E('circle',{cx:X(1),cy:Y(1),r:5,fill:C.k},s);
    var gx=320,gy=30,gw=290,gh=200,vals=[],mn=1e9,mx=-1e9,best=0,bv=1e9;for(var i=0;i<=80;i++){var tt=-0.8+1.6*i/80,v=cost(tt);vals.push([tt,v]);mn=Math.min(mn,v);mx=Math.max(mx,v);if(v<bv){bv=v;best=tt;}}
    E('rect',{x:gx,y:gy,width:gw,height:gh,fill:'#f6f8fa',stroke:C.rule,rx:6},s);function GX(tt){return gx+10+(tt+0.8)/1.6*(gw-20);}function GY(v){return gy+gh-10-(v-mn)/(mx-mn||1)*(gh-30);}
    poly(s,vals.map(function(p){return p[0];}),vals.map(function(p){return p[1];}),GX,GY,C.a,2);var cv=cost(t);E('circle',{cx:GX(t),cy:GY(cv),r:6,fill:C.b},s);E('circle',{cx:GX(best),cy:GY(bv),r:5,fill:C.g},s);
    tx(s,gx+8,gy+16,(fun==='len'?'길이':'에너지')+' (가로: t)',{fill:C.mu,'font-size':12});
    ou.innerHTML='<p>t = '+t.toFixed(2)+': '+(fun==='len'?'길이':'에너지')+' '+cv.toFixed(4)+'. 이 모양에서 가장 작은 곳은 t ≈ <b>'+best.toFixed(2)+'</b> (값 '+bv.toFixed(4)+')'+(fun==='len'?' — 직선, √2 ≈ 1.4142.':' — 에너지에서는 바닥이 t = 0이 아닌 곳으로 옮겨 가요(처짐 문제의 해 쪽).')+'</p>';}
  draw();
};

/* 11-2 · 도망가는 최소화 수열 */
W.minseq=function(el,o){
  var n=o.n||4,showOpt=false;
  var s=svg(el,640,270,'최소화 수열과 두 비용');
  var c=ctrl(el);slider(c,'n',1,60,1,n,function(v){n=v;draw();return String(v);});
  var c2=ctrl(el);btn(c2,'최소점 보기 (비용 B)',function(b){showOpt=!showOpt;b.setAttribute('aria-pressed',showOpt?'true':'false');draw();},false);
  var ou=out(el);
  function draw(){s.innerHTML='';function X(x){return 40+x*300;}function Y(y){return 240-y*190;}
    E('line',{x1:40,y1:240,x2:340,y2:240,stroke:C.mu},s);E('line',{x1:40,y1:245,x2:40,y2:40,stroke:C.mu},s);
    curve(s,function(x){return Math.max(0,1-n*x);},0,1,X,Y,C.b,2.5,600);
    if(showOpt)curve(s,function(x){return Math.cosh(1-x)/Math.cosh(1);},0,1,X,Y,C.g,2.5,200);
    tx(s,44,30,'u(0) = 1 조건',{fill:C.mu,'font-size':12});
    var A=1/(3*n),B=n+1/(3*n),x0=370;tx(s,x0,60,'비용 A = ∫u² = 1/(3n) = '+A.toFixed(4),{fill:C.b,'font-weight':700});tx(s,x0,90,'비용 B = ∫(u′² + u²) = n + 1/(3n)',{fill:C.r,'font-weight':700});tx(s,x0+60,112,'= '+B.toFixed(3),{fill:C.r});
    if(showOpt)tx(s,x0,150,'비용 B의 최소점: cosh(1 − x)/cosh 1, 값 tanh 1 ≈ 0.7616',{fill:C.g,'font-size':12});
    ou.innerHTML='<p>n을 키우면 비용 A는 0으로 줄어요. 하지만 비용 0인 함수는 u(0) = 1을 지킬 수 없어요 — <b class="r">최솟값이 없어요.</b> 같은 수열에서 비용 B는 '+B.toFixed(2)+'로 커져요(절벽이 비쌈). 비용 B에는 진짜 최소점이 있어요(0.762).</p>';}
  draw();
};

/* 11-3 · 꺾인 바닥과 쌍대 */
W.subgrad=function(el,o){
  var a=o.a!=null?o.a:0.3,lam=o.lam!=null?o.lam:0.5,dual=!!o.dual;
  var s=svg(el,640,290,'라쏘 한 변수의 비용과 하방미분, 쌍대 함수');
  var c=ctrl(el);slider(c,'데이터 a',-2,2,0.05,a,function(v){a=v;draw();return v.toFixed(2);});slider(c,'벌금 λ',0,1.2,0.05,lam,function(v){lam=v;draw();return v.toFixed(2);});
  var c2=ctrl(el);btn(c2,'쌍대 보기: min x² (x ≥ 1)',function(b){dual=!dual;b.setAttribute('aria-pressed',dual?'true':'false');draw();},dual);
  var ou=out(el);
  function draw(){s.innerHTML='';var xs=Math.sign(a)*Math.max(Math.abs(a)-lam,0);function f(x){return 0.5*(x-a)*(x-a)+lam*Math.abs(x);}
    function X(x){return 40+(x+2.5)/5*280;}var top=f(-2.5)>f(2.5)?f(-2.5):f(2.5);function Y(y){return 250-y/Math.max(top,1)*200;}
    E('line',{x1:40,y1:250,x2:320,y2:250,stroke:C.rule},s);E('line',{x1:X(0),y1:40,x2:X(0),y2:255,stroke:C.rule},s);
    curve(s,f,-2.5,2.5,X,Y,C.b,2.5,500);E('circle',{cx:X(xs),cy:Y(f(xs)),r:6,fill:C.r},s);
    var lo=-a-lam,hi=-a+lam;tx(s,44,30,'비용 ½(x − a)² + λ|x|',{fill:C.b,'font-size':12});
    var x0=340;tx(s,x0,40,'최소점 x* = '+xs.toFixed(3),{fill:C.r,'font-weight':700});
    tx(s,x0,66,'x = 0의 하방미분: [ '+lo.toFixed(2)+', '+hi.toFixed(2)+' ]',{fill:C.g});
    var gx=x0,gw=260;function S(v){return gx+(v+3)/6*gw;}E('line',{x1:S(-3),y1:90,x2:S(3),y2:90,stroke:C.rule,'stroke-width':2},s);E('line',{x1:S(lo),y1:90,x2:S(hi),y2:90,stroke:C.g,'stroke-width':8},s);E('line',{x1:S(0),y1:80,x2:S(0),y2:100,stroke:C.k,'stroke-width':2},s);tx(s,S(0)-4,116,'0',{'font-size':11});
    if(dual){function g(m){return m-m*m/4;}var dx=function(m){return x0+10+m/4*240;},dy=function(v){return 270-v*90;};E('line',{x1:x0,y1:270,x2:x0+260,y2:270,stroke:C.rule},s);curve(s,g,0,4,dx,dy,C.m,2.5,200);E('circle',{cx:dx(2),cy:dy(1),r:5,fill:C.m},s);E('line',{x1:x0,y1:dy(1),x2:x0+260,y2:dy(1),stroke:C.a,'stroke-dasharray':'4 3'},s);
      tx(s,x0,150,'쌍대 g(μ) = μ − μ²/4, 꼭대기 1 (μ = 2)',{fill:C.m,'font-size':12});tx(s,x0,168,'원래 최솟값 1 (x = 1) → 같음 ✓',{fill:C.a,'font-size':12});}
    ou.innerHTML='<p>'+(Math.abs(a)<=lam?'|a| ≤ λ: x = 0의 하방미분 구간에 0이 들어 있어요 → <b class="g">최소점이 정확히 0</b>. 꺾인 바닥에서 멈췄어요.':'|a| > λ: 최소점은 a에서 λ만큼 0 쪽으로 당겨진 '+xs.toFixed(3)+'. 매끄러운 곳이라 미분이 0이에요.')+(dual?' 쌍대 문제의 최댓값 1 = 원래 문제의 최솟값 1.':'')+'</p>';}
  draw();
};
DUELS.duality=function(){var best=-1e9,bm=0;for(var i=0;i<=4000;i++){var m=i/1000,g=m-m*m/4;if(g>best){best=g;bm=m;}}var primal=1;return {fly:Math.abs(best-primal)<1e-6,robo:Math.abs(best-primal)>1e-3,report:'원래 문제: x ≥ 1에서 x²의 최솟값 = <b>'+primal+'</b> (x = 1). 쌍대 문제: g(μ) = μ − μ²/4의 최댓값 = <b>'+best.toFixed(3)+'</b> (μ = '+bm.toFixed(2)+'). 같아요. x = 2처럼 조건을 여유 있게 만족하는 점이 있어(슬레이터 조건) 강쌍대가 성립해요.'};};

/* 12-1 · 점 하나 읽기 */
W.evalspike=function(el,o){
  var w=o.w||0.04;
  var s=svg(el,640,280,'L² 길이 1인 봉우리와 RKHS 함수의 가운데 값');
  var c=ctrl(el);slider(c,'봉우리 폭 w (로그)',-4,-0.5,0.05,Math.log10(w),function(v){w=Math.pow(10,v);draw();return w.toPrecision(2);});
  var ou=out(el);
  function draw(){s.innerHTML='';var h=1/Math.sqrt(w),sig=0.1;function X(x){return 40+x*330;}var top=Math.max(h,1)*1.1;function Y(y){return 250-y/top*210;}
    E('line',{x1:40,y1:250,x2:370,y2:250,stroke:C.mu},s);E('rect',{x:X(0.5-w/2),y:Y(h),width:Math.max(1.5,w*330),height:250-Y(h),fill:'rgba(30,85,200,.2)',stroke:C.b,'stroke-width':2},s);
    curve(s,function(x){return Math.exp(-Math.pow(x-0.5,2)/(2*sig*sig));},0,1,X,Y,C.g,2.5,300);
    var x0=400;tx(s,x0,50,'L²: 높이 1/√w = '+h.toFixed(2),{fill:C.b,'font-weight':700});tx(s,x0,74,'L² 길이 = 1, 가운데 값 = '+h.toFixed(2),{fill:C.b});
    tx(s,x0,114,'RKHS (가우스, σ = 0.1): K_x',{fill:C.g,'font-weight':700});tx(s,x0,138,'RKHS 길이 = 1, 가운데 값 = 1',{fill:C.g});tx(s,x0,162,'|f(x)| ≤ ‖f‖·√K(x, x) = ‖f‖',{fill:C.mu,'font-size':12});
    ou.innerHTML='<p>폭 '+w.toPrecision(2)+': L²에서는 길이 1인데 가운데 값 <b class="r">'+h.toFixed(1)+'</b> — 폭을 줄이면 끝없이 커져요(점 평가가 비유계). RKHS에서는 길이 1이면 어느 점의 값도 1을 넘지 못해요.</p>';}
  draw();
};

/* 12-2 · 들어 올리기 */
W.kernel=function(el,o){
  var lift=false,r=rng(7),pts=[];for(var i=0;i<60;i++){var inner=i<30,ang=r()*2*Math.PI,rad=inner?r()*0.45:0.75+r()*0.25;pts.push([rad*Math.cos(ang),rad*Math.sin(ang),inner]);}
  var s=svg(el,640,290,'동심원 데이터와 높이 x₁² + x₂²로 들어 올린 옆모습');
  var c=ctrl(el);btn(c,'들어 올리기 (켜기/끄기)',function(b){lift=!lift;b.setAttribute('aria-pressed',lift?'true':'false');draw();},false);
  var c2=ctrl(el);var ins=[1,2,3,1].map(function(v,i){H('span','glabel',['x₁','x₂','y₁','y₂'][i],c2);var t=H('input',null,null,c2);t.type='number';t.step='0.5';t.value=v;t.style.width='54px';t.setAttribute('aria-label','좌표');t.oninput=draw;return t;});
  var ou=out(el);
  function draw(){s.innerHTML='';var cx=150,cy=145,S=110;E('line',{x1:cx-130,y1:cy,x2:cx+130,y2:cy,stroke:C.rule},s);E('line',{x1:cx,y1:cy-130,x2:cx,y2:cy+130,stroke:C.rule},s);
    pts.forEach(function(p){E('circle',{cx:cx+p[0]*S,cy:cy-p[1]*S,r:5,fill:p[2]?C.b:C.r},s);});tx(s,20,20,'평면 (직선으로 못 가름)',{fill:C.mu,'font-size':12});
    if(lift){var gx=330,gy=30,gw=280,gh=230;E('rect',{x:gx,y:gy,width:gw,height:gh,fill:'#f6f8fa',stroke:C.rule,rx:6},s);
      pts.forEach(function(p){var z=p[0]*p[0]+p[1]*p[1];E('circle',{cx:gx+gw/2+p[0]*110,cy:gy+gh-10-z*190,r:5,fill:p[2]?C.b:C.r},s);});
      var th=0.4;E('line',{x1:gx,y1:gy+gh-10-th*190,x2:gx+gw,y2:gy+gh-10-th*190,stroke:C.g,'stroke-width':2.5},s);tx(s,gx+6,gy+16,'옆모습: 가로 x₁, 세로 x₁² + x₂²',{fill:C.mu,'font-size':12});tx(s,gx+gw-90,gy+gh-10-th*190-6,'수평선 하나',{fill:C.g,'font-size':12});}
    var v=ins.map(function(t){return +t.value;}),xy=v[0]*v[2]+v[1]*v[3],K=xy*xy,px=[v[0]*v[0],Math.SQRT2*v[0]*v[1],v[1]*v[1]],py=[v[2]*v[2],Math.SQRT2*v[2]*v[3],v[3]*v[3]],ip=px[0]*py[0]+px[1]*py[1]+px[2]*py[2];
    ou.innerHTML='<p>'+(lift?'들어 올리니 파랑은 아래, 빨강은 위 — 수평선 하나로 갈라져요. ':'')+'계산기: x = ('+v[0]+', '+v[1]+'), y = ('+v[2]+', '+v[3]+') → K(x, y) = (x·y)² = <b>'+K.toFixed(2)+'</b>, 3차원 특징의 내적 ⟨Φ(x), Φ(y)⟩ = <b>'+ip.toFixed(2)+'</b>. 들어 올리지 않고 같은 값!</p>';}
  draw();
};

/* 12-3 · 격자 바꾸기 (주파수 기계) */
W.fno=function(el,o){
  var N=o.N||16,rough=false,KM=6;
  var s=svg(el,640,300,'같은 주파수 기계를 다른 격자에서 쓴 결과');
  var c=ctrl(el);radio(c,'격자 N:',[[16,'16'],[32,'32'],[64,'64'],[128,'128']],N,function(v){N=v;draw();});
  var c2=ctrl(el);radio(c2,'입력:',[[false,'매끄러운 입력'],[true,'거친 입력 (고주파 섞임)']],false,function(v){rough=v;draw();});
  var ou=out(el);
  function f(x){return Math.exp(Math.sin(2*Math.PI*x))+0.5*Math.cos(6*Math.PI*x)+(rough?0.5*Math.sin(2*Math.PI*13*x):0);}
  function op(n){var fx=[],re=[],im=[],out=[];for(var j=0;j<n;j++)fx.push(f(j/n));
    for(var k=-KM;k<=KM;k++){var a=0,b=0;for(var j2=0;j2<n;j2++){var th=-2*Math.PI*k*j2/n;a+=fx[j2]*Math.cos(th);b+=fx[j2]*Math.sin(th);}re.push(a/n);im.push(b/n);}
    for(var j3=0;j3<n;j3++){var v=0;for(var k2=-KM;k2<=KM;k2++){var w=1/(1+Math.pow(2*Math.PI*k2,2)),th2=2*Math.PI*k2*j3/n,ii=k2+KM;v+=w*(re[ii]*Math.cos(th2)-im[ii]*Math.sin(th2));}out.push(v);}return out;}
  function draw(){s.innerHTML='';function X(x){return 40+x*560;}
    E('line',{x1:40,y1:120,x2:600,y2:120,stroke:C.rule},s);curve(s,f,0,1,X,function(y){return 120-(y-1)*35;},C.mu,1.5,800);tx(s,44,20,'입력 f (회색)',{fill:C.mu,'font-size':12});
    var u16=op(16),uN=op(N),mn=1e9,mx=-1e9;uN.concat(u16).forEach(function(v){mn=Math.min(mn,v);mx=Math.max(mx,v);});function Y(v){return 280-(v-mn)/(mx-mn||1)*110;}
    var xsN=uN.map(function(_,j){return j/N;});poly(s,xsN,uN,X,Y,C.b,2);uN.forEach(function(v,j){if(N<=64)E('circle',{cx:X(j/N),cy:Y(v),r:2.5,fill:C.b},s);});
    u16.forEach(function(v,j){E('circle',{cx:X(j/16),cy:Y(v),r:5,fill:'none',stroke:C.r,'stroke-width':2},s);});
    tx(s,44,160,'출력 u — 파랑: 격자 '+N+'점, 빨간 동그라미: 격자 16점 (같은 가중치 '+(2*KM+1)+'개)',{fill:C.b,'font-size':12});
    var d=0;for(var j=0;j<16;j++){d=Math.max(d,Math.abs(u16[j]-uN[j*N/16]));}
    ou.innerHTML='<p>공유하는 16개 점에서 16점 결과와 '+N+'점 결과의 최대 차이 <b>'+d.toExponential(2)+'</b>. '+(rough?'<b class="r">거친 입력의 주파수 13 성분이 16점 격자에서는 주파수 3으로 둔갑(에일리어싱)해서 차이가 커졌어요.</b>':'같은 기계를 다시 학습 없이 다른 격자에 썼는데 거의 같아요(이산화 불변성).')+'</p>';}
  draw();window.FA.fnoop=function(n,r){rough=r;var a=op(n);rough=false;return a;};
};
DUELS.fnogrid=function(){var tmp=document.createElement('div');W.fno(tmp,{N:16});var a=window.FA.fnoop(16,false),b=window.FA.fnoop(128,false),d=0;for(var j=0;j<16;j++)d=Math.max(d,Math.abs(a[j]-b[j*8]));return {fly:d<1e-3,robo:d>0.05,report:'매끄러운 입력에서 16점 격자와 128점 격자의 결과를 공유하는 16개 점에서 비교하니 최대 차이 <b>'+d.toExponential(2)+'</b>. 다시 학습하지 않아도 거의 같아요.'};};

/* 13-1 · 큐비트 측정 */
W.qubit=function(el,o){
  var deg=o.deg!=null?o.deg:53.13,cnt=[0,0];
  var s=svg(el,640,270,'큐비트 상태 화살표와 측정 결과 막대');
  var c=ctrl(el);slider(c,'상태 각도 θ',0,90,0.01,deg,function(v){deg=v;cnt=[0,0];draw();return v.toFixed(2)+'°';});
  var c2=ctrl(el);[100,1000].forEach(function(m){btn(c2,m+'번 측정',function(){var p0=Math.pow(Math.cos(deg*Math.PI/180),2);for(var i=0;i<m;i++){if(Math.random()<p0)cnt[0]++;else cnt[1]++;}draw();});});btn(c2,'지우기',function(){cnt=[0,0];draw();});
  var ou=out(el);
  function draw(){s.innerHTML='';var th=deg*Math.PI/180,a=Math.cos(th),b=Math.sin(th),cx=50,cy=230,S=170;
    E('line',{x1:cx,y1:cy,x2:cx+190,y2:cy,stroke:C.rule},s);E('line',{x1:cx,y1:cy,x2:cx,y2:cy-190,stroke:C.rule},s);
    E('path',{d:'M'+(cx+S)+' '+cy+'A'+S+' '+S+' 0 0 0 '+cx+' '+(cy-S),fill:'none',stroke:C.rule,'stroke-dasharray':'4 4'},s);
    E('line',{x1:cx,y1:cy,x2:cx+a*S,y2:cy-b*S,stroke:C.b,'stroke-width':3},s);E('line',{x1:cx,y1:cy+4,x2:cx+a*S,y2:cy+4,stroke:C.g,'stroke-width':6},s);E('line',{x1:cx-4,y1:cy,x2:cx-4,y2:cy-b*S,stroke:C.m,'stroke-width':6},s);
    tx(s,cx+a*S+6,cy-b*S,'ψ = ('+a.toFixed(2)+', '+b.toFixed(2)+')',{fill:C.b,'font-weight':700});tx(s,cx+4,cy+24,'그림자 0: '+a.toFixed(2),{fill:C.g,'font-size':12});tx(s,cx+10,cy-b*S-8,'그림자 1: '+b.toFixed(2),{fill:C.m,'font-size':12});
    var p0=a*a,p1=b*b,x0=320,tot=cnt[0]+cnt[1];
    [[0,p0,cnt[0],C.g],[1,p1,cnt[1],C.m]].forEach(function(r,i){var y=60+i*70;tx(s,x0,y-8,'결과 '+r[0]+': 확률 '+r[1].toFixed(3),{fill:r[3],'font-weight':700});E('rect',{x:x0,y:y,width:r[1]*260,height:14,fill:r[3],opacity:.35,rx:3},s);
      if(tot)E('rect',{x:x0,y:y+18,width:r[2]/tot*260,height:14,fill:r[3],rx:3},s);if(tot)tx(s,x0+r[2]/tot*260+6,y+30,r[2]+'번 ('+(r[2]/tot).toFixed(3)+')',{'font-size':12});});
    tx(s,x0,220,'기댓값 ⟨σ_z⟩ = '+(p0-p1).toFixed(3),{'font-weight':700});
    ou.innerHTML='<p>확률은 그림자 길이의 제곱: '+p0.toFixed(3)+' + '+p1.toFixed(3)+' = 1. '+(tot?'지금까지 '+tot+'번 측정: 0이 '+cnt[0]+'번. 비율 '+(cnt[0]/tot).toFixed(3)+'은 확률 '+p0.toFixed(3)+' 근처에서 매번 조금씩 달라요.':'측정 버튼을 눌러 보세요.')+'</p>';}
  draw();
};

/* 13-2 · 상자 속 입자 */
W.box=function(el,o){
  var mix=o.mix!=null?o.mix:0.5,t=0;
  var s=svg(el,640,280,'두 에너지 준위를 섞은 위치 확률');
  var c=ctrl(el);slider(c,'둘째 준위 비율',0,1,0.01,mix,function(v){mix=v;draw();return v.toFixed(2);});slider(c,'시간 t',0,0.42,0.002,t,function(v){t=v;draw();return v.toFixed(3);});
  var ou=out(el);
  function draw(){s.innerHTML='';var P2=Math.PI*Math.PI,ca=Math.sqrt(1-mix),sa=Math.sqrt(mix),ph=3*P2*t;
    function p1(x){return Math.SQRT2*Math.sin(Math.PI*x);}function p2(x){return Math.SQRT2*Math.sin(2*Math.PI*x);}
    function rho(x){return ca*ca*p1(x)*p1(x)+sa*sa*p2(x)*p2(x)+2*ca*sa*p1(x)*p2(x)*Math.cos(ph);}
    function X(x){return 40+x*400;}E('line',{x1:40,y1:250,x2:440,y2:250,stroke:C.mu},s);E('line',{x1:40,y1:250,x2:40,y2:30,stroke:C.k,'stroke-width':3},s);E('line',{x1:440,y1:250,x2:440,y2:30,stroke:C.k,'stroke-width':3},s);
    curve(s,function(x){return p1(x)*p1(x);},0,1,X,function(y){return 250-y*55;},C.rule,1.5,200,'4 3');curve(s,function(x){return p2(x)*p2(x);},0,1,X,function(y){return 250-y*55;},C.rule,1.5,200,'4 3');
    curve(s,rho,0,1,X,function(y){return 250-y*55;},C.b,3,300);
    var left=integ(rho,0,0.5,800),EH=(1-mix)*P2+mix*4*P2;
    var x0=460;tx(s,x0,50,'E₁ = π² ≈ 9.87',{fill:C.mu,'font-size':12});tx(s,x0,70,'E₂ = 4π² ≈ 39.48',{fill:C.mu,'font-size':12});
    tx(s,x0,106,'⟨H⟩ = '+EH.toFixed(2),{'font-weight':700});tx(s,x0,130,'(시간과 무관)',{fill:C.mu,'font-size':12});tx(s,x0,166,'왼쪽 절반 확률',{fill:C.b,'font-size':12});tx(s,x0,186,left.toFixed(3),{fill:C.b,'font-weight':700,'font-size':18});
    ou.innerHTML='<p>'+(mix<0.01||mix>0.99?'고유상태 하나뿐이라 |ψ|²가 시간에 따라 변하지 않아요(정상 상태).':'두 준위의 위상이 다른 속도로 돌아 |ψ|²가 왼쪽·오른쪽을 오가요. 주기 2/(3π) ≈ 0.212.')+' 평균 에너지 '+EH.toFixed(2)+(Math.abs(mix-0.5)<0.01?' = 2.5π²':'')+'.</p>';}
  draw();
};

/* 13-3 · 두 입자 지도 */
W.twoparticle=function(el,o){
  var kind=o.kind||'f',a=1,b=o.same?1:2;
  var s=svg(el,640,300,'두 입자 위치의 확률 지도');
  var c=ctrl(el);radio(c,'입자:',[['f','페르미온 (−)'],['b','보손 (+)']],kind,function(v){kind=v;draw();});
  var c2=ctrl(el);radio(c2,'준위 a:',[[1,'1'],[2,'2'],[3,'3']],a,function(v){a=v;draw();});radio(c2,'준위 b:',[[1,'1'],[2,'2'],[3,'3']],b,function(v){b=v;draw();});
  var ou=out(el);
  function phi(n,x){return Math.SQRT2*Math.sin(n*Math.PI*x);}
  function psi(x1,x2){var sg=kind==='f'?-1:1,v=phi(a,x1)*phi(b,x2)+sg*phi(a,x2)*phi(b,x1);return a===b&&kind==='b'?v/2:v/Math.SQRT2;}
  function draw(){s.innerHTML='';var n=48,gx=40,gy=20,G=260,mx=0,vals=[];for(var i=0;i<n;i++){vals.push([]);for(var j=0;j<n;j++){var v=Math.pow(psi((i+0.5)/n,(j+0.5)/n),2);vals[i].push(v);mx=Math.max(mx,v);}}
    for(var i2=0;i2<n;i2++)for(var j2=0;j2<n;j2++){var q=mx>1e-12?vals[i2][j2]/mx:0;E('rect',{x:gx+i2*G/n,y:gy+G-(j2+1)*G/n,width:G/n+0.5,height:G/n+0.5,fill:'rgb('+Math.round(255-q*200)+','+Math.round(255-q*150)+','+Math.round(255-q*60)+')'},s);}
    E('rect',{x:gx,y:gy,width:G,height:G,fill:'none',stroke:C.mu},s);E('line',{x1:gx,y1:gy+G,x2:gx+G,y2:gy,stroke:C.r,'stroke-dasharray':'4 3'},s);
    tx(s,gx+G-20,gy+G+16,'x₁',{fill:C.mu});tx(s,gx-22,gy+12,'x₂',{fill:C.mu});tx(s,gx+G+10,gy+20,'빨간 점선: x₁ = x₂',{fill:C.r,'font-size':12});
    var diag=0;for(var k=0;k<n;k++)diag+=vals[k][k];
    var x0=330;tx(s,x0,70,(kind==='f'?'페르미온: 자리 바꾸면 부호 반대':'보손: 자리 바꿔도 그대로'),{'font-weight':700});tx(s,x0,96,'준위 a = '+a+', b = '+b,{});
    tx(s,x0,130,'최대 |ψ|² = '+mx.toFixed(3),{fill:C.mu});tx(s,x0,154,'대각선 합 = '+diag.toFixed(3),{fill:C.r});
    ou.innerHTML='<p>'+(kind==='f'&&a===b?'<b class="r">같은 준위에 페르미온 둘: 파동함수가 모든 곳에서 0이에요(파울리 배타 원리).</b>':kind==='f'?'대각선 x₁ = x₂가 하얗게 비었어요. 두 페르미온은 같은 자리에 있을 수 없어요.':'보손은 대각선 근처가 진해요. 같은 자리에 모이기를 좋아해요.')+'</p>';}
  draw();
};
DUELS.pauli=function(){var mx=0;for(var i=0;i<=50;i++)for(var j=0;j<=50;j++){var x1=i/50,x2=j/50,p=function(x){return Math.SQRT2*Math.sin(Math.PI*x);},v=p(x1)*p(x2)-p(x2)*p(x1);mx=Math.max(mx,Math.abs(v));}return {fly:mx===0,robo:mx>0,report:'같은 준위 φ₁에 두 페르미온: ψ(x₁, x₂) = φ₁(x₁)φ₁(x₂) − φ₁(x₂)φ₁(x₁). 51 × 51 = 2601개 점에서 계산한 최대 |ψ| = <b>'+mx+'</b>. 모든 곳에서 정확히 0이라 확률도 0이에요.'};};
})();
