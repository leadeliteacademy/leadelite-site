/* Lead Elite Academy site script (headliner look, Dec 15 2026) */
window.LEA = {
  BOOKING_URL: "https://api.leadconnectorhq.com/widget/booking/nM4AT1xizzJvRejBfvwh", // TRIBL "Strategy Call with Brandon"
  CONTACT_EMAIL: "admin@leadeliteacademy.com",
  META_PIXEL_ID: "1818012802578831"
};
(function(){
  var LEA = window.LEA, d = document;
  // Meta pixel
  if(LEA.META_PIXEL_ID){ !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,d,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init',LEA.META_PIXEL_ID); fbq('track','PageView'); }
  // booking links
  d.querySelectorAll('[data-book]').forEach(function(a){ a.href = LEA.BOOKING_URL; a.addEventListener('click',function(){ if(window.fbq) fbq('trackCustom','BookCallClick'); }); });
  d.querySelectorAll('.yr').forEach(function(e){ e.textContent = new Date().getFullYear(); });
  // phone menu
  var b = d.querySelector('.burger'), m = d.getElementById('menu');
  if(b && m){
    b.addEventListener('click',function(){ var o = m.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
    m.addEventListener('click',function(e){ if(e.target.tagName==='A'){ m.classList.remove('open'); b.setAttribute('aria-expanded','false'); } });
    addEventListener('keydown',function(e){ if(e.key==='Escape'){ m.classList.remove('open'); b.setAttribute('aria-expanded','false'); } });
  }
  // click-to-play videos
  d.querySelectorAll('.tv[data-v],.tv[data-yt]').forEach(function(t){ t.addEventListener('click',function(){
    if(t.classList.contains('on')) return;
    d.querySelectorAll('.tv.on video').forEach(function(o){ o.pause(); });
    var el;
    if(t.dataset.yt){ el = d.createElement('iframe'); el.src = 'https://www.youtube-nocookie.com/embed/'+t.dataset.yt+'?autoplay=1&rel=0'; el.allow = 'autoplay; encrypted-media; fullscreen'; el.title = 'Video'; el.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0'; }
    else { el = d.createElement('video'); el.src = t.dataset.v; el.controls = true; el.playsInline = true; el.autoplay = true; }
    t.classList.add('on'); t.appendChild(el); if(el.play){ var p = el.play(); if(p && p.catch) p.catch(function(){}); }
    if(window.fbq) fbq('trackCustom','WatchVideo');
  }); });
  // below-the-fold background video loads only when it is about to be seen
  var lazy = d.querySelectorAll('video[data-src]');
  if('IntersectionObserver' in window){
    var vo = new IntersectionObserver(function(es){ es.forEach(function(e){ if(!e.isIntersecting) return; var v = e.target; vo.unobserve(v); v.src = v.dataset.src; if(!d.documentElement.classList.contains('a11y-still')){ var p = v.play(); if(p && p.catch) p.catch(function(){}); } }); },{rootMargin:'300px'});
    lazy.forEach(function(v){ vo.observe(v); });
  }
  // reveal on scroll
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); },{threshold:.12});
    d.querySelectorAll('.reveal').forEach(function(e){ io.observe(e); });
  } else d.querySelectorAll('.reveal').forEach(function(e){ e.classList.add('in'); });
})();
