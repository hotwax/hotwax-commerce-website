(function(){
 var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,
  START=280,HOLD_IN=180,HOLD_X=280,LEAD=140;
 function bez(x1,y1,x2,y2){return function(x){var t=x;for(var i=0;i<8;i++){var cx=3*x1*t*(1-t)*(1-t)+3*x2*t*t*(1-t)+t*t*t-x,d=3*x1*(1-t)*(1-t)+6*(x2-x1)*t*(1-t)+3*(1-x2)*t*t;if(Math.abs(cx)<1e-5||!d)break;t-=cx/d}t=Math.max(0,Math.min(1,t));return 3*y1*t*(1-t)*(1-t)+3*y2*t*t*(1-t)+t*t*t}}
 var ease=bez(.22,.61,.36,1);
 /* one short line in each gap between two cards; nothing is drawn behind a card */
 function geom(p){
  var g=p.querySelector('.fl-grid'),svg=p.querySelector('.fl-svg');if(!g||!g.offsetWidth)return null;
  g.classList.add('fl-measure');
  var gr=g.getBoundingClientRect(),stack=matchMedia('(max-width:991px)').matches;
  function R(e){var r=e.getBoundingClientRect();return {l:r.left-gr.left,r:r.right-gr.left,t:r.top-gr.top,b:r.bottom-gr.top,cx:(r.left+r.right)/2-gr.left,cy:(r.top+r.bottom)/2-gr.top}}
  var route=g.querySelector('.fl-route'),cards=[route],ds=[],prev=R(route),prevKind='route';
  [].slice.call(g.querySelectorAll('.fl-col')).forEach(function(c){
   ['a','b'].forEach(function(k){var el=c.querySelector('[data-k="'+k+'"]'),r=R(el);cards.push(el);
    if(prevKind==='b'&&!stack){var x0=prev.r,y0=prev.cy,x1=r.l,y1=r.cy,mx=(x0+x1)/2,sg=y1<y0?-1:1,rr=Math.min(12,(x1-x0)/2,Math.abs(y1-y0)/2);
     ds.push('M'+x0+' '+y0+'H'+(mx-rr)+'A'+rr+' '+rr+' 0 0 '+(sg>0?1:0)+' '+mx+' '+(y0+sg*rr)+'V'+(y1-sg*rr)+'A'+rr+' '+rr+' 0 0 '+(sg>0?0:1)+' '+(mx+rr)+' '+y1+'H'+x1)}
    else ds.push('M'+r.cx+' '+prev.b+'V'+r.t);
    prev=r;prevKind=k})});
  g.classList.remove('fl-measure');
  while(svg.firstChild)svg.removeChild(svg.firstChild);ds.forEach(function(d){var NS='http://www.w3.org/2000/svg',pa=document.createElementNS(NS,'path'),ci=document.createElementNS(NS,'circle');pa.setAttribute('class','fl-track');pa.setAttribute('d',d);ci.setAttribute('class','fl-end');ci.setAttribute('r','4.5');svg.appendChild(pa);svg.appendChild(ci)});
  /* each line has a red end: it rides the tip and stops whole, just before the next card */
  var segs=[].slice.call(svg.querySelectorAll('path')).map(function(el){var L=el.getTotalLength();el.style.strokeDasharray=L+' '+L;return {el:el,L:L,dot:el.nextSibling}});
  /* timeline: line k draws, then card k+1 fades in; a short beat inside a rule, a longer one between rules */
  var rv=[0],t=START;
  segs.forEach(function(sg,k){sg.t=t;sg.dur=Math.round(300+Math.min(sg.L,300)*.9);t+=sg.dur;rv.push(t);t+=(k%2===1)?HOLD_X:HOLD_IN});
  return {segs:segs,cards:cards,rv:rv,w:g.offsetWidth,h:g.offsetHeight};
 }
 function draw(sg,k){sg.el.style.strokeDashoffset=sg.L*(1-k);
  if(k<=0){sg.dot.style.opacity=0;return}
  var pt=sg.el.getPointAtLength(Math.min(sg.L-5.5,Math.max(5.5,sg.L*k)));
  sg.dot.setAttribute('cx',pt.x);sg.dot.setAttribute('cy',pt.y);sg.dot.style.opacity=1}
 document.querySelectorAll('.routing-flow-tabs .fl').forEach(function(fl){
  if(fl.dataset.ready)return;fl.dataset.ready='1';
  var raf=0,io=null,tabs=[].slice.call(fl.querySelectorAll('[role="tab"]')),played=false,G=null,t0=0,n=0;
  function cur(){return fl.querySelector('.fl-panel:not([hidden])')}
  function final(){cancelAnimationFrame(raf);G=geom(cur());if(!G)return;G.segs.forEach(function(sg){draw(sg,1)});G.cards.forEach(function(c){c.classList.add('is-on')})}
  function step(ts){if(!t0)t0=ts;var e=ts-t0,last=G.segs[G.segs.length-1];
   G.segs.forEach(function(sg){draw(sg,e<=sg.t?0:e>=sg.t+sg.dur?1:ease((e-sg.t)/sg.dur))});
   while(n<G.cards.length&&G.rv[n]-(n?LEAD:0)<=e){G.cards[n].classList.add('is-on');n++}
   if(n<G.cards.length||(last&&e<last.t+last.dur))raf=requestAnimationFrame(step);else raf=0}
  function play(){
   cancelAnimationFrame(raf);raf=0;var p=cur();played=true;if(io)io.disconnect();
   if(reduce){fl.classList.remove('is-anim');final();return}
   fl.classList.add('is-anim');p.querySelectorAll('[data-r]').forEach(function(c){c.classList.remove('is-on')});
   G=geom(p);if(!G)return;G.segs.forEach(function(sg){draw(sg,0)});t0=0;n=0;raf=requestAnimationFrame(step);
  }
  function pick(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});play()}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t)});
   t.addEventListener('keydown',function(e){var k=e.key,j=k==='ArrowRight'?i+1:k==='ArrowLeft'?i-1:k==='Home'?0:k==='End'?tabs.length-1:-2;if(j===-2)return;e.preventDefault();j=(j+tabs.length)%tabs.length;tabs[j].focus();pick(tabs[j])})});
  if(!reduce)fl.classList.add('is-anim');
  if(reduce)final();else{G=geom(cur());if(G)G.segs.forEach(function(sg){draw(sg,0)})}
  io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!played)play()})},{rootMargin:'0px 0px -35% 0px',threshold:0});io.observe(fl);
  var rt,frame=fl.querySelector('.fl-frame');
  function refit(){var p=cur(),g=p&&p.querySelector('.fl-grid');if(!g||(G&&G.w===g.offsetWidth&&G.h===g.offsetHeight))return;
   if(raf){G=geom(p);return}if(played||reduce)final();else{G=geom(p);if(G)G.segs.forEach(function(sg){draw(sg,0)})}}
  if(window.ResizeObserver)new ResizeObserver(function(){clearTimeout(rt);rt=setTimeout(refit,150)}).observe(frame);
  else addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(refit,150)});
 });
})();
