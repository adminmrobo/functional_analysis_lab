/* 위젯 모음 3: 06~09장 (네 기둥 · 약수렴 · 컴팩트 · 스펙트럼) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx;
var pnorm=window.FA.pnorm,f3=window.FA.f3,opn=window.FA.opn,integ=window.FA.integ;
function curve(s,f,a,b,X,Y,col,w,n){var d='';n=n||400;for(var i=0;i<=n;i++){var x=a+(b-a)*i/n;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1);}return E('path',{d:d,fill:'none',stroke:col,'stroke-width':w||2},s);}

/* 06-1 · 넓히기 */
W.extend=function(el,o){
  var p=o.p||2,c=0;
  var s=svg(el,640,280,'직선 위 점수 기계를 평면으로 넓힐 때의 크기');
  var cc=ctrl(el);radio(cc,'입력의 자:',[[2,'유클리드 (p = 2)'],[1,'맨해튼 (p = 1)']],p,function(v){p=v;draw();});
  var c2=ctrl(el);slider(c2,'넓힘 계수 c',-4,4,0.1,c,function(v){c=v;draw();return v.toFixed(1);});
  var ou=out(el);
  function nrm(cv){return p===2?Math.hypot(2,cv):Math.max(2,Math.abs(cv));}
  function draw(){s.innerHTML='';var gx=40,gy=40,gw=320,gh=200;E('rect',{x:gx,y:gy,width:gw,height:gh,fill:'#f6f8fa',stroke:C.rule,rx:6},s);
    function X(v){return gx+(v+4)/8*gw;}function Y(v){return gy+gh-(v-1.5)/3.5*gh;}
    // 허용 구간 표시
    if(p===1){E('rect',{x:X(-2),y:gy,width:X(2)-X(-2),height:gh,fill:'rgba(19,115,58,.12)'},s);}else{E('line',{x1:X(0),y1:gy,x2:X(0),y2:gy+gh,stroke:C.g,'stroke-width':3,opacity:.5},s);}
    E('line',{x1:gx,y1:Y(2),x2:gx+gw,y2:Y(2),stroke:C.a,'stroke-dasharray':'5 4'},s);tx(s,gx+4,Y(2)-6,'원래 크기 2',{fill:C.a,'font-size':12});
    curve(s,nrm,-4,4,X,Y,C.b,2.5,200);E('circle',{cx:X(c),cy:Y(nrm(c)),r:6,fill:C.r},s);
    [-4,-2,0,2,4].forEach(function(v){tx(s,X(v)-4,gy+gh+16,String(v),{fill:C.mu,'font-size':11});});tx(s,gx+gw-20,gy+gh+30,'c',{fill:C.mu});
    var x0=390;tx(s,x0,60,'원래 기계: f(t, 0) = 2t (x축 위)',{});tx(s,x0,86,'넓힌 기계: F(x, y) = 2x + '+c.toFixed(1)+'·y',{});
    tx(s,x0,124,'‖F‖ = '+(p===2?'√(4 + c²)':'max(2, |c|)')+' = '+nrm(c).toFixed(3),{'font-weight':700,fill:Math.abs(nrm(c)-2)<1e-9?C.g:C.r});
    tx(s,x0,160,p===2?'크기를 지키는 c: 0 하나뿐':'크기를 지키는 c: −2 ≤ c ≤ 2 전부',{fill:C.g,'font-weight':700});
    ou.innerHTML='<p>'+(Math.abs(nrm(c)-2)<1e-9?'<b class="g">크기 2를 지킨 넓히기예요.</b>':'크기가 '+nrm(c).toFixed(3)+'로 커졌어요. 이 넓히기는 「크기를 지키는」 넓히기가 아니에요.')+' 어느 자든 적어도 하나는 있다는 것이 한-바나흐 정리예요.</p>';}
  draw();
};

/* 06-2 · 점마다 vs 전체 */
W.ubp=function(el,o){
  var comp=false,pick=0;var XS=[[3,-1,2],[0,0,0,0,5],[1,1,1,1,1,1,1,1]];
  var s=svg(el,640,270,'기계 무리 Tₙ(x) = n·xₙ의 출력과 크기');
  var c=ctrl(el);radio(c,'수열 x:',[[0,'(3, −1, 2, 0, …)'],[1,'(0, 0, 0, 0, 5, 0, …)'],[2,'1이 8개, 그다음 0']],0,function(v){pick=v;comp=false;draw();});
  var c2=ctrl(el);btn(c2,'완비 공간(ℓ¹)으로 바꾸기',function(b){comp=!comp;b.setAttribute('aria-pressed',comp?'true':'false');draw();},false);
  var ou=out(el);
  function xv(n){if(comp){var k=Math.round(Math.cbrt(n));return k*k*k===n?1/(k*k):0;}var a=XS[pick];return n<=a.length?a[n-1]:0;}
  function draw(){s.innerHTML='';var N=comp?125:12,x0=40,w=560;tx(s,x0,22,comp?'x: 1, 8, 27, 64, 125번째 자리에 1, 1/4, 1/9, 1/16, 1/25 (합 유한)':'n = 1 ~ 12',{fill:C.mu,'font-size':12});
    var vals=[],mx=1;for(var n=1;n<=N;n++){var v=n*xv(n);vals.push(v);mx=Math.max(mx,Math.abs(v));}
    var bw=w/N;vals.forEach(function(v,i){if(v===0&&comp)return;var h=Math.abs(v)/mx*55;E('rect',{x:x0+i*bw+1,y:v>=0?95-h:95,width:Math.max(2,bw-2),height:Math.max(1,h),fill:v===0?C.rule:C.b},s);if(!comp)tx(s,x0+i*bw+bw/2-6,v>=0?89-h:108+h,String(v),{'font-size':11,fill:C.b});});
    E('line',{x1:x0,y1:95,x2:x0+w,y2:95,stroke:C.mu},s);tx(s,x0,172,'Tₙx = n·xₙ (점마다의 출력)',{fill:C.b,'font-size':12,'font-weight':700});
    for(var m=1;m<=12;m++){var h2=m/12*50;E('rect',{x:x0+(m-1)*(w/12)+4,y:262-h2,width:w/12-8,height:h2,fill:C.r,opacity:.75},s);tx(s,x0+(m-1)*(w/12)+w/24-4,257-h2,String(m),{'font-size':11,fill:C.r});}
    tx(s,x0,192,'‖Tₙ‖ = n (기계의 크기, n = 1 ~ 12)',{fill:C.r,'font-size':12,'font-weight':700});
    var sup=Math.max.apply(null,vals.map(Math.abs));
    ou.innerHTML=comp?'<p class="r">완비 공간에서는 이런 x를 넣을 수 있어요. Tₙx가 1, 2, 3, 4, 5, …로 끝없이 커져요 — <b>점마다 유계가 깨졌어요.</b> 기계 크기 ‖Tₙ‖ = n이 끝없이 크면, 구멍 없는 공간에는 반드시 이런 입력이 있다는 것이 균등 유계 원리예요.</p>':'<p>이 x에서는 출력이 최대 '+sup+'이고 어느 순간부터 0이에요(점마다 유계). 그런데 기계 크기 ‖Tₙ‖ = n은 끝없이 커져요. 이 공간(유한한 수열들)은 구멍이 있어서 균등 유계 원리가 성립하지 않아요.</p>';}
  draw();
};

/* 06-3 · 되짚기 */
W.inverse=function(el,o){
  var eps=o.eps||0.1,shake=false;
  var s=svg(el,640,290,'거의 겹친 두 직선의 교점과 데이터 흔들기');
  var c=ctrl(el);slider(c,'ε (두 직선의 차이)',0.001,0.5,0.001,eps,function(v){eps=v;draw();return v.toFixed(3);});
  var c2=ctrl(el);btn(c2,'데이터 흔들기 (b₂ + 0.001)',function(b){shake=!shake;b.setAttribute('aria-pressed',shake?'true':'false');draw();},false);
  var ou=out(el);
  function solve(b1,b2){var y=(b2-b1)/eps;return [b1-y,y];}
  function draw(){s.innerHTML='';var b1=2,b2=2+eps,s0=solve(b1,b2),s1=solve(b1,b2+0.001);
    var ox=60,oy=250,S=55;function P(x,y){return [ox+(x+1)*S,oy-(y+0.5)*S];}
    E('rect',{x:20,y:20,width:330,height:250,fill:'#f6f8fa',stroke:C.rule,rx:6},s);
    function line(bb,a2,col,dash){var p1=P(-1,(bb-(-1))/a2),p2=P(4,(bb-4)/a2);E('line',{x1:p1[0],y1:p1[1],x2:p2[0],y2:p2[1],stroke:col,'stroke-width':2,'stroke-dasharray':dash||''},s);}
    line(b1,1,C.b);line(b2,1+eps,C.m);if(shake)line(b2+0.001,1+eps,C.a,'5 3');
    var q0=P(s0[0],s0[1]);E('circle',{cx:q0[0],cy:q0[1],r:6,fill:C.g},s);
    if(shake){var q1=P(Math.max(-1,Math.min(4,s1[0])),Math.max(-0.4,Math.min(3.9,s1[1])));E('circle',{cx:q1[0],cy:q1[1],r:6,fill:C.r},s);}
    var A=[1,1,1,1+eps],nA=opn(A)[0],inv=[(1+eps)/eps,-1/eps,-1/eps,1/eps],nI=opn(inv)[0];
    var x0=370,d=Math.hypot(s1[0]-s0[0],s1[1]-s0[1]);
    tx(s,x0,46,'x + y = 2',{fill:C.b});tx(s,x0,70,'x + '+(1+eps).toFixed(3)+'y = '+b2.toFixed(3),{fill:C.m});
    tx(s,x0,104,'해: ('+s0[0].toFixed(3)+', '+s0[1].toFixed(3)+')',{fill:C.g,'font-weight':700});
    tx(s,x0,130,'흔든 해: ('+s1[0].toFixed(3)+', '+s1[1].toFixed(3)+')',{fill:C.r});
    tx(s,x0,164,'데이터 차이 0.001 → 해 차이 '+d.toFixed(3),{'font-weight':700});tx(s,x0,190,'‖A⁻¹‖ ≈ '+nI.toFixed(1)+',  조건수 κ ≈ '+(nA*nI).toFixed(0),{fill:C.mu});
    ou.innerHTML='<p>ε = '+eps.toFixed(3)+': 역행렬은 있어요(유계). 그래도 데이터를 0.001 바꾸면 해가 '+d.toFixed(3)+' 움직여요 — '+(d/0.001).toFixed(0)+'배. '+(d>0.1?'<b class="r">유계라도 크기가 크면 실제로는 불안정해요.</b>':'이 정도면 안정적이에요.')+'</p>';}
  draw();
};
DUELS.inv=function(){var eps=0.001,y0=(2.001-2)/eps,x0=2-y0,y1=(2.002-2)/eps,x1=2-y1,d=Math.hypot(x1-x0,y1-y0);return {fly:d>0.1,robo:d<0.01,report:'b₂를 2.001에서 2.002로 0.001만 바꾸니 해가 ('+x0.toFixed(0)+', '+y0.toFixed(0)+')에서 ('+x1.toFixed(0)+', '+y1.toFixed(0)+')로 바뀌었어요. 해 차이 <b>'+d.toFixed(3)+'</b>, 데이터 차이의 약 '+(d/0.001).toFixed(0)+'배예요.'};};

/* 07-1 · 평균 실험 */
W.weak=function(el,o){
  var n=o.n||3,gk='lin';var G={lin:['g(x) = x',function(x){return x;}],step:['계단 (π 이후 1)',function(x){return x>Math.PI?1:0;}],bump:['봉우리',function(x){return Math.exp(-Math.pow((x-2)/0.6,2));}]};
  var s=svg(el,640,320,'빠른 물결, 측정 함수, 그리고 둘의 곱');
  var c=ctrl(el);slider(c,'물결 n',1,100,1,n,function(v){n=v;draw();return String(v);});
  var c2=ctrl(el);radio(c2,'측정 함수:',Object.keys(G).map(function(k){return [k,G[k][0]];}),gk,function(v){gk=v;draw();});
  var ou=out(el);
  function draw(){s.innerHTML='';var TP=2*Math.PI,g=G[gk][1],gm=0;for(var i=0;i<=200;i++)gm=Math.max(gm,Math.abs(g(i/200*TP)));gm=gm||1;
    function X(x){return 40+x/TP*560;}
    [[function(x){return Math.sin(n*x);},60,C.b,'sin('+n+'x)',1],[g,160,C.g,G[gk][0],gm],[function(x){return g(x)*Math.sin(n*x);},265,C.m,'곱 g·sin(nx) — 넓이가 측정값',gm]].forEach(function(r){E('line',{x1:40,y1:r[1],x2:600,y2:r[1],stroke:C.rule},s);curve(s,function(x){return r[0](x)/r[4];},0,TP,X,function(v){return r[1]-v*38;},r[2],1.5,1200);tx(s,44,r[1]-42,r[3],{fill:r[2],'font-size':12});});
    var mv=integ(function(x){return g(x)*Math.sin(n*x);},0,TP,6000);
    ou.innerHTML='<p>측정값 ⟨sin('+n+'x), g⟩ = <b>'+mv.toFixed(4)+'</b>'+(gk==='lin'?' (공식 −2π/n = '+(-2*Math.PI/n).toFixed(4)+')':'')+'. 길이 ‖sin('+n+'x)‖ = √π ≈ 1.7725 (그대로). n을 키우면 측정값만 0으로 가요.</p>';}
  draw();
};

/* 07-2 · 옮겨 가는 불빛 */
W.ebasis=function(el,o){
  var n=o.n||1;
  var s=svg(el,640,250,'n번째 자리만 1인 수열과 그 측정값');
  var c=ctrl(el);slider(c,'n',1,40,1,n,function(v){n=v;draw();return String(v);});
  var ou=out(el);
  function draw(){s.innerHTML='';var N=40,x0=30,w=580,bw=w/N;
    for(var k=1;k<=N;k++){E('rect',{x:x0+(k-1)*bw+1,y:k===n?30:88,width:bw-2,height:k===n?60:2,fill:k===n?C.a:C.rule},s);}
    tx(s,x0,22,'eₙ (n = '+n+'): '+n+'번째 자리만 1',{fill:C.a,'font-size':12,'font-weight':700});
    for(var j=1;j<=N;j++){var h=70/j;E('rect',{x:x0+(j-1)*bw+1,y:200-h,width:bw-2,height:h,fill:j===n?C.b:'#c9d6ee'},s);}
    tx(s,x0,122,'측정 수열 y = (1, 1/2, 1/3, …) — 진한 막대가 ⟨eₙ, y⟩ = 1/n',{fill:C.b,'font-size':12,'font-weight':700});
    tx(s,x0,230,'‖eₙ‖ = 1   ·   ‖eₙ − eₙ₊₁‖ = √2 ≈ 1.414   ·   ⟨eₙ, y⟩ = '+(1/n).toFixed(4),{'font-size':13});
    ou.innerHTML='<p>n = '+n+': 측정값 1/'+n+' = '+(1/n).toFixed(4)+'로 0을 향해 가요(약수렴). 길이 1과 이웃 거리 √2는 n과 관계없어요(강수렴 아님).</p>';}
  draw();
};
DUELS.ebase=function(){var d=[];for(var i=1;i<=4;i++)for(var j=i+1;j<=5;j++)d.push(Math.SQRT2);return {fly:true,robo:false,report:'e₁ ~ e₅에서 고를 수 있는 쌍 10개의 거리가 모두 <b>√2 ≈ '+d[0].toFixed(3)+'</b>예요. 어떤 부분수열도 서로 가까워지지 않으니 길이로 모이는 부분수열은 없어요. 대신 모든 측정값 yₙ → 0이라 약하게는 0으로 모여요.'};};

/* 07-3 · 도망가는 봉우리 */
W.spikes=function(el,o){
  var n=o.n||2,kind='l1';
  var s=svg(el,640,280,'높이와 폭이 바뀌는 봉우리');
  var c=ctrl(el);radio(c,'봉우리:',[['l1','높이 n · 폭 1/n (넓이 1)'],['l2','높이 √n · 폭 1/n (L² 길이 1)']],kind,function(v){kind=v;draw();});slider(c,'n',1,50,1,n,function(v){n=v;draw();return String(v);});
  var ou=out(el);
  function draw(){s.innerHTML='';var h=kind==='l1'?n:Math.sqrt(n),w=1/n,top=kind==='l1'?50:Math.sqrt(50);
    function X(x){return 40+x*300;}function Y(y){return 250-y/top*210;}
    E('line',{x1:35,y1:250,x2:350,y2:250,stroke:C.mu},s);E('line',{x1:40,y1:255,x2:40,y2:30,stroke:C.mu},s);
    E('rect',{x:X(0),y:Y(h),width:Math.max(1.5,w*300),height:250-Y(h),fill:'rgba(201,48,44,.25)',stroke:C.r,'stroke-width':2},s);
    var l1=h*w,l2=Math.sqrt(h*h*w),x0=380;tx(s,x0,50,'높이 '+h.toFixed(2)+', 폭 '+w.toFixed(3),{});
    tx(s,x0,86,'L¹ 길이(넓이) = '+l1.toFixed(3),{fill:kind==='l1'?C.g:C.mu,'font-weight':700});tx(s,x0,112,'L² 길이 = '+l2.toFixed(3),{fill:kind==='l2'?C.g:C.r,'font-weight':700});
    var mv=integ(function(x){return x<w?h*Math.cos(3*x):0;},0,1,20000);tx(s,x0,150,'측정값 ⟨봉우리, cos 3x⟩ = '+mv.toFixed(3),{fill:C.b});
    ou.innerHTML='<p>'+(kind==='l1'?'넓이는 늘 1(L¹에서 유계)인데 L² 길이는 √'+n+' = '+l2.toFixed(2)+'로 커져요. 측정값은 1(= cos 0)로 가요 — 0 근처 「충격」에 몰리는 것이라 L¹ 안의 함수로 약하게 모이지 않아요.':'L² 길이는 늘 1(유계)이고 측정값은 0으로 가요. 반사적인 L²에서는 유계 수열이 약하게 모일 곳(여기서는 0)이 있어요.')+'</p>';}
  draw();
};

/* 08-1 · 흉내 내기 */
W.truncate=function(el,o){
  var N=o.N||5,kind=o.kind||'inv';var K={inv:['대각 1/n',function(n){return 1/n;}],isq:['대각 1/√n',function(n){return 1/Math.sqrt(n);}],id:['항등 기계',function(){return 1;}]};
  var s=svg(el,640,240,'기계의 성분 배율과 N줄 흉내의 오차');
  var c=ctrl(el);radio(c,'기계:',Object.keys(K).map(function(k){return [k,K[k][0]];}),kind,function(v){kind=v;draw();});slider(c,'남길 줄 수 N',1,40,1,N,function(v){N=v;draw();return String(v);});
  var ou=out(el);
  function draw(){s.innerHTML='';var M=50,x0=30,w=580,bw=w/M,f=K[kind][1];
    for(var n=1;n<=M;n++){var h=f(n)*150;E('rect',{x:x0+(n-1)*bw+1,y:190-h,width:bw-2,height:h,fill:n<=N?C.b:C.r,opacity:n<=N?0.85:0.5},s);}
    E('line',{x1:x0+N*bw,y1:20,x2:x0+N*bw,y2:200,stroke:C.k,'stroke-dasharray':'4 3'},s);tx(s,x0+N*bw+4,34,'여기까지 남김 (N = '+N+')',{'font-size':12});
    var err=f(N+1);tx(s,x0,222,'흉내 오차 ‖K − K_N‖ = 버린 꼬리 중 가장 큰 값 = '+err.toFixed(4),{'font-weight':700,fill:C.r});
    ou.innerHTML='<p>'+(kind==='id'?'<b class="r">항등 기계는 N을 아무리 키워도 오차가 1이에요.</b> 꼬리가 사라지지 않으니 컴팩트가 아니에요.':'오차 '+err.toFixed(4)+'. N을 키우면 0으로 가요 — 컴팩트 기계예요'+(kind==='isq'?'(천천히 줄지만 결국 0).':'.'))+'</p>';}
  draw();
};
DUELS.ident=function(){var errs=[1,10,100,1000].map(function(){return 1;});return {fly:true,robo:false,report:'항등 기계를 1줄, 10줄, 100줄, 1000줄로 흉내 내도 오차가 <b>'+errs.join(', ')+'</b>로 그대로예요. e_{N+1}을 넣으면 그대로 나와 버린 꼬리가 늘 1이에요. 그리고 e₁, e₂, …의 출력은 서로 √2씩 떨어져 모이지 않아요.'};};

/* 08-2 · 흐리기 */
W.blur=function(el,o){
  var k=o.k||1,mode='eig';
  var s=svg(el,640,280,'적분 기계에 고유함수 또는 균일 하중을 넣은 결과');
  var c=ctrl(el);radio(c,'입력:',[['eig','떨림 sin((k − ½)πx)'],['load','균일 하중 f = 1']],mode,function(v){mode=v;draw();});slider(c,'k',1,8,1,k,function(v){k=v;draw();return String(v);});
  var ou=out(el);
  function T(f){var N=400,out=[];for(var i=0;i<=N;i++){var x=i/N,acc=0;for(var j=0;j<N;j++){var y=(j+0.5)/N;acc+=Math.min(x,y)*f(y)/N;}out.push(acc);}return out;}
  function draw(){s.innerHTML='';function X(x){return 40+x*560;}
    var f=mode==='eig'?function(x){return Math.sin((k-0.5)*Math.PI*x);}:function(){return 1;};var u=T(f);
    E('line',{x1:40,y1:80,x2:600,y2:80,stroke:C.rule},s);E('line',{x1:40,y1:220,x2:600,y2:220,stroke:C.rule},s);
    curve(s,f,0,1,X,function(v){return 80-v*50;},C.b,2);tx(s,44,22,'입력 f',{fill:C.b,'font-size':12});
    var mx=0;u.forEach(function(v){mx=Math.max(mx,Math.abs(v));});var sc=mode==='eig'?50:120;
    var d='';u.forEach(function(v,i){d+=(i?'L':'M')+X(i/400).toFixed(1)+' '+(220-v*sc).toFixed(1);});E('path',{d:d,fill:'none',stroke:C.r,'stroke-width':2.5},s);
    tx(s,44,122,mode==='eig'?'출력 Tf = ∫min(x, y) f(y) dy  (입력과 같은 눈금)':'출력 u = Tf (처짐, 눈금 확대)',{fill:C.r,'font-size':12});
    if(mode==='eig'){var lam=1/Math.pow((k-0.5)*Math.PI,2);ou.innerHTML='<p>k = '+k+': 출력은 입력과 같은 모양에 <b>'+lam.toFixed(4)+'</b>배(고윳값 1/((k − ½)²π²)). 실제 측정 최대 진폭 '+mx.toFixed(4)+'. 빠른 떨림일수록 거의 지워져요. 거꾸로 되짚으면 '+(1/lam).toFixed(1)+'배로 키워야 해요.</p>';}
    else ou.innerHTML='<p>균일 하중의 처짐 u(x) = x − x²/2. 끝점 처짐 u(1) = <b>'+u[400].toFixed(4)+'</b> (정확한 값 0.5).</p>';}
  draw();
};

/* 08-3 · 공진 */
W.fredholm=function(el,o){
  var lam=o.lam||2;
  var s=svg(el,640,260,'λ에 따른 해의 크기와 행렬식');
  var c=ctrl(el);slider(c,'λ',0,4,0.01,lam,function(v){lam=v;draw();return v.toFixed(2);});
  var ou=out(el);
  function sol(l){var a=2-l,b=1,d=a*a-b*b;if(Math.abs(d)<1e-12)return null;return [a/d,-b/d];}
  function draw(){s.innerHTML='';var gx=40,gy=30,gw=560,gh=170;function X(l){return gx+l/4*gw;}function Y(v){return gy+gh-Math.min(v,40)/40*gh;}
    E('rect',{x:gx,y:gy,width:gw,height:gh,fill:'#f6f8fa',stroke:C.rule,rx:6},s);
    var d='',started=false;for(var i=0;i<=800;i++){var l=i/200,x=sol(l);if(!x){started=false;continue;}var v=Math.hypot(x[0],x[1]);d+=(started?'L':'M')+X(l).toFixed(1)+' '+Y(v).toFixed(1);started=v<40;}
    E('path',{d:d,fill:'none',stroke:C.b,'stroke-width':2},s);[1,3].forEach(function(l){E('line',{x1:X(l),y1:gy,x2:X(l),y2:gy+gh,stroke:C.r,'stroke-dasharray':'4 3'},s);tx(s,X(l)-24,gy+gh+16,'고윳값 '+l,{fill:C.r,'font-size':11});});
    E('line',{x1:X(lam),y1:gy,x2:X(lam),y2:gy+gh,stroke:C.a,'stroke-width':2},s);tx(s,gx+4,gy+14,'해의 크기 ‖x‖ (40에서 자름)',{fill:C.mu,'font-size':12});
    var det=(2-lam)*(2-lam)-1,x=sol(lam);
    tx(s,gx,236,'det(A − λI) = '+det.toFixed(4)+(x?'   ·   해 x = ('+x[0].toFixed(2)+', '+x[1].toFixed(2)+'), 크기 '+Math.hypot(x[0],x[1]).toFixed(2):'   ·   해가 무너짐 (공진)'),{'font-weight':700,fill:x?C.k:C.r});
    ou.innerHTML='<p>'+(!x||Math.abs(det)<0.005?'<b class="r">λ가 고윳값이에요. (A − λI)x = 0이 0 아닌 해를 가지고, 어떤 y에는 해가 없어요.</b>':Math.abs(det)<0.1?'공진 근처예요. 해는 하나 있지만 크기가 '+Math.hypot(x[0],x[1]).toFixed(1)+'로 커졌어요.':'고윳값이 아니라 해가 딱 하나예요.')+'</p>';}
  draw();
};

/* 09-1 · 스펙트럼 지도 */
var OPS={mat:['행렬 [[2, 1], [1, 2]]',[-0.5,3.5],function(re,im){return Math.min(Math.hypot(re-1,im),Math.hypot(re-3,im));}],
  mul:['곱하기 x · f(x)',[-0.5,1.5],function(re,im){var c=Math.max(0,Math.min(1,re));return Math.hypot(re-c,im);}],
  dia:['대각 diag(1, 1/2, 1/3, …)',[-0.3,1.3],function(re,im){var m=Math.hypot(re,im);for(var n=1;n<=200;n++)m=Math.min(m,Math.hypot(re-1/n,im));return m;}]};
W.spectrum=function(el,o){
  var op=o.op||'mat';
  var s=svg(el,640,300,'복소평면 위 레졸벤트 크기 지도');
  var c=ctrl(el);radio(c,'기계:',Object.keys(OPS).map(function(k){return [k,OPS[k][0]];}),op,function(v){op=v;draw();});
  var ou=out(el);
  function draw(){s.innerHTML='';var R=OPS[op][1],dist=OPS[op][2],gx=40,gy=20,gw=440,gh=220,nx=88,ny=44;
    function X(re){return gx+(re-R[0])/(R[1]-R[0])*gw;}function Y(im){return gy+gh/2-im/((R[1]-R[0])/2)*gh/2;}
    for(var i=0;i<nx;i++)for(var j=0;j<ny;j++){var re=R[0]+(i+0.5)/nx*(R[1]-R[0]),im=((ny/2-j-0.5)/(ny/2))*(R[1]-R[0])/2,dd=dist(re,im),v=Math.min(1,Math.log10(1/Math.max(dd,1e-3))/2.2+0.35);v=Math.max(0,v);
      E('rect',{x:gx+i*gw/nx,y:gy+j*gh/ny,width:gw/nx+0.5,height:gh/ny+0.5,fill:'rgb('+Math.round(255-v*210)+','+Math.round(255-v*165)+','+Math.round(255-v*90)+')'},s);}
    E('line',{x1:gx,y1:Y(0),x2:gx+gw,y2:Y(0),stroke:C.k,'stroke-width':1},s);tx(s,gx+gw-28,Y(0)-6,'Re',{fill:C.k,'font-size':12});tx(s,X(0)+4,gy+12,'Im',{fill:C.k,'font-size':12});
    if(op==='mat'){[1,3].forEach(function(v){E('circle',{cx:X(v),cy:Y(0),r:5,fill:'#fff',stroke:C.r,'stroke-width':2},s);});}
    if(op==='mul'){E('line',{x1:X(0),y1:Y(0),x2:X(1),y2:Y(0),stroke:'#fff','stroke-width':4},s);E('line',{x1:X(0),y1:Y(0),x2:X(1),y2:Y(0),stroke:C.r,'stroke-width':2},s);}
    if(op==='dia'){for(var n=1;n<=30;n++)E('circle',{cx:X(1/n),cy:Y(0),r:3,fill:'#fff',stroke:C.r,'stroke-width':1.5},s);E('circle',{cx:X(0),cy:Y(0),r:4,fill:C.r},s);}
    [R[0],R[1]].forEach(function(v){tx(s,X(v)-10,gy+gh+16,v.toFixed(1),{fill:C.mu,'font-size':11});});
    var x0=500;tx(s,x0,40,'진할수록',{fill:C.mu,'font-size':12});tx(s,x0,58,'‖(T − λI)⁻¹‖ 큼',{fill:C.mu,'font-size':12});tx(s,x0,76,'(거꾸로 풀기 위험)',{fill:C.mu,'font-size':12});
    var info={mat:'스펙트럼 = 고윳값 {1, 3} (점 스펙트럼만)',mul:'스펙트럼 = [0, 1] 구간 (연속 스펙트럼, 고윳값 없음)',dia:'스펙트럼 = {1, 1/2, 1/3, …} ∪ {0} (0은 고윳값 아님)'};
    ou.innerHTML='<p><b>'+OPS[op][0]+'</b>: '+info[op]+'. 정규 기계라 위험도 = 1/(스펙트럼까지 거리)예요.</p>';}
  draw();
};
DUELS.multeig=function(){var N=1000,lam=0.5,nz=0;for(var i=0;i<N;i++){var x=(i+0.5)/N;if(Math.abs(x-lam)>1e-12)nz++;}return {fly:true,robo:false,report:'(x − 0.5)·f(x) = 0을 만족하려면 x ≠ 0.5인 모든 점('+N+'개 표본 중 '+nz+'개)에서 f(x) = 0이어야 해요. 한 점만 다른 함수는 L²에서 0 함수와 같아요 → <b>고윳값 아님</b>. 하지만 (T − 0.5I)⁻¹ = 1/(x − 0.5)는 비유계라 0.5는 <b>연속 스펙트럼</b>이에요.'};};

/* 09-2 · 이퀄라이저 */
var FN={sqrt:['√λ',Math.sqrt],sq:['λ²',function(l){return l*l;}],exp:['e^(−λ)',function(l){return Math.exp(-l);}],inv:['1/λ',function(l){return 1/l;}]};
W.specthm=function(el,o){
  var fn=o.fn||'sqrt',th=0;
  var s=svg(el,640,290,'행렬을 두 그림자로 쪼개고 함수를 씌우기');
  var c=ctrl(el);radio(c,'함수 f:',Object.keys(FN).map(function(k){return [k,FN[k][0]];}),fn,function(v){fn=v;draw();});
  var c2=ctrl(el);slider(c2,'입력 화살표 각도',0,360,1,th,function(v){th=v;draw();return v+'°';});
  var ou=out(el);
  function draw(){s.innerHTML='';var f=FN[fn][1],a1=f(1),a3=f(3);
    var M=[(a1+a3)/2,(a3-a1)/2,(a3-a1)/2,(a1+a3)/2];
    var cx=150,cy=145,S=55,r2=Math.SQRT1_2;E('line',{x1:cx-130,y1:cy+130,x2:cx+130,y2:cy-130,stroke:C.g,'stroke-dasharray':'4 4'},s);E('line',{x1:cx-130,y1:cy-130,x2:cx+130,y2:cy+130,stroke:C.m,'stroke-dasharray':'4 4'},s);
    tx(s,cx+80,cy-100,'(1, 1): λ = 3',{fill:C.g,'font-size':12});tx(s,cx+70,cy+110,'(1, −1): λ = 1',{fill:C.m,'font-size':12});
    var v=[Math.cos(th*Math.PI/180),Math.sin(th*Math.PI/180)],p3=(v[0]+v[1])/2,p1=(v[0]-v[1])/2;
    function ar(x,y,col,w){E('line',{x1:cx,y1:cy,x2:cx+S*x,y2:cy-S*y,stroke:col,'stroke-width':w},s);E('circle',{cx:cx+S*x,cy:cy-S*y,r:4,fill:col},s);}
    ar(v[0],v[1],C.b,2.5);ar(p3*a3,p3*a3,C.g,3);ar(p1*a1,-p1*a1,C.m,3);var w=[M[0]*v[0]+M[1]*v[1],M[2]*v[0]+M[3]*v[1]];ar(w[0],w[1],C.r,2.5);
    var x0=330;tx(s,x0,36,'A = 1·P₁ + 3·P₃',{'font-weight':700});tx(s,x0,62,'f(A) = '+f3(a1)+'·P₁ + '+f3(a3)+'·P₃',{fill:C.r,'font-weight':700});
    tx(s,x0,92,'f(A) = [['+M[0].toFixed(3)+', '+M[1].toFixed(3)+'],',{});tx(s,x0+48,112,'['+M[2].toFixed(3)+', '+M[3].toFixed(3)+']]',{});
    var chk='';if(fn==='sqrt'){var sq=[M[0]*M[0]+M[1]*M[2],M[0]*M[1]+M[1]*M[3]];chk='검산 (√A)² = [['+sq[0].toFixed(3)+', '+sq[1].toFixed(3)+'], …] = A ✓';var bad=[Math.SQRT2,1];chk2='성분마다 √ 씌운 [[1.414, 1], [1, 1.414]]';tx(s,x0,186,chk2,{fill:C.r,'font-size':12});tx(s,x0,204,'의 제곱 = [[3, 2.828], …] ≠ A',{fill:C.r,'font-size':12});}
    if(fn==='inv'){var pr=[M[0]*2+M[1]*1,M[0]*1+M[1]*2];chk='검산 A⁻¹·A = [['+pr[0].toFixed(3)+', '+pr[1].toFixed(3)+'], …] = I ✓';}
    if(chk)tx(s,x0,160,chk,{fill:C.g,'font-size':12});
    tx(s,x0,230,'파랑: 입력  ·  초록·보라: 그림자 성분 × f(λ)  ·  빨강: f(A)·입력',{fill:C.mu,'font-size':11});
    ou.innerHTML='<p>그림자 방향은 그대로 두고, 방향 (1, 1)의 숫자 3 → '+f3(a3)+', 방향 (1, −1)의 숫자 1 → '+f3(a1)+'로 바꿔 다시 합쳤어요. 이것이 함수 계산 f(A) = ∫f(λ) dE(λ)의 행렬판이에요.</p>';}
  var chk2;draw();
};

/* 09-3 · C* 항등식 */
W.cstar=function(el,o){
  var A=[1,1,0,1],B=[2,0,0,0.5];
  var box=H('div','insight',null,el);var c=ctrl(el);
  btn(c,'새 행렬',function(){A=[0,1,2,3].map(function(){return Math.round((Math.random()*4-2)*10)/10;});B=[0,1,2,3].map(function(){return Math.round((Math.random()*4-2)*10)/10;});draw();});
  btn(c,'전단 행렬로',function(){A=[1,1,0,1];B=[2,0,0,0.5];draw();});
  function mul(S,T){return [S[0]*T[0]+S[1]*T[2],S[0]*T[1]+S[1]*T[3],S[2]*T[0]+S[3]*T[2],S[2]*T[1]+S[3]*T[3]];}
  function draw(){var At=[A[0],A[2],A[1],A[3]],AtA=mul(At,A),nA=opn(A)[0],nAtA=opn(AtA)[0],nB=opn(B)[0],nAB=opn(mul(A,B))[0];
    box.innerHTML='<p>A = [['+A[0]+', '+A[1]+'], ['+A[2]+', '+A[3]+']], B = [['+B[0]+', '+B[1]+'], ['+B[2]+', '+B[3]+']]</p>'+
      '<p>C* 항등식: ‖A‖² = <b>'+(nA*nA).toFixed(4)+'</b>, ‖A*A‖ = <b>'+nAtA.toFixed(4)+'</b> → '+(Math.abs(nA*nA-nAtA)<1e-6?'<b class="g">같아요 ✓</b>':'<b class="r">달라요</b>')+'</p>'+
      '<p>바나흐 대수 조건: ‖AB‖ = '+nAB.toFixed(4)+' ≤ ‖A‖‖B‖ = '+(nA*nB).toFixed(4)+' → '+(nAB<=nA*nB+1e-9?'<b class="g">성립 ✓</b>':'<b class="r">깨짐</b>')+'</p>';}
  draw();
};
})();
