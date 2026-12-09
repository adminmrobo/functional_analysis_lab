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

