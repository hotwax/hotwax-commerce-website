(function () {
  function init(root) {
 var demo=root.querySelector('[data-demo]'),C=[].map.call(root.querySelectorAll('[data-notes] li'),function(li){return[li.querySelector('b').textContent,li.querySelector('span').textContent]});if(!demo||C.length<4)return;
 var app=demo.querySelector('[data-app]'),main=app.querySelector('.ora-main'),call=app.querySelector('[data-callout]'),note=demo.querySelector('[data-note]');
 var bars=demo.querySelectorAll('.sd-tab__bar i'),steps=demo.querySelectorAll('.sd-step'),btn=demo.querySelector('[data-pause]');
 if(root.dataset.ready)return;root.dataset.ready='1';
 var mq=matchMedia('(max-width:640px)'),cam=mq.matches,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var win=demo.querySelector('.sd-window'),cur={x:0,y:0,s:1};
 var ST={s1:{route:'std',shift:0,rule:0,t:'sched'},s2:{route:'sd',shift:0,rule:0,t:'sd'},s3:{route:'sd',shift:1,rule:1,t:'next'}};
 function q(t){return app.querySelector('[data-t="'+t+'"]')}
 function zoom(){return Math.min(1,(win.clientWidth-16)/340)}
 function aim(t,instant){if(!cam||!t)return;var s=zoom(),cw=win.clientWidth,ch=win.clientHeight,a=app.getBoundingClientRect(),r=t.getBoundingClientRect();
  var tx=(r.left-a.left)/cur.s,ty=(r.top-a.top)/cur.s,tw=r.width/cur.s,th=r.height/cur.s;
  var x=Math.min(0,Math.max(cw-app.offsetWidth*s,cw/2-(tx+tw/2)*s)),y=Math.min(0,Math.max(ch-app.offsetHeight*s,ch/2-(ty+th/2)*s));
  app.style.transition=instant||reduce?'none':'transform .9s cubic-bezier(.65,0,.35,1)';app.style.transform='translate('+x+'px,'+y+'px) scale('+s+')';cur={x:x,y:y,s:s}}
 function camSet(){cam=mq.matches;app.classList.toggle('is-cam',cam);win.classList.toggle('is-camwin',cam);if(!cam){app.style.transform='';app.style.transition='';cur={x:0,y:0,s:1}}}
 function ring(t){app.querySelectorAll('.is-target').forEach(function(el){if(el!==t)el.classList.remove('is-target')});if(t){t.classList.add('is-target');if(cam)requestAnimationFrame(function(){aim(t)})}}
 function setText(n){[call,note].forEach(function(c){c.querySelector('[data-ct]').textContent=C[n][0];c.querySelector('[data-cx]').textContent=C[n][1]})}
 function inView(t){var sc=app.querySelector('.ora-scroll'),a=sc.getBoundingClientRect(),b=t.getBoundingClientRect();
  if(b.top<a.top+12||b.bottom>a.bottom-12){sc.scrollTo({top:Math.max(0,sc.scrollTop+(b.top-a.top-a.height/2+b.height/2)/(cam?cur.s:1)),behavior:reduce||cam?'auto':'smooth'})}}
 function place(t){var m=main.getBoundingClientRect(),r=t.getBoundingClientRect(),w=call.offsetWidth,h=call.offsetHeight;
  var left=r.right-m.left+20,top=r.top-m.top+r.height/2-h/2;
  if(left+w>m.width-12){left=r.left-m.left-w-20}
  if(left<12){left=Math.max(12,r.left-m.left);top=r.bottom-m.top+14}
  if(t.dataset.t==='sched'){var vis=[].filter.call(app.querySelectorAll('.ora-col--routing .ora-view'),function(v){return v.offsetHeight>0});if(vis.length){var sb=vis[vis.length-1].getBoundingClientRect();top=Math.max(top,sb.bottom-m.top+16)}}
  if(t.dataset.t==='next'){left=r.left-m.left;top=r.bottom-m.top+14}
  if(t.dataset.t==='sdship'){var sc=t.closest('.ora-card').nextElementSibling.getBoundingClientRect();left=sc.left-m.left;top=sc.bottom-m.top+16}
  top=Math.max(12,Math.min(top,m.height-h-12));call.style.left=left+'px';call.style.top=top+'px'}
 function sx(){var tr=app.querySelector('.ora-track'),vw=app.querySelector('.ora-scroll').clientWidth,g=app.querySelector('.ora-col--group').offsetWidth+12,rl=app.querySelector('.ora-col--rules').getBoundingClientRect().left-tr.getBoundingClientRect().left-14;var S=Math.max(g,Math.min(tr.scrollWidth-vw,rl));app.style.setProperty('--sx',-S+'px');app.dataset.sxr=(tr.scrollWidth-S>vw+2)?'1':'';app.dataset.fr=(tr.scrollWidth>vw+2)?'1':''}
 function state(k){var s=ST[k];sx();app.dataset.state='or-'+k;app.dataset.route=s.route;app.dataset.shift=s.shift;app.dataset.edge=(s.shift==1?'l':'')+((s.shift==1?app.dataset.sxr:app.dataset.fr)?'r':'');app.dataset.rule=s.rule}
 function tabs(n,ms){steps.forEach(function(el,i){el.classList.toggle('is-active',i===n);el.classList.toggle('is-done',i<n)});
  bars.forEach(function(b,i){b.style.transition='none';b.style.transform='scaleX('+(i<n?1:0)+')'});
  bar=null;if(n>=0&&n<bars.length){var b=bars[n];bar={el:b,start:performance.now()-t0,ms:ms};void b.offsetWidth;b.style.transition='transform '+ms+'ms linear';b.style.transform='scaleX(1)'}}
 function showNote(n,t){setText(n);place(t);call.classList.add('is-in');note.classList.add('is-in')}
 function hideNote(){call.classList.remove('is-in');note.classList.remove('is-in')}
 function tap(t){t.classList.remove('is-target');t.classList.remove('is-auto-tap');void t.offsetWidth;t.classList.add('is-auto-tap');
  var z=cam?cur.s:1,r=t.getBoundingClientRect(),rw=r.width/z,rh=r.height/z,d=document.createElement('span');d.className='or-ripple';var s=Math.max(rw,rh)*1.2;
  d.style.width=d.style.height=s+'px';d.style.left=(rw/2-s/2)+'px';d.style.top=(rh/2-s/2)+'px';t.appendChild(d);
  setTimeout(function(){t.classList.add('is-press')},180);setTimeout(function(){t.classList.remove('is-press');t.classList.remove('is-auto-tap');if(!app.querySelector('.is-target'))t.classList.add('is-target')},460);setTimeout(function(){d.remove()},700)}
 var arw=app.querySelector('[data-arrow]'),apath=arw.querySelector('[data-arrow-path]');
 function wider(){return app.querySelectorAll('[data-view="sd"] .ora-rule')[1]}
 function arrowOn(){var m=main.getBoundingClientRect(),f=q('next').getBoundingClientRect(),t=wider().getBoundingClientRect();
  if(t.right<m.left+20||t.width===0)return false;
  var z=cam?cur.s:1,fx=(f.left-m.left)/z-10,fy=Math.round((f.top-m.top+f.height/2)/z),tx=(t.right-m.left)/z+10,ty=Math.round((t.top-m.top+t.height/2)/z),k=fx-tx;
  apath.setAttribute('d','M'+fx+' '+fy+' C'+(fx-k)+' '+fy+' '+(tx+k)+' '+ty+' '+tx+' '+ty);
  if(arw.classList.contains('is-in'))return true;void arw.getBoundingClientRect();arw.classList.add('is-in');return true}
 function arrowFix(){if(arw.classList.contains('is-in'))arrowOn()}
 app.querySelector('.ora-scroll').addEventListener('scroll',arrowFix,{passive:true});app.querySelector('.ora-track').addEventListener('transitionend',arrowFix);
 function arrowOff(){arw.classList.remove('is-in');var w=wider();if(w)w.classList.remove('is-next')}
 function tint(sel){if(cam)return;var els=app.querySelectorAll(sel);els.forEach(function(el){el.classList.add('is-tint')});setTimeout(function(){els.forEach(function(el){el.classList.remove('is-tint')})},1100)}
 // reserve the note height so nothing below it moves
 function reserve(){var m=note.cloneNode(true),hmax=0;m.removeAttribute('aria-live');m.setAttribute('aria-hidden','true');m.classList.add('is-in');m.style.cssText='position:absolute;visibility:hidden;left:0;top:0;min-height:0;width:'+note.offsetWidth+'px';note.parentNode.appendChild(m);C.forEach(function(c){m.querySelector('[data-ct]').textContent=c[0];m.querySelector('[data-cx]').textContent=c[1];hmax=Math.max(hmax,m.offsetHeight)});m.remove();if(note.offsetWidth)note.style.minHeight=hmax+'px'}
 // timeline: [delay ms, action]
 var READ=4600,T=[];
 function plan(){var L=[],at=0;function add(d,f){at+=d;L.push([at,f])}
  add(0,function(){state('s1');tabs(0,300+2600+900+420);ring(q('sched'));inView(q('sched'))});
  add(300,function(){showNote(0,q('sched'))});
  add(2600,function(){hideNote();var t=q('sd');ring(t);inView(t)});
  add(900,function(){tap(q('sd'))});
  add(420,function(){state('s2');tabs(1,READ+1900+4100);tint('[data-view="sd"] .ora-card:not(.ora-rhead) .ora-li')});
  add(450,function(){showNote(1,q('sd'))});
  add(3600,function(){hideNote();app.dataset.pv='route';var t=q('sdship');ring(t);app.querySelector('.ora-scroll').scrollTop=0;inView(t)});
  add(500,function(){showNote(3,q('sdship'))});
  add(READ,function(){hideNote();app.dataset.pv='';var t=q('r1');ring(t);inView(t)});
  add(900,function(){tap(q('r1'))});
  add(420,function(){state('s3')});
  add(60,function(){ring(null)});
  add(640,function(){var t=q('next');ring(t);inView(t);tabs(2,READ+600);tint('.ora-col--rule .ora-card:not(.ora-rhead) .ora-li')});
  add(500,function(){showNote(2,q('next'))});
  add(2600,function(){arrowOn()});
  add(800,function(){var w=wider();if(w){w.classList.add('is-next');aim(w)}});
  add(READ-600,function(){end()});
  return L}
 var timers=[],pos=0,t0=0,at=0,bar=null,paused=false,done=false,L=plan();
 function clear(){timers.forEach(clearTimeout);timers=[]}
 function from(a){clear();t0=performance.now()-a;
  for(var i=pos;i<L.length;i++)(function(i){timers.push(setTimeout(function(){pos=i+1;L[i][1]()},Math.max(0,L[i][0]-a)))})(i)}
 function freeze(){if(!bar)return;var b=bar.el,m=getComputedStyle(b).transform;b.style.transition='none';b.style.transform=m==='none'?'scaleX(0)':m}
 function thaw(){if(!bar)return;var left=Math.max(0,bar.start+bar.ms-at),b=bar.el;void b.offsetWidth;b.style.transition='transform '+left+'ms linear';b.style.transform='scaleX(1)'}
 var card=demo.querySelector('[data-done]');function showCard(){card.hidden=false;void card.offsetWidth;card.classList.add('is-in');call.classList.remove('is-in')}
 function hideCard(){card.classList.remove('is-in');card.hidden=true}
 function end(){done=true;hideNote();btn.dataset.state='replay';btn.setAttribute('aria-label','Replay the demo');showCard()}
 function reset(){app.querySelectorAll('.is-tint,.is-auto-tap').forEach(function(el){el.classList.remove('is-tint','is-auto-tap')});app.dataset.pv='';arrowOff();hideCard();hideNote();ring(null);state('s1');app.querySelector('.ora-scroll').scrollTop=0;tabs(-1,0);if(cam)aim(q('sched'),true)}
 function start(){clear();done=false;paused=false;pos=0;btn.dataset.state='pause';btn.setAttribute('aria-label','Pause the demo');reset();from(0)}
 demo.querySelector('[data-replay]').addEventListener('click',function(){start()});
 btn.addEventListener('click',function(){
  if(done){start();return}
  if(paused){paused=false;btn.dataset.state='pause';btn.setAttribute('aria-label','Pause the demo');from(at);thaw()}
  else{paused=true;at=t0?performance.now()-t0:0;clear();freeze();btn.dataset.state='play';btn.setAttribute('aria-label','Play the demo')}});
 var lastW=window.innerWidth,raf=0;window.addEventListener('resize',function(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;if(window.innerWidth!==lastW){lastW=window.innerWidth;reserve()}if(arw.classList.contains('is-in'))arrowOn();var t=app.querySelector('.is-target');if(t)place(t);if(cam)aim(t||q('sched'),true)})});
 var onMq=function(){camSet();sx();aim(app.querySelector('.is-target')||q('sched'),true)};camSet();mq.addEventListener?mq.addEventListener('change',onMq):mq.addListener&&mq.addListener(onMq);
 document.fonts&&document.fonts.ready.then(function(){reserve();if(cam)aim(app.querySelector('.is-target')||q('sched'),true)});reserve();state('s1');if(cam)aim(q('sched'),true);
 if(reduce){state('s3');tabs(3,0);var tt=q('next');ring(tt);showNote(2,tt);setTimeout(function(){arrowOn();var w=wider();if(w)w.classList.add('is-next')},700);end();return}
 btn.dataset.state='pause';
 new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting&&(e.intersectionRatio>=.6||e.intersectionRect.height>=window.innerHeight*.5)){o.disconnect();if(!paused)start()}})},{threshold:[0,.25,.5,.6]}).observe(demo.querySelector('.sd-window'));
}
  document.querySelectorAll('.hw-cd--routing').forEach(init);
})();
