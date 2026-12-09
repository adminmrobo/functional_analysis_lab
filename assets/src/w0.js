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
