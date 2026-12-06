(function(){
 document.querySelectorAll('.routing-results-tiles').forEach(function(band){
  if(band.dataset.ready)return;band.dataset.ready='1';
  (function(){
  if(!('IntersectionObserver' in window)) return;
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  band.classList.add('tz-a');
  band.querySelectorAll('.tz-cg__g').forEach(function(g){g.querySelectorAll('i').forEach(function(c,n){var col=n%24,row=Math.floor(n/24);c.style.transitionDelay=(col*28+row*40)+'ms'});});
  band.querySelectorAll('.tz-hl__r i').forEach(function(b,n){b.style.transitionDelay=(n*120)+'ms'});
  function fmt(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})}
  function count(el,delay){var to=+el.dataset.to,d=+el.dataset.d,p=el.dataset.p,s=el.dataset.s,t0=null,dur=1400;
    var f=document.createElement('span');f.className='tz-sr';f.textContent=el.textContent;el.parentNode.insertBefore(f,el.nextSibling);el.setAttribute('aria-hidden','true');
    el.textContent=p+fmt(0,d)+s;
    setTimeout(function(){requestAnimationFrame(function step(t){t0=t0||t;var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);
      el.textContent=p+fmt(to*e,d)+s; if(k<1) requestAnimationFrame(step);});},delay);}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting) return; io.unobserve(e.target);
    e.target.classList.add('tz-on');
    if(!still) e.target.querySelectorAll('.tz-cu').forEach(function(c){count(c,200)});
  })},{rootMargin:'0px 0px -35% 0px',threshold:0});
  band.querySelectorAll('.tzt').forEach(function(t){io.observe(t)});
  
})();
  (function(){
 var tile=band.querySelector('.tzt--cov'); if(!tile) return;
 var sw=tile.querySelector('.tz-sw'), cells=[].slice.call(tile.querySelectorAll('.tz-cg__g i')), st=tile.querySelectorAll('.tz-cg__s b');
 var S={m5:['0 */5 * ? * *','Every 5 minutes','Dec 4, 2026, 10:45 AM',function(){return 12}],
  m15:['0 */15 * ? * *','Every 15 minutes','Dec 4, 2026, 10:45 AM',function(){return 4}],
  m30:['0 */30 * ? * *','Every 30 minutes','Dec 4, 2026, 11:00 AM',function(){return 2}],
  h1:['0 0 * ? * *','Every hour','Dec 4, 2026, 11:00 AM',function(){return 1}],
  h6:['0 0 */6 ? * *','Every 6 hours','Dec 4, 2026, 12:00 PM',function(h){return h%6?0:1}],
  d1:['0 0 0 * * ?','At 12:00 AM','Dec 5, 2026, 12:00 AM',function(h){return h?0:1}],
  min:['0 * * ? * *','Every minute','Dec 4, 2026, 10:42 AM',function(){return 60}]};
 function hl(h){return (h%12||12)+(h<12?' AM':' PM')}
 function set(k){var s=S[k],c=[],mx=0,gap=0,bh=0;
  for(var h=0;h<24;h++){var n=s[3](h)+(h>=8&&h<=20?4:0)+(h===2?1:0);c.push(n);if(n>mx){mx=n;bh=h}if(!n)gap++}
  cells.forEach(function(el,i){var n=c[i%24],r=n/mx,l=!n?1:r>=1?6:r>=.95?4:r>=.3?3:2;el.className='l'+l});
  st[0].textContent=mx+(mx===1?' run':' runs')+' at '+hl(bh);
  st[1].textContent=gap?gap+(gap===1?' hour':' hours'):'None';
  sw.querySelector('.tz-sw__exv').textContent=s[0];sw.querySelector('.tz-sw__d').textContent=s[1];sw.querySelector('.tz-sw__n').textContent=s[2];
  sw.querySelectorAll('.tz-sw__o').forEach(function(o){o.setAttribute('aria-checked',o.dataset.k===k?'true':'false')});
  sw.dataset.k=k; cur=k; gn.textContent=k==='min'?'Every minute':s[1]; tick()}
 var gp=tile.querySelector('.tz-gp'),gn=gp.querySelector('.tz-gp__n'),nx=gp.querySelector('.tz-gp__nx'),run=gp.querySelector('.tz-gp__run'),cur='min',sec=42,busy=0,live=document.createElement('span');
 live.className='tz-sr';live.setAttribute('aria-live','polite');gp.appendChild(live);
 function tick(){if(busy) return; nx.textContent=cur==='min'?'Next run in '+sec+(sec===1?' second':' seconds'):'Next run '+S[cur][2].replace('Dec 4, 2026, ','at ').replace('Dec 5, 2026, ','tomorrow at ');}
 run.addEventListener('click',function(){if(busy) return; busy=1; nx.textContent='';var rs=document.createElement('span');rs.className='tz-run';rs.textContent='Running…';nx.appendChild(rs); run.setAttribute('aria-disabled','true');live.textContent='Running';
  setTimeout(function(){busy=0; run.removeAttribute('aria-disabled');live.textContent=''; tick();},1600);});
 gp.querySelector('.tz-gp__ed').addEventListener('click',function(){sw.classList.add('hl'); var o=sw.querySelector('.tz-sw__o[aria-checked="true"]')||sw.querySelector('.tz-sw__o'); stop();o.focus({preventScroll:true});var r=o.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)o.scrollIntoView({block:'center',behavior:still?'auto':'smooth'}); setTimeout(function(){sw.classList.remove('hl')},1200);});
 var timers=[],ex=sw.querySelector('.tz-sw__ex');
 function stop(){timers.forEach(clearTimeout);timers=[];ex.classList.remove('f')}
 var opts=[].slice.call(sw.querySelectorAll('.tz-sw__o'));
 function roam(){var on=opts.filter(function(o){return o.getAttribute('aria-checked')==='true'})[0]||opts[0];opts.forEach(function(o){o.tabIndex=o===on?0:-1})}
 opts.forEach(function(o,i){o.addEventListener('click',function(){stop();set(o.dataset.k);roam()});
  o.addEventListener('keydown',function(e){var k=e.key,j=k==='ArrowDown'||k==='ArrowRight'?i+1:k==='ArrowUp'||k==='ArrowLeft'?i-1:-9;if(j===-9)return;e.preventDefault();j=(j+opts.length)%opts.length;opts[j].focus();opts[j].click()})});
 roam();new MutationObserver(roam).observe(sw.querySelector('.tz-sw__os'),{subtree:true,attributes:true,attributeFilter:['aria-checked']});
 var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var seen=!('IntersectionObserver' in window);if(!seen)new IntersectionObserver(function(es){seen=es[0].isIntersecting}).observe(tile);
 if(!still) setInterval(function(){if(document.hidden||!seen)return;sec--; if(sec<=0){sec=60; if(cur==='min'&&!busy){busy=1; nx.textContent='';var rs=document.createElement('span');rs.className='tz-run';rs.textContent='Running…';nx.appendChild(rs); setTimeout(function(){busy=0; tick();},1600);}} else tick();},1000);
 if(still||!('IntersectionObserver' in window)||!band.classList.contains('tz-a')) return;
 set('d1');
 var io=new IntersectionObserver(function(es){if(!es[0].isIntersecting) return; io.disconnect(); tile.classList.add('go');
  timers.push(setTimeout(function(){set('h1')},2600));
  timers.push(setTimeout(function(){ex.classList.add('f')},5000));
  timers.push(setTimeout(function(){set('min');sw.querySelectorAll('.tz-sw__o').forEach(function(o){o.setAttribute('aria-checked','false')})},5500));
  timers.push(setTimeout(function(){ex.classList.remove('f')},6800));
 },{rootMargin:'0px 0px -35% 0px',threshold:0});
 io.observe(tile.querySelector('.tz-cg'));
})();
 });
})();
