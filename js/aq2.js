/* AssetQuant site v2 */
/* Privacy-friendly analytics (no cookies, no banner). Off until an account code is set here, e.g. code:'assetquant'
   for https://assetquant.goatcounter.com. When you switch it on, add the analytics paragraph to privacy.html. */
const AQ_ANALYTICS={provider:'goatcounter',code:''};
function aqCount(ev){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:ev,title:ev,event:true})}catch(e){}}
(function(){if(!AQ_ANALYTICS.code||/(^|\.)localhost$|^127\./.test(location.hostname))return;const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter='https://'+AQ_ANALYTICS.code+'.goatcounter.com/count';document.head.appendChild(s)})();
(function(){
  const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
  /* ---- header: menus open on hover (desktop) or click; the click after a hover keeps it open ---- */
  const sh=$('.sh'); if(sh){
    const items=$$('.sh-item',sh),desktop=()=>matchMedia('(hover:hover) and (min-width:981px)').matches;
    const setOpen=(it,o)=>{it.classList.toggle('open',o);const b=$('.sh-btn',it);if(b)b.setAttribute('aria-expanded',String(o))};
    const closeAll=ex=>items.forEach(i=>{if(i!==ex)setOpen(i,false)});
    items.forEach(it=>{const b=$('.sh-btn',it);if(!b)return;let t,hoverAt=0;
      b.addEventListener('click',e=>{e.stopPropagation();const open=it.classList.contains('open');const o=open&&desktop()&&Date.now()-hoverAt<600?true:!open;closeAll(it);setOpen(it,o)});
      it.addEventListener('mouseenter',()=>{if(!desktop())return;clearTimeout(t);hoverAt=Date.now();closeAll(it);setOpen(it,true)});
      it.addEventListener('mouseleave',()=>{if(!desktop())return;t=setTimeout(()=>setOpen(it,false),180)});});
    document.addEventListener('click',e=>{if(!sh.contains(e.target))closeAll()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();sh.classList.remove('open');document.body.style.overflow=''}});
    const menu=$('.sh-menu',sh);if(menu)menu.addEventListener('click',()=>{const o=sh.classList.toggle('open');menu.setAttribute('aria-expanded',String(o));document.body.style.overflow=o?'hidden':''});
    const onScroll=()=>sh.classList.toggle('scrolled',scrollY>8);onScroll();addEventListener('scroll',onScroll,{passive:true});
    $$('a[href^="#"]',sh).forEach(a=>a.addEventListener('click',()=>{sh.classList.remove('open');document.body.style.overflow='';closeAll()}));
  }
  /* ---- contact modal: enquiry or call booking ---- */
  const modal=$('#contact-modal');
  const setTab=m=>{if(!modal)return;$$('.mtab',modal).forEach(t=>t.setAttribute('aria-selected',String(t.dataset.m===m)));$$('.mpane',modal).forEach(p=>p.hidden=p.dataset.m!==m)};
  const openModal=(m)=>{if(!modal)return;setTab(m||'enquiry');modal.classList.add('open');document.body.classList.add('modal-open');setTimeout(()=>$('.mpane:not([hidden]) input:not([type=hidden])',modal)?.focus(),80)};
  const closeModal=()=>{if(!modal)return;modal.classList.remove('open');document.body.classList.remove('modal-open')};
  $$('.js-contact').forEach(b=>b.addEventListener('click',e=>{if(modal){e.preventDefault();openModal('enquiry')}}));
  $$('.js-book').forEach(b=>b.addEventListener('click',e=>{if(modal){e.preventDefault();sh&&sh.classList.remove('open');document.body.style.overflow='';openModal('book')}}));
  if(modal){$$('.mtab',modal).forEach(t=>t.addEventListener('click',()=>setTab(t.dataset.m)));
    $$('[data-close]',modal).forEach(b=>b.addEventListener('click',closeModal));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeModal()});
    const q=new URLSearchParams(location.search);if(q.get('contact')==='1'||q.get('book')==='1'){openModal(q.get('book')==='1'?'book':'enquiry');history.replaceState(null,'',location.pathname+location.hash)}
    const d=$('#b-date',modal);if(d){const t=new Date();t.setDate(t.getDate()+1);const iso=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');d.min=iso(t);const mx=new Date();mx.setDate(mx.getDate()+60);d.max=iso(mx);
      d.addEventListener('input',()=>{const v=d.value?new Date(d.value+'T12:00:00'):null;d.setCustomValidity(v&&(v.getDay()===0||v.getDay()===6)?'Please pick a weekday (Monday to Friday).':'')})}
    $$('form.aq-form',modal).forEach(form=>{const pane=form.closest('.mpane'),status=$('.form-status',pane),ok=$('.form-ok',pane);
      form.addEventListener('submit',async e=>{e.preventDefault();if(!form.reportValidity())return;const p=$('input[name="page"]',form);if(p)p.value=location.pathname+' | '+document.title;
        const btn=$('button[type=submit]',form);btn.disabled=true;status.textContent='Sending\u2026';
        try{const r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}});if(!r.ok)throw new Error('status '+r.status);form.reset();form.hidden=true;status.textContent='';ok.style.display='block';aqCount(form.id==='aq-book'?'call-requested':'enquiry-sent')}
        catch(err){status.textContent='This could not be sent. Please email contactus@assetquant.ai instead.';btn.disabled=false}})})}
  /* ---- demo viewer on section pages ---- */
  $$('.sp-viewer').forEach(v=>{const tabs=$$('.sp-tab',v),frame=$('iframe',v),load=$('.sp-load',v),url=$('.sp-url',v),open=$('.sp-open',v),tryEl=$('.sp-try span',v);
    const show=tab=>{tabs.forEach(t=>t.setAttribute('aria-selected',String(t===tab)));const src=tab.dataset.src;if(url)url.textContent='assetquant.ai/'+src.replace(/^(\.\.\/)+/,'').replace(/\.html$/,'');if(open)open.href=src;if(tryEl)tryEl.textContent=tab.dataset.try||'';if(load)load.classList.remove('hide');frame.onload=()=>load&&load.classList.add('hide');frame.src=src};
    tabs.forEach(t=>t.addEventListener('click',()=>show(t)));
    const first=tabs.find(t=>t.getAttribute('aria-selected')==='true')||tabs[0];
    const io='IntersectionObserver' in window?new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){io.disconnect();if(first)show(first)}},{rootMargin:'300px'}):null;
    if(io)io.observe(v);else if(first)show(first);
    v.dataset.ready='1';v.showTab=show;});
  /* a section hero screenshot opens the demo viewer at that demo */
  $$('[data-open-demo]').forEach(b=>b.addEventListener('click',()=>{const v=$('.sp-viewer');if(!v)return;const tab=$$('.sp-tab',v).find(t=>t.dataset.src.endsWith(b.dataset.openDemo+'.html'));$('#live-demos')?.scrollIntoView({behavior:'smooth'});if(tab&&v.showTab)setTimeout(()=>v.showTab(tab),200)}));
  /* ---- homepage gallery: filters and lightbox ---- */
  const gal=$('#gallery');if(gal){const cards=$$('.gcard',gal),lb=$('#lightbox'),fr=$('iframe',lb),title=$('#ds-title'),url=$('.url',lb),openA=$('.lb-open',lb);
    $$('.filters button',gal.parentElement).forEach(b=>b.addEventListener('click',()=>{$$('.filters button',gal.parentElement).forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');const k=b.dataset.f;cards.forEach(c=>{c.hidden=!(k==='all'||(c.dataset.secs||'').split(' ').includes(k))})}));
    let openedAt=0,lastFocus=null;const openDemo=slug=>{const c=cards.find(x=>x.dataset.demo===slug);if(!c)return;openedAt=Date.now();lastFocus=document.activeElement;title.textContent=c.dataset.title;url.textContent='assetquant.ai/demos/'+slug;openA.href='demos/'+slug+'.html';fr.src='demos/'+slug+'.html';lb.classList.add('open');lb.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');const cb=lb.querySelector('.lb-x,[data-close]:not(.lb-backdrop)');if(cb)setTimeout(()=>cb.focus({preventScroll:true}),50)};
    const close=()=>{lb.classList.remove('open');lb.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');fr.removeAttribute('src');if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})};
    cards.forEach(c=>c.addEventListener('click',()=>openDemo(c.dataset.demo)));
    $$('[data-close]',lb).forEach(b=>b.addEventListener('click',()=>{if(b.classList.contains('lb-backdrop')&&Date.now()-openedAt<1000)return;close()}));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lb.classList.contains('open'))close()});
    window.AQ_STAGE_SELECT=openDemo;
    $$('.sh-dd[data-stage]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();sh&&sh.classList.remove('open');document.body.style.overflow='';$('#demos')?.scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>openDemo(a.dataset.stage),250)}));
    const fromHash=()=>{if(location.hash.startsWith('#demo=')){const s=location.hash.slice(6);const g=$('#demos');if(g)scrollTo({top:g.getBoundingClientRect().top+scrollY-90,behavior:'instant'});setTimeout(()=>openDemo(s),300)}};fromHash();addEventListener('hashchange',fromHash)}
  /* ---- embedded DPDP tool: height, scroll and navigation messages ---- */
  const f=$('#dpdp-frame');if(f){addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==f.contentWindow||!e.data||e.data.source!=='aq-dpdp')return;const d=e.data;
      if(d.type==='height'&&d.h>200)f.style.height=d.h+'px';
      const top=()=>f.getBoundingClientRect().top+scrollY-80;
      if(d.type==='nav')scrollTo({top:top(),behavior:'smooth'});if(d.type==='scroll')scrollTo({top:top()+(d.y||0),behavior:'smooth'})});}
  /* ---- days to 13 May 2027 ---- */
  const setDays=()=>$$('[data-days]').forEach(e=>{e.textContent=String(Math.max(0,Math.floor((Date.UTC(2027,4,12,18,30)-Date.now())/86400000)))});setDays();setInterval(setDays,60000);
  /* ---- reveal ---- */
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08});$$('.rv').forEach(el=>io.observe(el))}
})();
/* ---- find your area: tabs ---- */
document.querySelectorAll('[data-explorer]').forEach(ex=>{const tabs=[...ex.querySelectorAll('.ex-tab')],panes=[...ex.querySelectorAll('.ex-panel')];
  const show=i=>{tabs.forEach((t,j)=>t.setAttribute('aria-selected',String(j===i)));panes.forEach((p,j)=>p.hidden=j!==i)};
  tabs.forEach((t,i)=>{t.addEventListener('click',()=>show(i));t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length;tabs[n].focus();show(n)}})})});
/* ---- how we work: stepper that runs by itself (every 6 s while on screen), with pause/play; a click jumps and carries on ---- */
document.querySelectorAll('[data-stepper]').forEach(st=>{const nodes=[...st.querySelectorAll('.st-node')],panes=[...st.querySelectorAll('.st-pane')],rail=st.querySelector('.st-rail'),line=st.querySelector('.st-line i'),count=st.querySelector('.st-count'),prog=st.querySelector('.st-prog i'),play=st.querySelector('.st-play'),hint=st.querySelector('.st-hint');
  const D=6000,n=nodes.length,reduce=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);let i=0,el=0,last=performance.now(),playing=!reduce,vis=!('IntersectionObserver' in window);
  const center=k=>{const r=nodes[k].querySelector('.st-n').getBoundingClientRect(),b=rail.getBoundingClientRect();return r.left-b.left+r.width/2};
  const draw=()=>{const f=Math.min(1,el/D);if(prog)prog.style.width=(f*100)+'%';if(line&&rail){const w=rail.getBoundingClientRect().width||1,a=center(i),z=i<n-1?center(i+1):w;line.style.width=Math.min(100,(a+(z-a)*f)/w*100)+'%'}};
  const show=k=>{i=(k+n)%n;el=0;nodes.forEach((x,j)=>{x.setAttribute('aria-selected',String(j===i));x.tabIndex=j===i?0:-1});panes.forEach((p,j)=>p.hidden=j!==i);if(count)count.textContent='Step '+(i+1)+' of '+n;draw()};
  const setPlay=v=>{playing=v;if(play){play.setAttribute('aria-pressed',String(!v));play.querySelector('.st-pl').textContent=v?'Pause':'Play';play.querySelector('.st-ico').textContent=v?'\u275a\u275a':'\u25b6'}};
  nodes.forEach((x,j)=>{x.addEventListener('click',()=>show(j));x.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(i+(e.key==='ArrowRight'?1:-1));nodes[i].focus()}})});
  st.querySelector('.st-prev')?.addEventListener('click',()=>show(i-1));st.querySelector('.st-next')?.addEventListener('click',()=>show(i+1));
  play?.addEventListener('click',()=>setPlay(!playing));
  if(!vis)new IntersectionObserver(es=>{vis=es[0].isIntersecting},{threshold:.25}).observe(st);
  if(reduce&&hint)hint.textContent='Click any step to read it, or press Play to step through them every 6 seconds.';
  const tick=now=>{const dt=Math.min(250,now-last);last=now;if(playing&&vis&&document.visibilityState==='visible'){el+=dt;if(el>=D)show(i+1);else draw()}requestAnimationFrame(tick)};
  setPlay(playing);show(0);addEventListener('resize',draw);requestAnimationFrame(tick)});
/* ---- live countdown to 13 May 2027, 00:00 IST; ticks every second ---- */
(function(){const els=[...document.querySelectorAll('[data-countdown]')];if(!els.length)return;const END=Date.UTC(2027,4,12,18,30),START=Date.UTC(2025,10,12,18,30),pad=n=>String(n).padStart(2,'0');
  const tick=()=>{const ms=Math.max(0,END-Date.now()),d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4),s=Math.floor(ms%6e4/1e3),pct=Math.min(100,Math.max(0,Math.round((Date.now()-START)/(END-START)*100)));
    els.forEach(el=>{const q=k=>el.querySelector('[data-cd="'+k+'"]');q('d').textContent=d;q('h').textContent=pad(h);q('m').textContent=pad(m);q('s').textContent=pad(s);const bar=q('bar');if(bar)bar.style.width=pct+'%';const p=q('pct');if(p)p.textContent=pct+'% of the window used'})};
  tick();setInterval(tick,1000)})();

/* ---- count checklist downloads and free-check starts ---- */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href')||'';if(/DPDP-Readiness-Checklist\.pdf$/.test(h))aqCount('checklist-download');else if(/(dpdp-check\/(index\.html)?|dpdp\.html#dpdp-tool)$/.test(h))aqCount('free-check-start')});
