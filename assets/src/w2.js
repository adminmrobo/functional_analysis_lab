/* 위젯 모음 2: 02~05장 (내적 · 범함수 · 유계/비유계 연산자) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx;
var pnorm=window.FA.pnorm,f3=window.FA.f3;
function integ(f,a,b,n){n=n||2000;var h=(b-a)/n,s=0;for(var i=0;i<n;i++)s+=f(a+(i+0.5)*h);return s*h;}
function opn(m){var a=m[0],b=m[1],c=m[2],d=m[3];var p=a*a+c*c,q=a*b+c*d,r=b*b+d*d;var t=(p+r)/2,dd=Math.sqrt(Math.max(0,(p-r)*(p-r)/4+q*q));return [Math.sqrt(t+dd),Math.sqrt(Math.max(0,t-dd))];}
function mul(S,T){return [S[0]*T[0]+S[1]*T[2],S[0]*T[1]+S[1]*T[3],S[2]*T[0]+S[3]*T[2],S[2]*T[1]+S[3]*T[3]];}
function app(m,v){return [m[0]*v[0]+m[1]*v[1],m[2]*v[0]+m[3]*v[1]];}
function arrow(s,x1,y1,x2,y2,col,w){E('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:col,'stroke-width':w||3},s);var a=Math.atan2(y2-y1,x2-x1),L=9;E('path',{d:'M'+x2+' '+y2+'L'+(x2-L*Math.cos(a-0.4))+' '+(y2-L*Math.sin(a-0.4))+'L'+(x2-L*Math.cos(a+0.4))+' '+(y2-L*Math.sin(a+0.4))+'Z',fill:col},s);}
window.FA.opn=opn;window.FA.integ=integ;

/* 02-1 · 각도기: 화살표 / 함수 */
W.angle=function(el,o){
  var st={mode:o.mode||'vec',t1:20,t2:110,k:1,m:2,ph:0};
  var s=svg(el,640,280,'두 화살표 또는 두 함수 사이의 내적과 각도');
  var c=ctrl(el);radio(c,'보기:',[['vec','화살표 두 개'],['fun','함수 두 개']],st.mode,function(v){st.mode=v;draw();});
  var c2=ctrl(el);slider(c2,'화살표 a 각도 / 함수 k',0,180,1,st.t1,function(v){st.t1=v;st.k=Math.max(1,Math.round(v/30));draw();return st.mode==='vec'?v+'°':'k = '+st.k;});
  slider(c2,'화살표 b 각도 / 함수 m',0,180,1,st.t2,function(v){st.t2=v;st.m=Math.max(1,Math.round(v/30));draw();return st.mode==='vec'?v+'°':'m = '+st.m;});
  var c3=ctrl(el);slider(c3,'함수 g의 이동',0,1,0.05,0,function(v){st.ph=v;draw();return v.toFixed(2);});
  var ou=out(el);
  function draw(){s.innerHTML='';if(st.mode==='vec'){var cx=170,cy=200,R=120;var a=[2*Math.cos(st.t1*Math.PI/180),2*Math.sin(st.t1*Math.PI/180)],b=[1.5*Math.cos(st.t2*Math.PI/180),1.5*Math.sin(st.t2*Math.PI/180)];
      E('line',{x1:20,y1:cy,x2:330,y2:cy,stroke:C.rule},s);E('line',{x1:cx,y1:20,x2:cx,y2:260,stroke:C.rule},s);
      arrow(s,cx,cy,cx+a[0]*R/2,cy-a[1]*R/2,C.b);arrow(s,cx,cy,cx+b[0]*R/2,cy-b[1]*R/2,C.m);
      tx(s,cx+a[0]*R/2+6,cy-a[1]*R/2,'a',{fill:C.b,'font-weight':700});tx(s,cx+b[0]*R/2+6,cy-b[1]*R/2,'b',{fill:C.m,'font-weight':700});
      var ip=a[0]*b[0]+a[1]*b[1],cs=ip/(2*1.5),ang=Math.round(Math.acos(Math.max(-1,Math.min(1,cs)))*180/Math.PI);
      var x0=370;tx(s,x0,60,'a = ('+a[0].toFixed(2)+', '+a[1].toFixed(2)+'), 길이 2',{fill:C.b});tx(s,x0,86,'b = ('+b[0].toFixed(2)+', '+b[1].toFixed(2)+'), 길이 1.5',{fill:C.m});
      tx(s,x0,124,'내적 ⟨a, b⟩ = '+ip.toFixed(3),{'font-weight':700});tx(s,x0,150,'cos θ = '+cs.toFixed(3)+'  →  θ = '+ang+'°',{});
      ou.innerHTML='<p>'+(Math.abs(ip)<0.02?'<b class="g">내적이 0 — 두 화살표는 직각이에요.</b>':ip>0?'내적이 양수: 같은 쪽을 보는 편이에요(θ < 90°).':'내적이 음수: 반대쪽을 보는 편이에요(θ > 90°).')+'</p>';}
    else{var k=st.k,m=st.m,ph=st.ph;function f(x){return Math.sin(2*Math.PI*k*x);}function g(x){return Math.sin(2*Math.PI*(m*x+ph));}
      function X(x){return 40+x*560;}function Y(y,base){return base-y*38;}
      [[f,60,C.b,'f = sin(2π·'+k+'x)'],[g,150,C.m,'g = sin(2π('+m+'x + '+ph.toFixed(2)+'))']].forEach(function(r){E('line',{x1:40,y1:r[1],x2:600,y2:r[1],stroke:C.rule},s);var d='';for(var i=0;i<=400;i++){var x=i/400;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(r[0](x),r[1]).toFixed(1);}E('path',{d:d,fill:'none',stroke:r[2],'stroke-width':2},s);tx(s,44,r[1]-42,r[3],{fill:r[2],'font-size':12});});
      var base=238,d2='M'+X(0)+' '+base;for(var j=0;j<=400;j++){var x2=j/400;d2+='L'+X(x2).toFixed(1)+' '+Y(f(x2)*g(x2),base).toFixed(1);}d2+='L'+X(1)+' '+base+'Z';
      E('line',{x1:40,y1:base,x2:600,y2:base,stroke:C.rule},s);E('path',{d:d2,fill:'rgba(155,63,181,.25)',stroke:C.m,'stroke-width':1.5},s);tx(s,44,base-42,'f·g (넓이 = 내적)',{fill:C.m,'font-size':12});
      var ip2=integ(function(x){return f(x)*g(x);},0,1,4000);
      ou.innerHTML='<p>⟨f, g⟩ = ∫₀¹ f·g dx = <b>'+ip2.toFixed(3)+'</b>. '+(Math.abs(ip2)<0.005?'<b class="g">0 — 두 함수는 직각이에요.</b>'+(k!==m?' 주파수가 다르면 이동량과 상관없이 직각이에요.':''):'(같은 주파수일 때는 이동량에 따라 내적이 −0.5~0.5 사이로 바뀌어요.)')+'</p>';}}
  draw();
};

/* 02-2 · 평행사변형 시험 */
var PP=[1,1.5,2,3,4,Infinity],PAIRS=[[[1,0],[0,1]],[[2,1],[1,3]],[[1,1],[1,-1]]];
W.parallelogram=function(el,o){
  var k=PP.indexOf(o.p===99?Infinity:(o.p||1));if(k<0)k=0;var pi=0;
  var s=svg(el,640,250,'평행사변형의 대각선과 변의 길이 비교');
  var c=ctrl(el);slider(c,'p 값',0,PP.length-1,1,k,function(v){k=v;draw();return PP[k]===Infinity?'∞':String(PP[k]);});
  var c2=ctrl(el);radio(c2,'화살표 쌍:',[[0,'(1, 0)·(0, 1)'],[1,'(2, 1)·(1, 3)'],[2,'(1, 1)·(1, −1)']],0,function(v){pi=v;draw();});
  var ou=out(el);
  function draw(){s.innerHTML='';var p=PP[k],x=PAIRS[pi][0],y=PAIRS[pi][1],S=34,ox=60,oy=200;
    function P(v){return [ox+v[0]*S,oy-v[1]*S];}var s1=[x[0]+y[0],x[1]+y[1]],d=[x[0]-y[0],x[1]-y[1]];
    var o0=P([0,0]),px=P(x),py=P(y),ps=P(s1);E('path',{d:'M'+o0+'L'+px+'L'+ps+'L'+py+'Z',fill:'rgba(45,90,134,.08)',stroke:C.rule},s);
    arrow(s,o0[0],o0[1],px[0],px[1],C.b);arrow(s,o0[0],o0[1],py[0],py[1],C.m);E('line',{x1:o0[0],y1:o0[1],x2:ps[0],y2:ps[1],stroke:C.g,'stroke-width':2,'stroke-dasharray':'5 3'},s);E('line',{x1:px[0],y1:px[1],x2:py[0],y2:py[1],stroke:C.a,'stroke-width':2,'stroke-dasharray':'5 3'},s);
    var nx=pnorm(x,p),ny=pnorm(y,p),ns=pnorm(s1,p),nd=pnorm(d,p),L=ns*ns+nd*nd,R=2*(nx*nx+ny*ny),ok=Math.abs(L-R)<1e-6;
    var x0=300;tx(s,x0,40,'p = '+(p===Infinity?'∞':p)+' 자로 재기',{'font-weight':700});
    tx(s,x0,70,'변: ‖x‖ = '+f3(nx)+', ‖y‖ = '+f3(ny),{});tx(s,x0,96,'대각선: ‖x + y‖ = '+f3(ns)+', ‖x − y‖ = '+f3(nd),{});
    tx(s,x0,136,'왼쪽 ‖x+y‖² + ‖x−y‖² = '+f3(L),{fill:C.g,'font-weight':700});tx(s,x0,162,'오른쪽 2(‖x‖² + ‖y‖²) = '+f3(R),{fill:C.a,'font-weight':700});
    tx(s,x0,200,ok?'같음 ✓':'다름 ✗',{fill:ok?C.g:C.r,'font-size':20,'font-weight':700});
    ou.innerHTML='<p>'+(ok?(p===2?'<b class="g">p = 2: 어떤 쌍을 골라도 같아요. 이 자에는 각도기(내적)가 있어요.</b>':'이 쌍에서는 우연히 같지만, 다른 쌍에서는 어긋나요. 쌍을 바꿔 보세요.'):'<b class="r">어긋났어요.</b> 이 자는 내적에서 온 노름이 아니에요. 각도기를 붙일 수 없어요.')+'</p>';}
  draw();
};
DUELS.para=function(){var x=[1,0],y=[0,1],p=Infinity;var L=Math.pow(pnorm([1,1],p),2)+Math.pow(pnorm([1,-1],p),2),R=2*(1+1);return {fly:L!==R,robo:L===R,report:'꼭대기 자로 x = (1, 0), y = (0, 1)을 재면 ‖x + y‖∞ = 1, ‖x − y‖∞ = 1 → 왼쪽 1 + 1 = <b>'+L+'</b>, 오른쪽 2(1 + 1) = <b>'+R+'</b>. 평행사변형 법칙이 깨지니 이 자에는 각도기가 없어요.'};};

/* 02-3 · 그림자 */
W.project=function(el,o){
  var deg=o.deg||45,t=1.5,y=[2,3];
  var s=svg(el,640,300,'점에서 직선으로 내린 그림자와 거리');
  var c=ctrl(el);slider(c,'직선 기울기 각도',0,170,5,deg,function(v){deg=v;draw();return v+'°';});slider(c,'후보 점 위치',-1,5,0.05,t,function(v){t=v;draw();return v.toFixed(2);});
  var ou=out(el);
  function draw(){s.innerHTML='';var S=50,ox=50,oy=260;function P(v){return [ox+v[0]*S,oy-v[1]*S];}
    for(var g=0;g<=5;g++){E('line',{x1:ox+g*S,y1:oy,x2:ox+g*S,y2:oy-5*S,stroke:'#eef1f4'},s);E('line',{x1:ox,y1:oy-g*S,x2:ox+5*S,y2:oy-g*S,stroke:'#eef1f4'},s);}
    var u=[Math.cos(deg*Math.PI/180),Math.sin(deg*Math.PI/180)],a=P([-1*u[0]*0+u[0]*-1,u[1]*-1]),b=P([u[0]*6,u[1]*6]);
    E('line',{x1:P([0,0])[0]-u[0]*S*0.5,y1:P([0,0])[1]+u[1]*S*0.5,x2:P([u[0]*6,u[1]*6])[0],y2:P([u[0]*6,u[1]*6])[1],stroke:C.acc,'stroke-width':3},s);
    var c0=(y[0]*u[0]+y[1]*u[1]),pr=[c0*u[0],c0*u[1]],cand=[t*u[0],t*u[1]];
    var py=P(y),pp=P(pr),pc=P(cand);E('line',{x1:py[0],y1:py[1],x2:pp[0],y2:pp[1],stroke:C.g,'stroke-width':2,'stroke-dasharray':'5 3'},s);
    E('line',{x1:py[0],y1:py[1],x2:pc[0],y2:pc[1],stroke:C.a,'stroke-width':1.5},s);
    E('circle',{cx:py[0],cy:py[1],r:7,fill:C.b},s);tx(s,py[0]+10,py[1]-6,'y = (2, 3)',{fill:C.b,'font-weight':700});
    E('circle',{cx:pp[0],cy:pp[1],r:7,fill:C.g},s);tx(s,pp[0]+10,pp[1]+16,'그림자',{fill:C.g,'font-weight':700});
    E('circle',{cx:pc[0],cy:pc[1],r:6,fill:'#fff',stroke:C.a,'stroke-width':2},s);
    var dist=function(tt){var q=[tt*u[0],tt*u[1]];return Math.hypot(y[0]-q[0],y[1]-q[1]);};
    // 거리 그래프
    var gx=350,gy=40,gw=270,gh=200;E('rect',{x:gx,y:gy,width:gw,height:gh,fill:'#f6f8fa',stroke:C.rule,rx:6},s);tx(s,gx+8,gy+18,'후보 점까지 거리',{fill:C.mu,'font-size':12});
    var d='';for(var i=0;i<=100;i++){var tt=-1+6*i/100,dv=dist(tt);d+=(i?'L':'M')+(gx+10+i/100*(gw-20)).toFixed(1)+' '+(gy+gh-10-dv/5*(gh-30)).toFixed(1);}E('path',{d:d,fill:'none',stroke:C.a,'stroke-width':2},s);
    var X=function(tt){return gx+10+(tt+1)/6*(gw-20);};E('circle',{cx:X(t),cy:gy+gh-10-dist(t)/5*(gh-30),r:5,fill:C.a},s);E('circle',{cx:X(c0),cy:gy+gh-10-dist(c0)/5*(gh-30),r:5,fill:C.g},s);
    var res=[y[0]-pr[0],y[1]-pr[1]];
    ou.innerHTML='<p>그림자 = ('+pr[0].toFixed(2)+', '+pr[1].toFixed(2)+'), 거리 <b class="g">'+dist(c0).toFixed(3)+'</b>. 후보 점까지 거리 <b class="a">'+dist(t).toFixed(3)+'</b>. 나머지 ('+res[0].toFixed(2)+', '+res[1].toFixed(2)+')와 직선 방향의 내적 = '+(Math.abs(res[0]*u[0]+res[1]*u[1])<5e-4?'0.000':(res[0]*u[0]+res[1]*u[1]).toFixed(3))+' (직각).</p>';}
  draw();
};

/* 03-1 · 민감도 */
W.functional=function(el,o){
  var w=[o.w1||0.3,o.w2||0.7],th=90;
  var s=svg(el,640,280,'길이 1인 입력과 점수 기계의 반응');
  var c=ctrl(el);slider(c,'입력 방향',0,360,1,th,function(v){th=v;draw();return v+'°';});
  var c2=ctrl(el);slider(c2,'가중치 w₁',-1,1,0.05,w[0],function(v){w[0]=v;draw();return v.toFixed(2);});slider(c2,'가중치 w₂',-1,1,0.05,w[1],function(v){w[1]=v;draw();return v.toFixed(2);});
  var ou=out(el);
  function draw(){s.innerHTML='';var cx=150,cy=140,R=100;E('circle',{cx:cx,cy:cy,r:R,fill:'none',stroke:C.mu,'stroke-dasharray':'4 4'},s);
    var nw=Math.hypot(w[0],w[1]),x=[Math.cos(th*Math.PI/180),Math.sin(th*Math.PI/180)],sc=w[0]*x[0]+w[1]*x[1];
    if(nw>0)arrow(s,cx,cy,cx+w[0]/nw*R*0.6,cy-w[1]/nw*R*0.6,C.a,2);tx(s,cx+w[0]/(nw||1)*R*0.6+6,cy-w[1]/(nw||1)*R*0.6,'숨은 화살표',{fill:C.a,'font-size':11});
    arrow(s,cx,cy,cx+x[0]*R,cy-x[1]*R,C.b);
    var x0=320;tx(s,x0,50,'입력 x = ('+x[0].toFixed(2)+', '+x[1].toFixed(2)+')  길이 1',{});
    tx(s,x0,80,'점수 f(x) = '+w[0].toFixed(2)+'·x₁ + '+w[1].toFixed(2)+'·x₂',{});
    var bw=Math.abs(sc)*200;E('rect',{x:x0,y:100,width:bw,height:20,fill:sc>=0?C.g:C.r,rx:3},s);tx(s,x0+bw+6,115,sc.toFixed(3),{'font-weight':700});
    E('line',{x1:x0+nw*200,y1:94,x2:x0+nw*200,y2:126,stroke:C.a,'stroke-width':2,'stroke-dasharray':'3 2'},s);tx(s,x0+nw*200-10,145,'최대 '+nw.toFixed(3),{fill:C.a,'font-size':12});
    var best=Math.round(((Math.atan2(w[1],w[0])*180/Math.PI)+360)%360);
    tx(s,x0,180,'기계의 크기 ‖f‖ = √(w₁² + w₂²) = '+nw.toFixed(3),{'font-weight':700});tx(s,x0,206,'가장 민감한 방향 ≈ '+best+'°',{fill:C.mu});
    ou.innerHTML='<p>지금 방향 '+th+'°의 점수는 '+sc.toFixed(3)+'. '+(Math.abs(Math.abs(sc)-nw)<0.003?'<b class="g">가장 큰 점수에 닿았어요! 이 값이 기계의 크기예요.</b>':'숨은 화살표 방향('+best+'°)으로 돌리면 점수가 최대 '+nw.toFixed(3)+'까지 올라가요.')+'</p>';}
  draw();
};

/* 03-2 · 기계 해독 */
W.riesz=function(el,o){
  var y=[2,-1,3],cnt=0,inp=[1,0,0];
  var box=H('div','insight',null,el);
  var c=ctrl(el);['x₁','x₂','x₃'].forEach(function(nm,i){slider(c,'입력 '+nm,-3,3,1,inp[i],function(v){inp[i]=v;return String(v);});});
  var c2=ctrl(el);btn(c2,'측정',function(){meas(inp.slice());});['e₁','e₂','e₃'].forEach(function(nm,i){btn(c2,nm+' 넣기',function(){var e=[0,0,0];e[i]=1;meas(e);});});
  var c3=ctrl(el);H('span','glabel','내 추측 y =',c3);var ins=[0,1,2].map(function(){var t=H('input',null,null,c3);t.type='number';t.style.width='56px';t.value='0';t.setAttribute('aria-label','추측 성분');return t;});
  btn(c3,'정답 확인',function(){var g=ins.map(function(t){return +t.value;});var ok=g.every(function(v,i){return v===y[i];});log.innerHTML='<p class="'+(ok?'g':'r')+'">'+(ok?'정답! 측정 '+cnt+'번 만에 숨은 화살표 ('+y.join(', ')+')를 찾았어요. 기계의 크기 = ‖y‖ = '+Math.hypot(y[0],y[1],y[2]).toFixed(3):'아직 아니에요. 기본 방향을 넣어 보세요.')+'</p>'+log.innerHTML;});
  btn(c3,'새 기계',function(){y=[0,1,2].map(function(){return Math.round(Math.random()*8-4);});cnt=0;log.innerHTML='<p>새 상자가 왔어요. 숨은 화살표의 성분은 −4~4 사이의 정수예요.</p>';box.innerHTML='상자 속 점수 기계: f(x) = ⟨x, ?⟩';});
  var log=H('div','insight',null,el);log.setAttribute('aria-live','polite');
  box.innerHTML='상자 속 점수 기계: f(x) = ⟨x, ?⟩ — 입력을 넣고 측정해 보세요.';
  function meas(v){cnt++;var r=v[0]*y[0]+v[1]*y[1]+v[2]*y[2];log.innerHTML='<p>측정 '+cnt+': 입력 ('+v.join(', ')+') → 점수 <b>'+r+'</b></p>'+log.innerHTML;}
};

/* 03-3 · 짝 자 */
var DP=[1,1.5,2,3,Infinity];
W.dualnorm=function(el,o){
  var k=DP.indexOf(o.p||2);if(k<0)k=2;var w=[0.3,0.7];
  var s=svg(el,640,300,'입력의 단위 공과 점수가 같은 직선');
  var c=ctrl(el);slider(c,'입력의 자 p',0,DP.length-1,1,k,function(v){k=v;draw();return DP[k]===Infinity?'∞':String(DP[k]);});
  var ou=out(el);
  function qof(p){return p===1?Infinity:p===Infinity?1:p/(p-1);}
  function draw(){s.innerHTML='';var p=DP[k],cx=170,cy=160,S=110;E('line',{x1:cx-140,y1:cy,x2:cx+140,y2:cy,stroke:C.rule},s);E('line',{x1:cx,y1:cy-140,x2:cx,y2:cy+140,stroke:C.rule},s);
    var d='',best=-1,bp=null;for(var i=0;i<=720;i++){var t=i/720*2*Math.PI,u=[Math.cos(t),Math.sin(t)],r=1/pnorm(u,p),q=[r*u[0],r*u[1]];d+=(i?'L':'M')+(cx+S*q[0]).toFixed(1)+' '+(cy-S*q[1]).toFixed(1);var sc=w[0]*q[0]+w[1]*q[1];if(sc>best){best=sc;bp=q;}}
    E('path',{d:d+'Z',fill:'rgba(30,85,200,.1)',stroke:C.b,'stroke-width':2.5},s);
    // 점수 = best 직선: w·x = best
    var L=[];[-1.6,1.6].forEach(function(xx){var yy=(best-w[0]*xx)/w[1];L.push([cx+S*xx,cy-S*yy]);});E('line',{x1:L[0][0],y1:L[0][1],x2:L[1][0],y2:L[1][1],stroke:C.a,'stroke-width':2},s);
    E('circle',{cx:cx+S*bp[0],cy:cy-S*bp[1],r:6,fill:C.a},s);
    var q=qof(p),nq=pnorm(w,q);var x0=340;
    tx(s,x0,50,'입력의 자: p = '+(p===Infinity?'∞':p),{'font-weight':700});tx(s,x0,76,'짝 자: q = '+(q===Infinity?'∞':f3(q))+'  (1/p + 1/q = 1)',{});
    tx(s,x0,112,'닿는 점 ≈ ('+bp[0].toFixed(2)+', '+bp[1].toFixed(2)+')',{fill:C.a});tx(s,x0,140,'최대 점수 = 기계의 크기 = '+best.toFixed(3),{'font-weight':700});tx(s,x0,166,'‖w‖_q = '+nq.toFixed(3),{fill:C.mu});
    ou.innerHTML='<p>입력을 p = '+(p===Infinity?'∞':p)+' 자로 재면 성적 기계 (0.3, 0.7)의 크기는 <b>'+best.toFixed(3)+'</b> = 가중치를 짝 자 q = '+(q===Infinity?'∞':f3(q))+'로 잰 길이예요.</p>';}
  draw();
};
DUELS.dualn=function(){var w=[0.3,0.7],v=[pnorm(w,Infinity),pnorm(w,2),pnorm(w,1)];return {fly:true,robo:false,report:'성적 기계 (0.3, 0.7)의 크기: 입력을 맨해튼 자로 재면 <b>'+f3(v[0])+'</b>, 유클리드 자로 재면 <b>'+f3(v[1])+'</b>, 꼭대기 자로 재면 <b>'+f3(v[2])+'</b>. 세 값이 모두 달라요.'};};

/* 04-1 · 늘리기 (행렬) */
W.stretch=function(el,o){
  var m=[o.a!=null?o.a:2,o.b||0,o.c||0,o.d!=null?o.d:0.5];
  var s=svg(el,640,300,'단위 원이 행렬을 지나 만든 타원과 최대 배율');
  var c=ctrl(el);['a','b','c','d'].forEach(function(nm,i){slider(c,nm,-2,2,0.1,m[i],function(v){m[i]=v;draw();return v.toFixed(1);});});
  var ou=out(el);
  function draw(){s.innerHTML='';var cx=170,cy=150,S=55;E('line',{x1:cx-160,y1:cy,x2:cx+160,y2:cy,stroke:C.rule},s);E('line',{x1:cx,y1:cy-145,x2:cx,y2:cy+145,stroke:C.rule},s);
    E('circle',{cx:cx,cy:cy,r:S,fill:'none',stroke:C.mu,'stroke-dasharray':'4 4'},s);
    var d='',best=0,bv=[1,0],bo=[0,0];for(var i=0;i<=720;i++){var t=i/720*2*Math.PI,u=[Math.cos(t),Math.sin(t)],v=app(m,u),L=Math.hypot(v[0],v[1]);d+=(i?'L':'M')+(cx+S*v[0]).toFixed(1)+' '+(cy-S*v[1]).toFixed(1);if(L>best){best=L;bv=u;bo=v;}}
    E('path',{d:d+'Z',fill:'rgba(30,85,200,.12)',stroke:C.b,'stroke-width':2.5},s);
    arrow(s,cx,cy,cx+S*bv[0],cy-S*bv[1],C.mu,2);arrow(s,cx,cy,cx+S*bo[0],cy-S*bo[1],C.r,3);
    var sv=opn(m);var x0=360;tx(s,x0,40,'기계 [['+m[0].toFixed(1)+', '+m[1].toFixed(1)+'], ['+m[2].toFixed(1)+', '+m[3].toFixed(1)+']]',{'font-weight':700});
    tx(s,x0,72,'최대 배율 ‖T‖ = '+sv[0].toFixed(3),{fill:C.r,'font-weight':700});tx(s,x0,98,'최소 배율 = '+sv[1].toFixed(3),{fill:C.mu});
    tx(s,x0,130,'가장 많이 늘어나는 입력 ≈ ('+bv[0].toFixed(2)+', '+bv[1].toFixed(2)+')',{fill:C.mu,'font-size':12});
    tx(s,x0,156,'성분 중 가장 큰 크기 = '+Math.max.apply(null,m.map(Math.abs)).toFixed(1),{fill:C.mu,'font-size':12});
    ou.innerHTML='<p>회색 원(길이 1인 입력)이 파란 타원이 됐어요. 가장 긴 반지름 = 최대 배율 <b>'+sv[0].toFixed(3)+'</b>.'+(Math.abs(sv[0]-Math.max.apply(null,m.map(Math.abs)))>0.01?' 성분 중 최대('+Math.max.apply(null,m.map(Math.abs)).toFixed(1)+')와 달라요!':'')+(sv[1]<1e-6?' 최소 배율이 0 — 이 기계는 어떤 방향을 납작하게 눌러 버려요(거꾸로 돌릴 수 없음).':'')+'</p>';}
  draw();
};
DUELS.shear=function(){var sv=opn([1,1,0,1]);return {fly:Math.abs(sv[0]-1.618)<0.01,robo:Math.abs(sv[0]-1)<0.01,report:'단위 원을 전단 기계에 넣어 가장 긴 출력을 찾으니 입력 (0.526, 0.851) → 출력 (1.376, 0.851), 길이 <b>'+sv[0].toFixed(3)+'</b>. 황금비 (1 + √5)/2예요.'};};

/* 04-2 · 오차 키우기 */
W.noise=function(el,o){
  var mode='mat',th=58;
  var s=svg(el,640,260,'같은 크기의 입력 오차가 기계를 지나 얼마나 커지는지');
  var c=ctrl(el);radio(c,'기계:',[['mat','전단 행렬 [[1, 1], [0, 1]]'],['vol','누적 기계 ∫₀ˣ (함수)']],mode,function(v){mode=v;draw();});
  var c2=ctrl(el);slider(c2,'오차 방향 / 잡음 주파수',0,180,1,th,function(v){th=v;draw();return mode==='mat'?v+'°':'주파수 '+Math.max(1,Math.round(v/6));});
  var ou=out(el);
  function draw(){s.innerHTML='';if(mode==='mat'){var e=[0.01*Math.cos(th*Math.PI/180),0.01*Math.sin(th*Math.PI/180)],oe=app([1,1,0,1],e),L=Math.hypot(oe[0],oe[1]);
      var x0=40;tx(s,x0,40,'입력 오차 ('+e[0].toFixed(4)+', '+e[1].toFixed(4)+'), 길이 0.0100',{});
      E('rect',{x:x0,y:60,width:0.01*16000,height:22,fill:C.mu,rx:3},s);tx(s,x0+166,77,'입력 0.0100',{});
      E('rect',{x:x0,y:100,width:L*16000,height:22,fill:C.r,rx:3},s);tx(s,x0+L*16000+6,117,'출력 '+L.toFixed(4),{'font-weight':700});
      E('line',{x1:x0+0.01618*16000,y1:54,x2:x0+0.01618*16000,y2:130,stroke:C.a,'stroke-dasharray':'4 3','stroke-width':2},s);tx(s,x0+0.01618*16000-60,150,'상한 ‖A‖ × 0.01 = 0.0162',{fill:C.a,'font-size':12});
      ou.innerHTML='<p>방향 '+th+'°: 출력 오차 '+L.toFixed(4)+' = 입력의 '+(L/0.01).toFixed(3)+'배. 어느 방향이든 1.618배를 넘지 않아요.</p>';}
    else{var fr=Math.max(1,Math.round(th/6)),N=400;function nz(x){return 0.05*Math.sin(2*Math.PI*fr*x);}
      var cum=[],acc=0;for(var i=0;i<N;i++){acc+=nz((i+0.5)/N)/N;cum.push(acc);}
      var nin=Math.sqrt(integ(function(x){return nz(x)*nz(x);},0,1,N)),nout=0;cum.forEach(function(v){nout+=v*v/N;});nout=Math.sqrt(nout);
      function X(x){return 40+x*560;}var d1='',d2='';for(var j=0;j<N;j++){var x=(j+0.5)/N;d1+=(j?'L':'M')+X(x).toFixed(1)+' '+(70-nz(x)*500).toFixed(1);d2+=(j?'L':'M')+X(x).toFixed(1)+' '+(180-cum[j]*500).toFixed(1);}
      E('line',{x1:40,y1:70,x2:600,y2:70,stroke:C.rule},s);E('line',{x1:40,y1:180,x2:600,y2:180,stroke:C.rule},s);
      E('path',{d:d1,fill:'none',stroke:C.mu,'stroke-width':1.5},s);E('path',{d:d2,fill:'none',stroke:C.r,'stroke-width':2.5},s);
      tx(s,44,30,'입력 잡음 (진폭 0.05, 주파수 '+fr+')',{fill:C.mu,'font-size':12});tx(s,44,140,'누적 기계를 지난 출력 차이',{fill:C.r,'font-size':12});
      ou.innerHTML='<p>입력 잡음 길이 '+nin.toFixed(4)+' → 출력 차이 길이 '+nout.toFixed(4)+' (배율 '+(nout/nin).toFixed(3)+'). 누적 기계의 최대 배율 2/π ≈ 0.637을 넘지 않고, 주파수가 높을수록 오히려 작아져요.</p>';}}
  draw();
};

/* 04-3 · 합성 */
var MATS={sc:['diag(2, 0.5)',[2,0,0,0.5]],sh:['전단 [[1,1],[0,1]]',[1,1,0,1]],rt:['45° 회전',[Math.SQRT1_2,-Math.SQRT1_2,Math.SQRT1_2,Math.SQRT1_2]],px:['diag(1, 0)',[1,0,0,0]],py:['diag(0, 1)',[0,0,0,1]]};
W.compose=function(el,o){
  var tk='sh',sk='sc';
  var s=svg(el,640,250,'두 기계를 이어 붙인 결과');
  var c=ctrl(el);radio(c,'먼저 T:',Object.keys(MATS).map(function(k){return [k,MATS[k][0]];}),tk,function(v){tk=v;draw();});
  var c2=ctrl(el);radio(c2,'다음 S:',Object.keys(MATS).map(function(k){return [k,MATS[k][0]];}),sk,function(v){sk=v;draw();});
  var ou=out(el);
  function shape(m,cx,cy,S,col){var d='';for(var i=0;i<=360;i++){var t=i/360*2*Math.PI,v=app(m,[Math.cos(t),Math.sin(t)]);d+=(i?'L':'M')+(cx+S*v[0]).toFixed(1)+' '+(cy-S*v[1]).toFixed(1);}E('path',{d:d,fill:'none',stroke:col,'stroke-width':2.5},s);}
  function draw(){s.innerHTML='';var T=MATS[tk][1],S=MATS[sk][1],ST=mul(S,T),S0=38;
    [[ [1,0,0,1],90,'입력 (원)',C.mu],[T,250,'T를 지난 뒤',C.b],[ST,420,'S까지 지난 뒤',C.r]].forEach(function(r){E('line',{x1:r[1]-80,y1:120,x2:r[1]+80,y2:120,stroke:C.rule},s);E('line',{x1:r[1],y1:40,x2:r[1],y2:200,stroke:C.rule},s);shape(r[0],r[1],120,S0,r[3]);tx(s,r[1]-40,225,r[2],{fill:r[3],'font-size':12});});
    var nT=opn(T)[0],nS=opn(S)[0],nST=opn(ST)[0];var x0=520;
    tx(s,x0,60,'‖T‖ = '+nT.toFixed(3),{});tx(s,x0,86,'‖S‖ = '+nS.toFixed(3),{});tx(s,x0,112,'곱 = '+(nT*nS).toFixed(3),{fill:C.a});tx(s,x0,146,'‖ST‖ = '+nST.toFixed(3),{fill:C.r,'font-weight':700});
    ou.innerHTML='<p>이어 붙인 기계의 배율 '+nST.toFixed(3)+' ≤ 곱 '+(nT*nS).toFixed(3)+'. '+(nST<1e-9?'<b class="r">결과가 점 하나로 찌그러졌어요(‖ST‖ = 0).</b>':Math.abs(nST-nT*nS)<1e-6?'이 경우는 같아요(T가 가장 늘린 방향을 S도 가장 늘림).':'T가 가장 늘린 방향을 S가 최대로 늘리지는 않아서 곱보다 작아요.')+'</p>';}
  draw();
};

/* 05-1 · 폭주 */
W.blowup=function(el,o){
  var n=o.n||3,two=false,noise=!!o.noise;
  var s=svg(el,640,300,'떨리는 함수와 그 미분');
  var c=ctrl(el);slider(c,'떨림 n',1,120,1,n,function(v){n=v;draw();return String(v);});
  var c2=ctrl(el);if(!noise)radio(c2,'미분:',[[false,'한 번'],[true,'두 번']],false,function(v){two=v;draw();});
  var ou=out(el);
  function draw(){s.innerHTML='';var TP=2*Math.PI;function X(x){return 40+x/TP*560;}
    var f,df,lab1,lab2;
    if(noise){f=function(x){return Math.sin(x)+0.01*Math.sin(n*x);};df=function(x){return Math.cos(x)+0.01*n*Math.cos(n*x);};lab1='입력 sin(x) + 0.01·sin('+n+'x)';lab2='미분 cos(x) + '+(0.01*n).toFixed(2)+'·cos('+n+'x)';}
    else if(!two){f=function(x){return Math.sin(n*x)/n;};df=function(x){return Math.cos(n*x);};lab1='입력 sin('+n+'x)/'+n;lab2='미분 cos('+n+'x)';}
    else{f=function(x){return Math.sin(n*x)/n;};df=function(x){return -n*Math.sin(n*x);};lab1='입력 sin('+n+'x)/'+n;lab2='두 번 미분 −'+n+'·sin('+n+'x)';}
    var mx=0;for(var i=0;i<=1200;i++){mx=Math.max(mx,Math.abs(df(i/1200*TP)));}var sc=Math.max(1,mx);
    [[f,80,C.b,lab1,1.2],[df,220,C.r,lab2,sc]].forEach(function(r){E('line',{x1:40,y1:r[1],x2:600,y2:r[1],stroke:C.rule},s);var d='';for(var i=0;i<=1200;i++){var x=i/1200*TP;d+=(i?'L':'M')+X(x).toFixed(1)+' '+(r[1]-r[0](x)/r[4]*55).toFixed(1);}E('path',{d:d,fill:'none',stroke:r[2],'stroke-width':1.6},s);tx(s,44,r[1]-60,r[3]+'   (세로 눈금 ±'+(r[4]>1.2?r[4].toFixed(1):'1.2')+')',{fill:r[2],'font-size':12});});
    var nin=Math.sqrt(integ(function(x){return f(x)*f(x);},0,TP,4000)),nout=Math.sqrt(integ(function(x){return df(x)*df(x);},0,TP,4000));
    if(noise){ou.innerHTML='<p>입력에서 잡음 진폭은 0.01이라 그래프가 거의 sin(x) 그대로예요. 미분에서는 잡음 진폭이 <b class="r">'+(0.01*n).toFixed(2)+'</b> — 신호의 기울기(진폭 1)'+(n>=100?'와 같은 크기예요.':'의 '+(n)+'%예요.')+'</p>';}
    else ou.innerHTML='<p>입력 길이 ‖f‖ = '+nin.toFixed(4)+', 출력 길이 = '+nout.toFixed(3)+' → 배율 <b class="r">'+(nout/nin).toFixed(1)+'</b>'+(two?' (= n²)':' (= n)')+'. 입력은 '+(n>10?'거의 0인데':'작아지는데')+' 출력은 '+(two?'오히려 커져요.':'줄지 않아요.')+'</p>';}
  draw();
};
DUELS.noise=function(){var n=100,amp=0.01*n;return {fly:amp>=0.5,robo:amp<0.05,report:'잡음 0.01·sin(100x)를 미분하면 0.01 × 100·cos(100x) = <b>'+amp.toFixed(2)+'·cos(100x)</b>. 신호 sin(x)의 미분 cos(x)와 진폭이 같아요. 잡음이 100배로 커졌어요.'};};

/* 05-2 · 다듬기 */
W.domain=function(el,o){
  var eps=o.eps||0.1;
  var s=svg(el,640,300,'뾰족한 함수와 다듬은 함수, 그리고 미분');
  var c=ctrl(el);slider(c,'다듬는 정도 ε',0.005,0.3,0.005,eps,function(v){eps=v;draw();return v.toFixed(3);});
  var ou=out(el);
  function draw(){s.innerHTML='';function X(x){return 40+x*560;}
    function f(x){return Math.abs(x-0.5);}function fe(x){return Math.sqrt((x-0.5)*(x-0.5)+eps*eps);}function dfe(x){return (x-0.5)/fe(x);}
    E('line',{x1:40,y1:130,x2:600,y2:130,stroke:C.rule},s);E('line',{x1:40,y1:230,x2:600,y2:230,stroke:C.rule},s);
    var d0='',d1='',d2='';for(var i=0;i<=600;i++){var x=i/600;d0+=(i?'L':'M')+X(x).toFixed(1)+' '+(130-f(x)*180).toFixed(1);d1+=(i?'L':'M')+X(x).toFixed(1)+' '+(130-fe(x)*180).toFixed(1);d2+=(i?'L':'M')+X(x).toFixed(1)+' '+(230-dfe(x)*55).toFixed(1);}
    E('path',{d:d0,fill:'none',stroke:C.mu,'stroke-width':2,'stroke-dasharray':'5 3'},s);E('path',{d:d1,fill:'none',stroke:C.b,'stroke-width':2.5},s);E('path',{d:d2,fill:'none',stroke:C.r,'stroke-width':2.5},s);
    tx(s,44,22,'회색 점선: |x − 0.5|  ·  파랑: 다듬은 함수 f_ε',{fill:C.mu,'font-size':12});tx(s,44,172,'빨강: f_ε의 미분 (−1에서 +1로)',{fill:C.r,'font-size':12});
    var dmax=0;for(var j=0;j<=1000;j++){var x2=j/1000;dmax=Math.max(dmax,fe(x2)-f(x2));}
    var l2=Math.sqrt(integ(function(x){var v=fe(x)-f(x);return v*v;},0,1,4000));
    ou.innerHTML='<p>ε = '+eps.toFixed(3)+': 두 함수의 최대 차이 '+dmax.toFixed(3)+'(= ε), L² 거리 '+l2.toFixed(4)+'. 다듬은 함수는 정의역(미분 가능한 함수) 안에 있어요. 미분은 0.5 근처에서 폭 약 '+(4*eps).toFixed(2)+' 안에 −1에서 +1로 바뀌어요.</p>';}
  draw();
};

/* 05-3 · 그래프 노름 */
W.graphnorm=function(el,o){
  var n=o.n||3,kind='plain';
  var s=svg(el,640,300,'입력 길이와 출력 길이를 좌표로 놓은 그래프 노름');
  var c=ctrl(el);radio(c,'입력:',[['plain','sin(nx)'],['small','sin(nx)/n']],kind,function(v){kind=v;draw();});slider(c,'n',1,30,1,n,function(v){n=v;draw();return String(v);});
  var ou=out(el);
  function draw(){s.innerHTML='';var rp=Math.sqrt(Math.PI),a=kind==='plain'?rp:rp/n,b=kind==='plain'?n*rp:rp;
    var ox=60,oy=270,S=Math.min(22,230/Math.max(b,a,6));E('line',{x1:ox,y1:oy,x2:340,y2:oy,stroke:C.mu},s);E('line',{x1:ox,y1:oy,x2:ox,y2:20,stroke:C.mu},s);
    tx(s,300,oy+18,'‖f‖',{fill:C.mu});tx(s,ox-40,30,'‖f′‖',{fill:C.mu});
    var g=Math.hypot(a,b);E('path',{d:'M'+(ox+g*S)+' '+oy+'A'+(g*S)+' '+(g*S)+' 0 0 0 '+ox+' '+(oy-g*S),fill:'none',stroke:C.g,'stroke-dasharray':'4 3'},s);
    for(var k=1;k<=n;k++){var aa=kind==='plain'?rp:rp/k,bb=kind==='plain'?k*rp:rp;E('circle',{cx:ox+aa*S,cy:oy-bb*S,r:3,fill:C.rule},s);}
    E('circle',{cx:ox+a*S,cy:oy-b*S,r:7,fill:C.r},s);E('line',{x1:ox,y1:oy,x2:ox+a*S,y2:oy-b*S,stroke:C.g,'stroke-width':2},s);
    var x0=370;tx(s,x0,50,'입력 길이 ‖f‖ = '+a.toFixed(3),{});tx(s,x0,76,'출력 길이 ‖f′‖ = '+b.toFixed(3),{});tx(s,x0,110,'그래프 노름 = '+g.toFixed(3),{fill:C.g,'font-weight':700});
    tx(s,x0,136,'L² 자로 본 배율 = '+(b/a).toFixed(1),{fill:C.r});tx(s,x0,162,'그래프 자로 본 배율 = '+(b/g).toFixed(3)+' (≤ 1)',{fill:C.g});
    ou.innerHTML='<p>'+(kind==='plain'?'n을 키우면 점이 위로 솟아요(L² 자로는 배율 '+n+'). 그래프 노름으로 재면 배율은 늘 1 이하예요.':'점이 가로로는 0에 다가가지만 세로로는 √π ≈ 1.772에 머물러요. 그래프 노름은 '+g.toFixed(3)+' — 「빠르게 떨리는 작은 함수」를 작다고 착각하지 않아요.')+'</p>';}
  draw();
};
})();
