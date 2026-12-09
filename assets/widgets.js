/* 위젯 모음 0: 공용 도우미 + 카드 */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'설명 그림'});s.style.maxWidth=w+'px';el.appendChild(s);return s;}
function ctrl(el){return H('div','ctrl',null,el);}
function btn(par,label,on,pressed){var b=H('button','bt',label,par);b.type='button';if(pressed!=null)b.setAttribute('aria-pressed',pressed?'true':'false');b.onclick=function(){on(b);};return b;}
function radio(par,label,opts,cur,on){H('span','glabel',label,par);var bs=opts.map(function(o){return btn(par,o[1],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);},o[0]===cur);});return bs;}
function slider(par,label,min,max,step,val,on){H('span','glabel',label,par);var r=H('input',null,null,par);r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.setAttribute('aria-label',label);var v=H('span','val','',par);function u(){v.textContent=on(+r.value)||'';}r.oninput=u;Promise.resolve().then(u);return r;}
function out(el){var o=H('div','insight',null,el);o.setAttribute('aria-live','polite');return o;}
function tx(s,x,y,t,at){var e=E('text',Object.assign({x:x,y:y,'font-size':13,fill:'#16212b','font-family':'inherit'},at||{}),s);e.textContent=t;return e;}
function setName(n){return '{'+n.join(', ')+'}';}
function subsets(n){var a=[];for(var m=0;m<(1<<n);m++)a.push(m);return a;}
function lab(m,n,names){var r=[];for(var i=0;i<n;i++)if(m>>i&1)r.push(names[i]);return r.length?setName(r):'∅';}
function isTop(T,n){var full=(1<<n)-1,S={};T.forEach(function(m){S[m]=1;});var r1=S[0]&&S[full];var r2=true,r3=true,b2=null,b3=null;
  T.forEach(function(a){T.forEach(function(b){if(!S[a|b]){r2=false;b2=b2||[a,b];}if(!S[a&b]){r3=false;b3=b3||[a,b];}});});return {r1:!!r1,r2:r2,r3:r3,b2:b2,b3:b3};}
window.WU={E:E,H:H,svg:svg,ctrl:ctrl,btn:btn,radio:radio,slider:slider,out:out,tx:tx,isTop:isTop,lab:lab,subsets:subsets};
var C={g:'#13733a',m:'#9b3fb5',r:'#c9302c',a:'#a35c00',b:'#1e55c8',k:'#16212b',mu:'#5b6874',rule:'#d5dbe2',acc:'#2d5a86'};
window.WC=C;

W.cards=function(el,o){
  var c=ctrl(el),box=H('div','insight',null,el),bs;box.setAttribute('aria-live','polite');
  bs=o.cards.map(function(cd,i){return btn(c,cd[0],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});box.innerHTML=cd[1];},i===0);});
  box.innerHTML=o.cards[0][1];
};
})();

/* 위젯 모음 1: 오리엔테이션 · 01장 (노름 · Lᵖ · 완비성) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx;
function f3(v){return (Math.round(v*1000)/1000).toString();}
function pnorm(v,p){if(p===Infinity)return Math.max.apply(null,v.map(Math.abs));var s=0;v.forEach(function(x){s+=Math.pow(Math.abs(x),p);});return Math.pow(s,1/p);}
window.FA={pnorm:pnorm,f3:f3};

/* 00 · 숫자 묶음 → 함수: 함수 값 n개를 뽑으면 n차원 점 하나 */
W.sample=function(el,o){
  var s=svg(el,640,260,'함수 곡선과 그 위에서 뽑은 n개의 값'),n=o.n||3;
  function f(x){return 0.55*Math.sin(2*Math.PI*x)+0.3*Math.sin(6*Math.PI*x+0.6);}
  var c=ctrl(el);slider(c,'뽑는 값의 수 n',2,160,1,n,function(v){n=v;draw();return v+'개';});
  var ou=out(el);
  function X(x){return 40+x*560;}function Y(y){return 130-y*120;}
  function draw(){s.innerHTML='';
    E('line',{x1:30,y1:Y(0),x2:620,y2:Y(0),stroke:C.rule,'stroke-width':1.5},s);
    var d='';for(var i=0;i<=300;i++){var x=i/300;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1);}
    E('path',{d:d,fill:'none',stroke:C.acc,'stroke-width':n>40?3:1.5,opacity:n>40?1:.45},s);
    var vals=[],bw=Math.max(1,Math.min(26,400/n));
    for(var k=0;k<n;k++){var x=(k+0.5)/n,y=f(x);vals.push(y);
      E('rect',{x:X(x)-bw/2,y:Math.min(Y(y),Y(0)),width:bw,height:Math.abs(Y(y)-Y(0)),fill:y>=0?C.a:C.m,opacity:.55},s);
      if(n<=40)E('circle',{cx:X(x),cy:Y(y),r:4,fill:'#fff',stroke:y>=0?C.a:C.m,'stroke-width':2},s);}
    tx(s,40,248,n<=40?'막대 하나 = 좌표 하나. 막대 '+n+'개 = '+n+'차원 공간의 점 하나':'막대가 촘촘해지면 막대 묶음이 곡선 자체가 돼요',{fill:C.mu,'font-size':13});
    var show=vals.slice(0,Math.min(n,6)).map(function(v){return v.toFixed(2);}).join(', ')+(n>6?', …':'');
    ou.innerHTML='<p>이 함수를 <b>숫자 '+n+'개 묶음</b> ('+show+')로 적었어요. '+(n<=3?'숫자 '+n+'개면 '+(n===2?'평면':'공간')+'의 점 하나예요. 좌표 첫걸음에서 본 바로 그 점입니다.':n<=40?'숫자 '+n+'개 묶음도 「'+n+'차원 공간」의 점 하나예요. 그림으로는 못 그려도 계산은 똑같아요.':'n을 끝없이 키우면 묶음이 곡선 전체가 돼요. 그래서 <b class="g">함수 하나 = 무한 차원 공간의 점 하나</b>로 봅니다.')+'</p>';}
  draw();
};

/* 01-1 · 노름 공: 길이 1인 점들의 모양 */
var PS=[0.5,0.75,1,1.5,2,3,4,8,Infinity];
W.normball=function(el,o){
  var s=svg(el,640,330,'p 노름에서 길이가 1인 점들의 모양'),k=PS.indexOf(o.p||2);if(k<0)k=4;
  var c=ctrl(el);slider(c,'p 값',0,PS.length-1,1,k,function(v){k=v;draw();var p=PS[k];return p===Infinity?'∞ (체비쇼프)':p===1?'1 (맨해튼)':p===2?'2 (유클리드)':String(p);});
  var ou=out(el);var cx=165,cy=165,S=110;
  function ball(p){var d='';for(var i=0;i<=360;i++){var t=i/360*2*Math.PI,u=[Math.cos(t),Math.sin(t)],r=1/pnorm(u,p);d+=(i?'L':'M')+(cx+S*r*u[0]).toFixed(1)+' '+(cy-S*r*u[1]).toFixed(1);}return d+'Z';}
  function draw(){s.innerHTML='';var p=PS[k];
    E('line',{x1:cx-150,y1:cy,x2:cx+150,y2:cy,stroke:C.rule},s);E('line',{x1:cx,y1:cy-150,x2:cx,y2:cy+150,stroke:C.rule},s);
    [1,2,Infinity].forEach(function(q){E('path',{d:ball(q),fill:'none',stroke:C.mu,'stroke-dasharray':'3 4',opacity:.5},s);});
    var bad=p<1;E('path',{d:ball(p),fill:bad?'rgba(201,48,44,.10)':'rgba(45,90,134,.12)',stroke:bad?C.r:C.acc,'stroke-width':3},s);
    tx(s,cx+S+6,cy-6,'1',{fill:C.mu});tx(s,cx+4,cy-S-6,'1',{fill:C.mu});
    tx(s,20,318,'점선: p = 1(마름모) · 2(원) · ∞(네모)',{fill:C.mu,'font-size':12});
    // 오른쪽 표: (8,5,3)
    var d=[8,5,3],x0=350;tx(s,x0,40,'차이 화살표 d = (8, 5, 3)을 재면',{'font-weight':700});
    var rows=[[1,'p = 1'],[2,'p = 2'],[3,'p = 3'],[Infinity,'p = ∞']];
    rows.forEach(function(r,i){var v=pnorm(d,r[0]),y=78+i*40,w=v*11;E('rect',{x:x0+60,y:y-14,width:w,height:18,fill:r[0]===p?C.acc:C.rule,rx:3},s);tx(s,x0,y,r[1],{fill:C.mu});tx(s,x0+66+w,y,f3(v),{'font-weight':r[0]===p?700:400});});
    var vy=78+4*40;E('rect',{x:x0-6,y:vy-16,width:286,height:26,fill:p===Infinity?'#fff':C.panel||'#f6f8fa',stroke:C.rule,rx:4},s);
    tx(s,x0,vy+2,'지금 p로 재면: '+(bad?'노름이 아니에요':f3(pnorm(d,p))),{'font-weight':700,fill:bad?C.r:C.k});
    if(bad){var a=[1,0],b=[0,1],ab=[1,1];var na=pnorm(a,p),nb=pnorm(b,p),nab=pnorm(ab,p);
      ou.innerHTML='<p class="r"><b>p = '+p+'</b>: 모양이 안으로 오목해졌어요. x = (1, 0), y = (0, 1)이면 ‖x‖ = '+f3(na)+', ‖y‖ = '+f3(nb)+'인데 ‖x + y‖ = '+f3(nab)+' &gt; '+f3(na+nb)+'. 삼각부등식이 깨지니 <b>노름이 아니에요</b>.</p>';}
    else ou.innerHTML='<p>p = '+(p===Infinity?'∞':p)+': 볼록한 모양이에요(어디서 어디로 곧게 이어도 안쪽). 볼록하면 삼각부등식이 지켜져요. (8, 5, 3)의 길이는 <b>'+f3(pnorm(d,p))+'</b>'+(p>=4?' — p가 커질수록 가장 큰 차이 8에 다가가요.':'.')+'</p>';}
  draw();
};

/* 01-2 · 함수의 세 자 */
W.funcnorm=function(el,o){
  var st={mode:o.mode||'spike',h:o.h||10,w:o.w||0.01,samp:false,n:10};
  var s=svg(el,640,300,'함수 그래프와 세 가지 노름 막대');
  var c=ctrl(el);radio(c,'함수:',[['line','직선 f(x) = x'],['spike','뾰족 봉우리']],st.mode,function(v){st.mode=v;draw();});
  var c2=ctrl(el);slider(c2,'봉우리 높이',1,20,1,st.h,function(v){st.h=v;draw();return v;});slider(c2,'봉우리 폭',0.005,0.2,0.005,st.w,function(v){st.w=v;draw();return v.toFixed(3);});
  var c3=ctrl(el);btn(c3,'점 n개로 재기 (끄기/켜기)',function(b){st.samp=!st.samp;b.setAttribute('aria-pressed',st.samp?'true':'false');draw();},false);
  slider(c3,'n',4,400,1,st.n,function(v){st.n=v;draw();return v+'개';});
  var ou=out(el);
  function f(x){return st.mode==='line'?x:(Math.abs(x-0.5)<st.w/2?st.h:0);}
  function exact(){if(st.mode==='line')return [0.5,Math.sqrt(1/3),1];return [st.h*st.w,st.h*Math.sqrt(st.w),st.h];}
  function sampled(){var n=st.n,a1=0,a2=0,mx=0;for(var i=0;i<n;i++){var v=Math.abs(f((i+0.5)/n));a1+=v/n;a2+=v*v/n;mx=Math.max(mx,v);}return [a1,Math.sqrt(a2),mx];}
  function draw(){s.innerHTML='';var top=st.mode==='line'?1:st.h;
    function X(x){return 30+x*300;}function Y(y){return 250-y/top*200;}
    E('line',{x1:25,y1:250,x2:340,y2:250,stroke:C.mu},s);E('line',{x1:30,y1:255,x2:30,y2:40,stroke:C.mu},s);
    tx(s,26,268,'0',{fill:C.mu,'font-size':11});tx(s,326,268,'1',{fill:C.mu,'font-size':11});tx(s,2,Y(top)+4,String(top),{fill:C.mu,'font-size':11});
    if(st.mode==='line'){E('path',{d:'M'+X(0)+' '+Y(0)+'L'+X(1)+' '+Y(1)+'L'+X(1)+' '+Y(0)+'Z',fill:'rgba(45,90,134,.15)'},s);E('line',{x1:X(0),y1:Y(0),x2:X(1),y2:Y(1),stroke:C.acc,'stroke-width':3},s);}
    else{var w=Math.max(1.5,st.w*300);E('rect',{x:X(0.5)-w/2,y:Y(st.h),width:w,height:Y(0)-Y(st.h),fill:'rgba(45,90,134,.25)',stroke:C.acc,'stroke-width':2},s);E('line',{x1:X(0),y1:Y(0),x2:X(1),y2:Y(0),stroke:C.acc,'stroke-width':3},s);}
    if(st.samp){for(var i=0;i<st.n;i++){var x=(i+0.5)/st.n;E('circle',{cx:X(x),cy:Y(f(x)),r:st.n>80?1.5:3,fill:C.a},s);}}
    var ex=exact(),sm=st.samp?sampled():null,names=['넓이 자 ‖f‖₁','제곱 자 ‖f‖₂','꼭대기 자 ‖f‖∞'],cols=[C.g,C.b,C.r];
    function L(v){return Math.max(2,(Math.log10(Math.max(v,0.001))+3)/(Math.log10(25)+3)*190);}
    tx(s,370,40,'세 자로 잰 크기 (막대는 로그 눈금)',{'font-weight':700,'font-size':13});
    names.forEach(function(nm,i){var y=82+i*68;tx(s,370,y-10,nm,{fill:C.mu,'font-size':12});E('rect',{x:370,y:y,width:L(ex[i]),height:16,fill:cols[i],rx:3},s);tx(s,376+L(ex[i]),y+13,f3(ex[i]),{'font-weight':700});
      if(sm){E('rect',{x:370,y:y+20,width:L(sm[i]),height:8,fill:C.a,rx:2},s);tx(s,376+L(sm[i]),y+28,'점 '+st.n+'개: '+f3(sm[i]),{fill:C.a,'font-size':11});}});
    var ratio=ex[2]/ex[0];
    ou.innerHTML='<p>'+(st.mode==='line'?'직선 f(x) = x: 넓이 자 0.5, 제곱 자 0.577, 꼭대기 자 1. 세 자가 비슷한 크기라 판정이 크게 다르지 않아요.':'봉우리(높이 '+st.h+', 폭 '+st.w.toFixed(3)+'): 넓이 자 <b>'+f3(ex[0])+'</b>, 꼭대기 자 <b>'+f3(ex[2])+'</b> → 같은 함수가 <b class="r">'+f3(ratio)+'배</b> 차이로 보여요.')+'</p>'+
      (sm?'<p class="a">점 '+st.n+'개로 잰 값(주황)은 1단계의 화살표 자에 폭 1/n을 곱한 것이에요. '+(st.mode==='spike'&&sm[2]===0?'점이 봉우리를 하나도 못 밟았어요! n을 키워 보세요.':'n을 키우면 넓이로 잰 값에 다가가요.')+'</p>':'');}
  draw();
};

/* 01-3 · 구멍 찾기: 유리수 · 실수 · 함수 세계 */
var RT=[1,1.4,1.41,1.414,1.4142,1.41421,1.414213,1.4142135];
W.cauchy=function(el,o){
  var st={world:o.world||'Q',k:1,n:2};
  var s=svg(el,640,290,'수열이 다가가는 도착 자리');
  var c=ctrl(el);radio(c,'세계:',[['Q','유리수 세계'],['R','실수 세계'],['F','함수 세계 (넓이 자)']],st.world,function(v){st.world=v;draw();});
  var c2=ctrl(el);var bn=btn(c2,'다음 항 →',function(){if(st.world==='F')st.n=Math.min(256,st.n*2);else st.k=Math.min(RT.length,st.k+1);draw();});btn(c2,'처음부터',function(){st.k=1;st.n=2;draw();});
  var ou=out(el);
  function draw(){s.innerHTML='';if(st.world==='F')return drawF();
    var r2=Math.SQRT2,lo=0.9,hi=1.6;function X(v){return 40+(v-lo)/(hi-lo)*560;}
    E('line',{x1:30,y1:70,x2:610,y2:70,stroke:C.mu,'stroke-width':2},s);[1,1.2,1.4,1.6].forEach(function(v){E('line',{x1:X(v),y1:64,x2:X(v),y2:76,stroke:C.mu},s);tx(s,X(v),94,v.toFixed(1),{'text-anchor':'middle',fill:C.mu,'font-size':12});});
    for(var i=0;i<st.k;i++)E('circle',{cx:X(RT[i]),cy:70,r:5,fill:C.b,opacity:0.35+0.65*(i+1)/st.k},s);
    var hole=st.world==='Q';
    // 확대 창
    var cur=RT[st.k-1],span=Math.max(2e-7,Math.abs(r2-cur)*3.2),zl=r2-span,zh=r2+span;function Z(v){return 60+(v-zl)/(zh-zl)*520;}
    E('rect',{x:40,y:130,width:560,height:110,fill:'#f6f8fa',stroke:C.rule,rx:8},s);tx(s,52,150,'도착 자리 확대 (폭 '+(2*span).toPrecision(2)+')',{fill:C.mu,'font-size':12});
    E('line',{x1:60,y1:195,x2:580,y2:195,stroke:C.mu,'stroke-width':2},s);
    for(var j=0;j<st.k;j++){var v=RT[j];if(v>=zl&&v<=zh)E('circle',{cx:Z(v),cy:195,r:6,fill:C.b},s);}
    E('circle',{cx:Z(r2),cy:195,r:9,fill:hole?'#fff':C.g,stroke:hole?C.r:C.g,'stroke-width':3,'stroke-dasharray':hole?'3 2':''},s);
    tx(s,Z(r2),228,hole?'빈자리: √2는 분수가 아니에요':'√2 = 1.41421356… (채워져 있음)',{'text-anchor':'middle',fill:hole?C.r:C.g,'font-size':12,'font-weight':700});
    var gaps=[];for(var g=1;g<st.k;g++)gaps.push(f3g(RT[g]-RT[g-1]));
    tx(s,40,275,'이웃 항 간격: '+(gaps.length?gaps.join(' → '):'(다음 항을 눌러 보세요)'),{fill:C.k,'font-size':13});
    ou.innerHTML='<p>지금 '+st.k+'번째 항 <b>'+cur+'</b>, 제곱하면 '+(cur*cur).toFixed(8).replace(/0+$/,'')+'. '+(hole?'간격은 계속 줄지만(코시 수열) 도착 자리가 비어 있어요. <b class="r">유리수 세계는 구멍이 있어요(완비가 아님).</b>':'같은 줄이 이번엔 √2에 도착해요. <b class="g">실수 세계는 구멍이 없어요(완비).</b>')+'</p>';}
  function f3g(v){return v<0.001?v.toExponential(0).replace('e-','×10⁻').replace(/⁻(\d)/,function(m,d){return '⁻'+'⁰¹²³⁴⁵⁶⁷⁸⁹'[d];}):String(Math.round(v*10000)/10000);}
  function drawF(){var n=st.n;function X(x){return 50+x*260;}function Y(y){return 230-y*170;}
    function ramp(x,m){return Math.max(0,Math.min(1,m*(x-0.5)+0.5));}
    E('line',{x1:45,y1:230,x2:320,y2:230,stroke:C.mu},s);E('line',{x1:50,y1:235,x2:50,y2:45,stroke:C.mu},s);
    E('path',{d:'M'+X(0)+' '+Y(0)+'L'+X(0.5)+' '+Y(0)+'M'+X(0.5)+' '+Y(1)+'L'+X(1)+' '+Y(1),stroke:C.r,'stroke-width':3,'stroke-dasharray':'6 4',fill:'none'},s);
    E('circle',{cx:X(0.5),cy:Y(0),r:4,fill:'#fff',stroke:C.r,'stroke-width':2},s);
    [n/2,n].forEach(function(m,i){var d='';for(var t=0;t<=200;t++){var x=t/200;d+=(t?'L':'M')+X(x).toFixed(1)+' '+Y(ramp(x,m)).toFixed(1);}E('path',{d:d,fill:'none',stroke:i?C.b:C.acc,'stroke-width':i?3:2,opacity:i?1:.45},s);});
    tx(s,50,30,'파랑: 경사로 함수 fₙ (기울기 '+n+') · 빨강 점선: 끊어진 계단',{'font-size':12,fill:C.mu});
    var dl1=1/(4*n),dmax=0.5,dnn=1/(4*(n/2))-1/(4*n);
    var x0=350;tx(s,x0,80,'넓이 자로 잰 간격',{'font-weight':700});tx(s,x0,104,'‖fₙ − fₙ/₂‖₁ = '+f3(dnn),{fill:C.b});tx(s,x0,128,'‖fₙ − 계단‖₁ = 1/(4n) = '+f3(dl1),{fill:C.b});
    tx(s,x0,170,'꼭대기 자로 잰 간격',{'font-weight':700});tx(s,x0,194,'‖fₙ − 계단‖∞ = 0.5 (안 줄어듦)',{fill:C.r});
    ou.innerHTML='<p>경사로가 가팔라질수록 넓이 자로는 서로 다가붙어요(간격 '+f3(dnn)+'). 그런데 도착하는 곳은 <b class="r">끊어진 계단 함수</b> — 연속함수만 모은 세계에는 없는 점이에요. 넓이 자를 쓰려면 계단 함수까지 담은 L¹ 공간(구멍을 채운 공간)이 필요합니다.</p>';}
  draw();
};

/* 01 대결 · 가까운 순서는 자를 바꿔도 같을까 */
var PA=[3,3],PB=[4,0];
W.rankcmp=function(el,o){
  var s=svg(el,640,300,'원점에서 가게 A와 B까지의 거리를 세 자로 비교'),p=1;
  var c=ctrl(el);radio(c,'자:',[[1,'맨해튼 p = 1'],[2,'유클리드 p = 2'],[Infinity,'체비쇼프 p = ∞']],1,function(v){p=v;draw();});
  var ou=out(el);var cx=60,cy=250,S=45;
  function lev(r,col){var d='';for(var i=0;i<=360;i++){var t=i/360*2*Math.PI,u=[Math.cos(t),Math.sin(t)],k=r/pnorm(u,p);if(u[0]<-0.01||u[1]<-0.01)continue;d+=(d?'L':'M')+(cx+S*k*u[0]).toFixed(1)+' '+(cy-S*k*u[1]).toFixed(1);}E('path',{d:d,fill:'none',stroke:col,'stroke-width':2,'stroke-dasharray':'5 4'},s);}
  function draw(){s.innerHTML='';for(var g=0;g<=5;g++){E('line',{x1:cx+g*S,y1:cy,x2:cx+g*S,y2:cy-5*S,stroke:C.rule},s);E('line',{x1:cx,y1:cy-g*S,x2:cx+5*S,y2:cy-g*S,stroke:C.rule},s);}
    var a=pnorm(PA,p),b=pnorm(PB,p);lev(a,C.m);lev(b,C.a);
    E('circle',{cx:cx,cy:cy,r:6,fill:C.k},s);tx(s,cx-12,cy+20,'O',{});
    E('circle',{cx:cx+3*S,cy:cy-3*S,r:8,fill:C.m},s);tx(s,cx+3*S+10,cy-3*S-8,'A (3, 3)',{fill:C.m,'font-weight':700});
    E('circle',{cx:cx+4*S,cy:cy,r:8,fill:C.a},s);tx(s,cx+4*S-10,cy-14,'B (4, 0)',{fill:C.a,'font-weight':700});
    var x0=330;tx(s,x0,40,'원점에서 잰 거리',{'font-weight':700});
    [[1,'p = 1'],[2,'p = 2'],[Infinity,'p = ∞']].forEach(function(r,i){var A=pnorm(PA,r[0]),B=pnorm(PB,r[0]),y=80+i*52,win=A<B?'A가 더 가까움':A>B?'B가 더 가까움':'같음';
      tx(s,x0,y,r[1]+':  A '+f3(A)+'  ·  B '+f3(B),{'font-weight':r[0]===p?700:400});tx(s,x0,y+20,win,{fill:A<B?C.m:C.a,'font-size':12});});
    ou.innerHTML='<p>점선은 원점에서 A·B와 「같은 거리」인 점들이에요. 지금 자(p = '+(p===Infinity?'∞':p)+')로는 A '+f3(a)+', B '+f3(b)+' → <b>'+(a<b?'A':'B')+'가 더 가까워요</b>.</p>';}
  draw();
};
DUELS.rank=function(){var r=[1,2,Infinity].map(function(p){return [pnorm(PA,p),pnorm(PB,p)];});var flip=(r[0][0]<r[0][1])!==(r[2][0]<r[2][1]);
  return {fly:flip,robo:!flip,report:'A (3, 3)과 B (4, 0)을 세 자로 재 보니 p = 1: A '+f3(r[0][0])+' · B '+f3(r[0][1])+' (B가 가까움), p = 2: A '+f3(r[1][0])+' · B '+f3(r[1][1])+' (B가 가까움), p = ∞: A '+f3(r[2][0])+' · B '+f3(r[2][1])+' → <b>A가 가까움</b>. 순서가 뒤집혔어요.'};};
})();

