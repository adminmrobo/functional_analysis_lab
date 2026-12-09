/* 실전 연습장: 무한 차원 공방 시뮬레이터 (외부 라이브러리 없음, 기록은 현재 탭에만) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,tx=U.tx;
var root=document.getElementById('sim');if(!root)return;
var SC={};
function kpi(cls,val,label){return '<div class="kpi '+cls+'"><b>'+val+'</b><span>'+label+'</span></div>';}
function sayH(who,mood,text){return '<div class="say" data-who="'+who+'"><img class="who" data-who="'+who+'" data-mood="'+mood+'" alt="" aria-hidden="true"><div><b class="name">'+Cast.names[who]+'</b><p>'+text+'</p></div></div>';}
function grp(title,cls,inner){return '<div class="cgrp '+cls+'"><div class="ct">'+title+'</div>'+inner+'</div>';}
function btns(id,opts,cur){return '<div class="ctrl" data-k="'+id+'">'+opts.map(function(o){return '<button type="button" class="bt" data-v="'+o[0]+'" aria-pressed="'+(String(o[0])===String(cur))+'">'+o[1]+'</button>';}).join('')+'</div>';}
function rng(id,label,min,max,step,val){return '<div class="ctrl"><span class="glabel">'+label+'</span><input type="range" data-k="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'" aria-label="'+label+'"><span class="val" data-v="'+id+'"></span></div>';}
function f3(v){return (Math.round(v*1000)/1000).toString();}
function integ(f,a,b,n){n=n||2000;var h=(b-a)/n,s=0;for(var i=0;i<n;i++)s+=f(a+(i+0.5)*h);return s*h;}
function seeded(seed){var s=seed%2147483647;if(s<=0)s+=2147483646;return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}
function thomas(a,b,c,d){var n=b.length,cp=[],dp=[];cp[0]=c[0]/b[0];dp[0]=d[0]/b[0];for(var i=1;i<n;i++){var m=b[i]-a[i]*cp[i-1];cp[i]=c[i]/m;dp[i]=(d[i]-a[i]*dp[i-1])/m;}var x=[];x[n-1]=dp[n-1];for(var j=n-2;j>=0;j--)x[j]=dp[j]-cp[j]*x[j+1];return x;}
function gauss(A,b){var n=b.length,M=A.map(function(r,i){return r.slice().concat([b[i]]);});for(var c=0;c<n;c++){var p=c;for(var r=c+1;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;var t=M[c];M[c]=M[p];M[p]=t;for(var r2=c+1;r2<n;r2++){var f=M[r2][c]/M[c][c];for(var k=c;k<=n;k++)M[r2][k]-=f*M[c][k];}}var x=new Array(n);for(var i=n-1;i>=0;i--){var s=M[i][n];for(var j=i+1;j<n;j++)s-=M[i][j]*x[j];x[i]=s/M[i][i];}return x;}
function poly(s,xs,ys,X,Y,col,w,dash){var d='';xs.forEach(function(x,i){d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(ys[i]).toFixed(1);});var at={d:d,fill:'none',stroke:col,'stroke-width':w||2};if(dash)at['stroke-dasharray']=dash;return E('path',at,s);}

/* ① 센서 공장 (01·03장: 노름 고르기) */
var SIG={spike:['순간 튐',function(x){return Math.abs(x-0.5)<0.005?5:0;}],drift:['전체 치우침',function(){return 0.3;}],noise:['잔잔한 떨림',function(x){return 0.2*Math.sin(40*Math.PI*x);}]};
var NORM={1:'넓이 자 ‖·‖₁ (평균 오차)',2:'제곱 자 ‖·‖₂',inf:'꼭대기 자 ‖·‖∞ (최대 오차)'};
function nrm(f,p){if(p==='inf'){var m=0;for(var i=0;i<=20000;i++)m=Math.max(m,Math.abs(f(i/20000)));return m;}var q=+p;return Math.pow(integ(function(x){return Math.pow(Math.abs(f(x)),q);},0,1,20000),1/q);}
var NCACHE={};function nv(k,p){var key=k+p;if(!(key in NCACHE))NCACHE[key]=nrm(SIG[k][1],p);return NCACHE[key];}
SC.sensor={title:'센서 공장',ch:'01_norm_banach.html',chn:'01장 노름과 바나흐 공간',
  st:{cust:'vac',p:'1',t:0.25},
  intro:'냉장 창고 온도 센서의 <b>오차 곡선</b> 세 개(순간 튐, 전체 치우침, 잔잔한 떨림)를 받아 불량인지 판정해요. 고객(초록)마다 진짜 불량 기준이 달라요. 여러분은 판정에 쓸 <b>자(노름)</b>와 <b>기준값</b>(파랑)을 정해요.',
  controls:function(st){return grp('환경 · 고객','env',btns('cust',[['vac','백신 창고 (순간이라도 1도 넘으면 불량)'],['avg','식품 창고 (평균 오차 0.2 넘으면 불량)']],st.cust))+
    grp('내 결정 · 판정 규칙','dec',btns('p',[['1','넓이 자 (평균)'],['2','제곱 자'],['inf','꼭대기 자 (최대)']],st.p)+rng('t','불량 기준값',0.05,2,0.05,st.t));},
  calc:function(st){var res={},right=0,falsePass=0;Object.keys(SIG).forEach(function(k){var truthBad=st.cust==='vac'?nv(k,'inf')>1:nv(k,'1')>0.2,v=nv(k,st.p),judged=v>st.t;res[k]={v:v,bad:truthBad,judged:judged,ok:truthBad===judged};if(res[k].ok)right++;if(truthBad&&!judged)falsePass++;});
    return {res:res,right:right,falsePass:falsePass};},
  scores:function(r){return kpi(r.right===3?'g':'r',r.right+' / 3','맞게 판정한 곡선')+kpi(r.falsePass?'r':'g',r.falsePass+'개','불량을 통과시킨 수')+kpi('a',r.res.spike.v.toFixed(3),'순간 튐을 지금 자로 잰 값')+kpi('m',r.res.drift.v.toFixed(3),'전체 치우침을 지금 자로 잰 값');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,260,'세 오차 곡선');Object.keys(SIG).forEach(function(k,i){var y0=60+i*80,f=SIG[k][1];E('line',{x1:10,y1:y0,x2:310,y2:y0,stroke:C.rule},s);var xs=[],ys=[];for(var j=0;j<=1000;j++){xs.push(j/1000);ys.push(f(j/1000));}
      poly(s,xs,ys,function(x){return 10+x*300;},function(v){return y0-Math.max(-1,Math.min(5,v))*9;},r.res[k].bad?C.r:C.g,1.5);tx(s,12,y0-34,SIG[k][0]+(r.res[k].bad?' (진짜 불량)':' (정상)'),{'font-size':12,fill:r.res[k].bad?C.r:C.g});});
    var s2=svg(g2,320,260,'자로 잰 값과 기준선');function L(v){return Math.max(2,(Math.log10(Math.max(v,0.01))+2)/(Math.log10(6)+2)*250);}
    Object.keys(SIG).forEach(function(k,i){var y=40+i*70,o=r.res[k];E('rect',{x:20,y:y,width:L(o.v),height:22,rx:3,fill:o.judged?C.r:C.g,opacity:.8},s2);tx(s2,20,y-6,SIG[k][0]+' → '+(o.judged?'불량 판정':'통과')+(o.ok?' ✓':' ✗'),{'font-size':12,fill:o.ok?C.k:C.r,'font-weight':700});tx(s2,24+L(o.v),y+16,o.v.toFixed(3),{'font-size':11});});
    E('line',{x1:20+L(st.t),y1:20,x2:20+L(st.t),y2:240,stroke:C.a,'stroke-width':2,'stroke-dasharray':'5 3'},s2);tx(s2,24+L(st.t),252,'기준 '+st.t,{fill:C.a,'font-size':11});},
  talk:function(r,st){return [['doc',r.right===3?'judge':'think',r.right===3?'세 곡선 모두 맞게 판정했어요. 고객의 기준과 같은 자를 골랐군요.':'판정이 틀린 곡선이 있어요. 고객이 걱정하는 것이 평균인지 최대인지부터 보세요.'],
    ['asst','report','지금 자로 재면 순간 튐 '+r.res.spike.v.toFixed(3)+', 치우침 '+r.res.drift.v.toFixed(3)+', 떨림 '+r.res.noise.v.toFixed(3)+'이에요.'],
    ['fly','magnify',st.cust==='vac'&&st.p==='1'?'넓이 자로 보면 순간 튐이 0.05밖에 안 돼. 백신이 상해도 통과시킬 거야.':'고객을 바꿔도 같은 자가 통하는지 시험해 봐.'],
    ['robo','calc',st.p==='1'?'평균이 작으면 다 좋은 거죠! 넓이 자 최고!':'숫자가 기준보다 작으면 통과, 크면 불량!']];},
  track:function(st,r,h){if(r.right===3)h[st.cust]=1;},
  missions:[{t:'최적 찾기: 백신 창고 고객에서 세 곡선을 모두 맞게 판정하기',chk:function(st,r){return st.cust==='vac'&&r.right===3;}},
    {t:'함정 관찰: 백신 창고 고객인데 넓이 자로 판정해 「순간 튐」 불량을 통과시키는 것 보기',chk:function(st,r){return st.cust==='vac'&&st.p==='1'&&!r.res.spike.judged;}},
    {t:'조건 바꾸기: 두 고객 모두에서(각각 규칙을 맞춰) 세 곡선을 모두 맞게 판정하기',chk:function(st,r,h){return !!(h.vac&&h.avg);}}]};

/* ② 다리 설계실 (10장: FEM) */
function femSolve(N,load){var h=1/N,m=N-1,a=[],b=[],c=[],d=[];for(var i=0;i<m;i++){var x=(i+1)*h;a.push(-1/h);b.push(2/h);c.push(-1/h);
    if(load==='unif')d.push(h);else d.push(Math.max(0,1-Math.abs(x-0.5)/h));}
  var u=m>0?thomas(a,b,c,d):[];return [0].concat(u).concat([0]);}
function femErr(N,load){var dd=femSolve(N,load),h=1/N,e=0;for(var k=0;k<N;k++){var sl=(dd[k+1]-dd[k])/h;e+=integ(function(x){var ex=load==='unif'?0.5-x:(x<0.5?0.5:-0.5);var r=ex-sl;return r*r;},k*h,(k+1)*h,400);}return Math.sqrt(e);}
var FCACHE={};function fe(N,load){var k=N+load;if(!(k in FCACHE))FCACHE[k]=femErr(N,load);return FCACHE[k];}
SC.bridge={title:'다리 설계실',ch:'10_sobolev_fem.html',chn:'10장 소볼레프·약해·FEM',
  st:{load:'unif',tol:'0.02',N:6},
  intro:'다리 상판(줄)의 처짐을 <b>FEM</b>으로 계산해 납품해요. 발주처(초록)가 하중 종류와 허용 오차(에너지 노름)를 정해요. 여러분은 <b>조각 수 N</b>(파랑)을 정해요. 조각 하나당 계산비 1만 원, 기준을 못 맞추면 재계산 벌금 50만 원.',
  controls:function(st){return grp('환경 · 발주처','env',btns('load',[['unif','균일 하중'],['point','가운데 점 하중']],st.load)+btns('tol',[['0.02','허용 오차 0.02'],['0.005','허용 오차 0.005']],st.tol))+grp('내 결정','dec',rng('N','조각 수 N',2,70,1,st.N));},
  calc:function(st){var N=+st.N,tol=+st.tol,e=fe(N,st.load),ok=e<=tol+1e-12,cost=N+(ok?0:50),best=null;for(var n=2;n<=70;n++){if(fe(n,st.load)<=tol+1e-12){best=n;break;}}return {e:e,ok:ok,cost:cost,best:best,N:N,tol:tol};},
  scores:function(r){return kpi(r.ok?'g':'r',r.e.toFixed(4),'에너지 오차 (허용 '+r.tol+')')+kpi(r.ok?'g':'r',r.ok?'합격':'불합격','납품 판정')+kpi('a',r.cost+'만 원','총비용 (계산 + 벌금)')+kpi('m','N = '+r.best,'기준을 맞추는 가장 작은 N');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,240,'정확한 처짐과 FEM 처짐');var N=r.N,dd=femSolve(N,st.load),h=1/N,sc=st.load==='unif'?1400:700;function X(x){return 15+x*290;}function Y(v){return 220-v*sc;}
    var xs=[],ys=[];for(var i=0;i<=200;i++){var x=i/200;xs.push(x);ys.push(st.load==='unif'?x*(1-x)/2:(x<0.5?x/2:(1-x)/2));}poly(s,xs,ys,X,Y,C.mu,4);
    poly(s,dd.map(function(_,i){return i*h;}),dd,X,Y,C.b,2);tx(s,15,20,'회색: 정확한 해   파랑: FEM (N = '+N+')',{'font-size':12,fill:C.mu});
    var s2=svg(g2,320,240,'조각 수에 따른 에너지 오차 (로그)');function GX(n){return 30+(n-2)/68*270;}function GY(e){return 210-(Math.log10(Math.max(e,1e-4))+4)/3*190;}
    var px=[],py=[];for(var n=2;n<=70;n++){px.push(n);py.push(fe(n,st.load));}poly(s2,px,py,GX,GY,C.a,1.5);
    E('line',{x1:30,y1:GY(r.tol),x2:300,y2:GY(r.tol),stroke:C.r,'stroke-dasharray':'5 3'},s2);E('circle',{cx:GX(N),cy:GY(r.e),r:6,fill:r.ok?C.g:C.r},s2);tx(s2,32,GY(r.tol)-6,'허용 오차',{fill:C.r,'font-size':11});tx(s2,30,18,'에너지 오차 (세로 로그 눈금, 가로 N)',{'font-size':12,fill:C.mu});},
  talk:function(r,st){return [['doc',r.ok?'judge':'think',r.ok?(r.N===r.best?'기준을 맞춘 가장 싼 설계예요. 납품하세요.':'합격이지만 조각이 '+(r.N-r.best)+'개 더 많아 계산비가 들었어요.'):'불합격이에요. 오차가 허용 기준을 넘었어요.'],
    ['asst','report','에너지 오차 '+r.e.toFixed(4)+', 공식 h/√12로는 '+(1/r.N/Math.sqrt(12)).toFixed(4)+(st.load==='point'?' (점 하중은 공식이 달라요)':'')+'.'],
    ['fly','magnify',st.load==='point'?(r.N%2?'N이 홀수면 가운데(0.5)가 꼭짓점이 아니야. 꺾인 곳을 놓치고 있어.':'N이 짝수면 꼭짓점이 0.5에 놓여서 꺾인 해를 정확히 잡아.'):'조각을 2배로 늘리면 오차가 정확히 절반인지 확인해 봐.'],
    ['robo','calc',r.N>40?'조각이 많을수록 무조건 좋죠! 70개로 가요!':'조금만 더 쪼개면 될 것 같아요!']];},
  track:function(st,r,h){if(st.load==='unif'&&r.ok&&r.N===r.best)h['u'+st.tol]=1;},
  missions:[{t:'최적 찾기: 균일 하중·허용 오차 0.02에서 기준을 맞추는 가장 작은 N 고르기',chk:function(st,r){return st.load==='unif'&&st.tol==='0.02'&&r.ok&&r.N===r.best;}},
    {t:'함정 관찰: 점 하중에서 N을 홀수로 두어, 조각이 많은데도(N ≥ 15) 허용 오차 0.02를 못 맞추는 것 보기',chk:function(st,r){return st.load==='point'&&r.N%2===1&&r.N>=15&&st.tol==='0.02'&&!r.ok;}},
    {t:'조건 바꾸기: 균일 하중에서 허용 오차 0.02와 0.005 각각의 가장 작은 N을 모두 찾기',chk:function(st,r,h){return !!(h.u0_02||h['u0.02'])&&!!h['u0.005'];}}]};

/* ③ 추천 엔진 (12장: 커널 회귀) */
function kdata(noise){var r=seeded(11),xs=[],ys=[],n=15;for(var i=0;i<n;i++){var x=(i+0.3+0.4*r())/n,u1=Math.max(r(),1e-9),u2=r(),z=Math.sqrt(-2*Math.log(u1))*Math.cos(2*Math.PI*u2);xs.push(x);ys.push(Math.sin(2*Math.PI*x)+0.5*x+noise*z);}return {x:xs,y:ys};}
function truth(x){return Math.sin(2*Math.PI*x)+0.5*x;}
function kfit(D,sig,lam){var n=D.x.length,K=[],i,j;for(i=0;i<n;i++){K.push([]);for(j=0;j<n;j++)K[i].push(Math.exp(-Math.pow(D.x[i]-D.x[j],2)/(2*sig*sig))+(i===j?n*lam+1e-10:0));}var a=gauss(K,D.y);
  function pred(x){var s=0;for(var k=0;k<n;k++)s+=a[k]*Math.exp(-Math.pow(x-D.x[k],2)/(2*sig*sig));return s;}
  var tr=0;for(i=0;i<n;i++)tr+=Math.pow(pred(D.x[i])-D.y[i],2);tr=Math.sqrt(tr/n);var te=0;for(i=0;i<=200;i++)te+=Math.pow(pred(i/200)-truth(i/200),2);te=Math.sqrt(te/201);return {pred:pred,tr:tr,te:te};}
SC.recommend={title:'추천 엔진',ch:'12_rkhs_operator.html',chn:'12장 RKHS와 신경 연산자',
  st:{noise:'0.1',ls:-1,ll:-4},
  intro:'고객 15명의 반응 데이터로 「취향 곡선」을 배워 새 고객의 반응을 예측해요. 데이터의 잡음 정도(초록)는 시장이 정해요. 여러분은 <b>커널 폭 σ</b>와 <b>정규화 세기 λ</b>(파랑)를 정해요. 납품 기준: 새 고객 예측 오차(시험 오차) 0.2 이하.',
  controls:function(st){return grp('환경 · 데이터','env',btns('noise',[['0.1','잡음 적음'],['0.35','잡음 많음']],st.noise))+grp('내 결정 · 커널 회귀 설정','dec',rng('ls','커널 폭 log₁₀σ',-1.7,-0.3,0.05,st.ls)+rng('ll','정규화 log₁₀λ',-8,0,0.25,st.ll));},
  calc:function(st){var D=kdata(+st.noise),sig=Math.pow(10,st.ls),lam=Math.pow(10,st.ll),F=kfit(D,sig,lam);return {D:D,F:F,sig:sig,lam:lam,ok:F.te<=0.2,over:F.tr<0.02&&F.te>0.25};},
  scores:function(r){return kpi('a',r.F.tr.toFixed(3),'학습 오차 (가진 데이터)')+kpi(r.ok?'g':'r',r.F.te.toFixed(3),'시험 오차 (새 고객, 기준 0.2)')+kpi(r.ok?'g':'r',r.ok?'납품 가능':'납품 불가','판정')+kpi('m','σ = '+r.sig.toFixed(3),'λ = '+r.lam.toExponential(1));},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,240,'데이터와 배운 취향 곡선');function X(x){return 15+x*290;}function Y(v){return 120-v*55;}
    var xs=[],ys=[],ps=[];for(var i=0;i<=200;i++){xs.push(i/200);ys.push(truth(i/200));ps.push(Math.max(-2,Math.min(2.2,r.F.pred(i/200))));}poly(s,xs,ys,X,Y,C.mu,2,'5 3');poly(s,xs,ps,X,Y,C.b,2.5);
    r.D.x.forEach(function(x,i){E('circle',{cx:X(x),cy:Y(r.D.y[i]),r:4,fill:C.r},s);});tx(s,15,18,'빨강: 데이터  파랑: 배운 곡선  회색: 진짜 취향',{'font-size':11,fill:C.mu});
    var s2=svg(g2,320,240,'커널 폭에 따른 학습·시험 오차');var lsv=[],trv=[],tev=[];for(var k=0;k<=28;k++){var l=-1.7+1.4*k/28,F=kfit(r.D,Math.pow(10,l),r.lam);lsv.push(l);trv.push(F.tr);tev.push(Math.min(F.te,1));}
    function GX(l){return 30+(l+1.7)/1.4*270;}function GY(e){return 210-Math.min(e,1)*180;}poly(s2,lsv,trv,GX,GY,C.a,2);poly(s2,lsv,tev,GX,GY,C.b,2.5);E('line',{x1:30,y1:GY(0.2),x2:300,y2:GY(0.2),stroke:C.r,'stroke-dasharray':'5 3'},s2);
    E('line',{x1:GX(st.ls),y1:20,x2:GX(st.ls),y2:215,stroke:C.k,'stroke-dasharray':'3 3'},s2);tx(s2,30,16,'주황: 학습 오차  파랑: 시험 오차  (가로: log σ)',{'font-size':11,fill:C.mu});},
  talk:function(r,st){return [['doc',r.ok?'judge':'think',r.ok?'새 고객 예측 오차가 기준 안이에요. 납품하세요.':(r.over?'가진 데이터는 완벽히 외웠지만 새 고객에서 틀려요. 과적합이에요.':'아직 기준을 못 맞췄어요. 커널 폭과 정규화를 함께 조정해 보세요.')],
    ['asst','report','학습 오차 '+r.F.tr.toFixed(3)+', 시험 오차 '+r.F.te.toFixed(3)+'.'],
    ['fly','magnify',r.over?'학습 오차가 0인 건 자랑이 아니야. 점 사이에서 곡선이 요동치는 걸 봐.':'커널 폭은 「함수가 얼마나 빨리 변해도 되나」를 정해(12장). 잡음이 많으면 λ를 키워 봐.'],
    ['robo','calc',r.F.tr<0.02?'학습 오차 0! 완벽한 추천 엔진이에요!':'학습 오차를 더 줄여야 해요! σ를 더 작게!']];},
  track:function(st,r,h){if(r.ok)h['n'+st.noise]=1;},
  missions:[{t:'최적 찾기: 잡음 적은 데이터에서 시험 오차 0.2 이하로 납품하기',chk:function(st,r){return st.noise==='0.1'&&r.ok;}},
    {t:'함정 관찰: 학습 오차는 0.02 미만인데 시험 오차가 0.25를 넘는 과적합 만들어 보기',chk:function(st,r){return r.over;}},
    {t:'조건 바꾸기: 잡음 많은 데이터에서도 시험 오차 0.2 이하 달성 (두 데이터 모두 통과)',chk:function(st,r,h){return !!(h['n0.1']&&h['n0.35']);}}]};

/* ④ 양자 실험실 (13장: 보른 규칙과 샷 수) */
var SAMPLE={A:30,B:60};
function qrun(sample,N){var th=SAMPLE[sample]*Math.PI/180,p0=Math.pow(Math.cos(th),2),r=seeded(N*7919+(sample==='A'?17:29)),n0=0;for(var i=0;i<N;i++)if(r()<p0)n0++;var est=Math.acos(Math.sqrt(n0/N))*180/Math.PI;return {n0:n0,p0:p0,est:est,err:Math.abs(est-SAMPLE[sample])};}
SC.quantum={title:'양자 실험실',ch:'13_quantum_grand_map.html',chn:'13장 양자역학과 통합 지도',
  st:{sample:'A',N:50},
  intro:'고객이 보낸 큐비트 시료의 <b>상태 각도 θ</b>를 측정으로 추정해 보고해요. 결과 0의 비율 = cos²θ(보른 규칙)를 써서 θ̂ = arccos(√비율)로 추정해요. 시료(초록)는 고객이 정하고, 여러분은 <b>측정 횟수(샷)</b>(파랑)를 정해요. 샷 하나에 100원, 보고 기준: 오차 2° 이하.',
  controls:function(st){return grp('환경 · 고객 시료','env',btns('sample',[['A','시료 A'],['B','시료 B']],st.sample))+grp('내 결정','dec',rng('N','측정 횟수 (샷)',10,3000,10,st.N));},
  calc:function(st){var N=+st.N,q=qrun(st.sample,N);return {q:q,N:N,ok:q.err<=2,cost:N*100};},
  scores:function(r,st){return kpi('a',r.q.est.toFixed(2)+'°','추정 각도 θ̂')+kpi(r.ok?'g':'r',r.q.err.toFixed(2)+'°','실제와의 오차 (기준 2°)')+kpi(r.ok?'g':'r',r.ok?'보고 가능':'재측정','판정')+kpi('m',(r.cost/10000).toFixed(1)+'만 원','측정 비용');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,240,'측정 결과 막대');var N=r.N,n0=r.q.n0;E('rect',{x:30,y:60,width:n0/N*260,height:30,fill:C.g,rx:3},s);E('rect',{x:30,y:120,width:(N-n0)/N*260,height:30,fill:C.m,rx:3},s);
    tx(s,30,52,'결과 0: '+n0+'번 ('+(n0/N).toFixed(3)+')',{'font-size':12,fill:C.g,'font-weight':700});tx(s,30,112,'결과 1: '+(N-n0)+'번 ('+((N-n0)/N).toFixed(3)+')',{'font-size':12,fill:C.m,'font-weight':700});
    tx(s,30,190,'θ̂ = arccos(√'+(n0/N).toFixed(3)+') = '+r.q.est.toFixed(2)+'°',{'font-size':13,'font-weight':700});
    var s2=svg(g2,320,240,'샷 수에 따른 추정 오차');var ns=[],es=[];for(var k=0;k<=60;k++){var n=10+Math.round(k*50);ns.push(n);es.push(Math.min(qrun(st.sample,n).err,12));}function GX(n){return 30+(n-10)/3000*270;}function GY(e){return 210-e/12*180;}
    poly(s2,ns,es,GX,GY,C.a,1.5);E('line',{x1:30,y1:GY(2),x2:300,y2:GY(2),stroke:C.r,'stroke-dasharray':'5 3'},s2);E('circle',{cx:GX(N),cy:GY(Math.min(r.q.err,12)),r:6,fill:r.ok?C.g:C.r},s2);tx(s2,30,16,'추정 오차(°) — 샷이 늘수록 줄지만 들쭉날쭉',{'font-size':11,fill:C.mu});tx(s2,32,GY(2)-6,'기준 2°',{fill:C.r,'font-size':11});},
  talk:function(r,st){return [['doc',r.ok?'judge':'think',r.ok?'오차 2° 안이에요. 보고하세요.':'오차가 커서 보고할 수 없어요. 샷 수가 충분한가요?'],
    ['asst','report','0이 '+r.q.n0+'번, 1이 '+(r.N-r.q.n0)+'번. 추정 각도 '+r.q.est.toFixed(2)+'°예요.'],
    ['fly','magnify',r.N<=30?'샷 '+r.N+'번이면 비율이 크게 흔들려. 확률은 정확해도 표본은 아니야.':'샷을 늘려도 오차가 매번 단조롭게 줄지는 않아. 오른쪽 그래프를 봐.'],
    ['robo','calc',r.N<100?'몇 번만 재도 확률은 확률이죠! 비용 아끼기!':'3000번이면 완벽! 비용은 신경 안 써요!']];},
  track:function(st,r,h){if(r.ok)h[st.sample]=1;},
  missions:[{t:'최적 찾기: 시료 A에서 오차 2° 이하를 샷 1000번 이하로 달성하기',chk:function(st,r){return st.sample==='A'&&r.ok&&r.N<=1000;}},
    {t:'함정 관찰: 샷 30번 이하로 재서 오차가 5°를 넘는 것 보기',chk:function(st,r){return r.N<=30&&r.q.err>5;}},
    {t:'조건 바꾸기: 시료 A와 시료 B 모두에서 오차 2° 이하 보고하기',chk:function(st,r,h){return !!(h.A&&h.B);}}]};

var ORDER=['sensor','bridge','recommend','quantum'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>미션</h3><ol class="missions"></ol><p class="note">배운 곳 다시 보기 → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(touched[cur]&&S.track)S.track(st,r,hist[cur]);
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">통과 ✓</b> ':'<span class="note">도전 중</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'sensor');
})();
