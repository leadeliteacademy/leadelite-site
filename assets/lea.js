/* ===== CONFIG — the only block that needs editing ===== */
window.LEA = {
  BOOKING_URL: "https://api.leadconnectorhq.com/widget/booking/nM4AT1xizzJvRejBfvwh", // TRIBL "Strategy Call with Brandon". Empty = email fallback.
  CONTACT_EMAIL: "admin@leadeliteacademy.com",
  META_PIXEL_ID: "1818012802578831",                  // Elite 52 pixel (Bo Knows Media BM)
  SHOP_API: "https://portal.leadeliteacademy.com",    // Stripe checkout lives on the portal
  SHOW_PRICES: true,
  PRICES_TBD: true,                                   // HOLD: portal Stripe is still in TEST mode (cs_test_, Dec 4). Set false after live keys are in Vercel.
  SHOW_MERCH: false                                   // shirts + hats hidden until stock is real
};
/* ====================================================== */
(function(){
  var LEA = window.LEA, d = document;
  // booking links
  var mail = "mailto:"+LEA.CONTACT_EMAIL+"?subject="+encodeURIComponent("Lead Elite Academy — book a call")+"&body="+encodeURIComponent("Company:\nLocations / team size:\nBest time to call:\n");
  d.querySelectorAll('[data-book]').forEach(function(a){ a.href = LEA.BOOKING_URL || mail; if(LEA.BOOKING_URL){ a.target="_blank"; a.rel="noopener"; }
    a.addEventListener('click',function(){ if(window.fbq) fbq('trackCustom','BookCallClick'); }); });
  // pixel
  if(LEA.META_PIXEL_ID){ !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,d,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init',LEA.META_PIXEL_ID); fbq('track','PageView'); }
  // year
  d.querySelectorAll('.yr').forEach(function(e){ e.textContent = new Date().getFullYear(); });
  // nav + sticky CTA
  var nav = d.getElementById('nav'), sticky = d.getElementById('sticky');
  var onScroll = function(){ var y = scrollY; nav.classList.toggle('stuck', y > 40 || d.body.classList.contains('sub')); if(sticky) sticky.classList.toggle('on', y > innerHeight*.8); };
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
  // mobile menu
  var mob = d.getElementById('mobile');
  d.getElementById('burger').addEventListener('click', function(){ mob.classList.add('open'); mob.querySelector('.mx').focus(); });
  mob.querySelector('.mx').addEventListener('click', function(){ mob.classList.remove('open'); });
  mob.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ mob.classList.remove('open'); }); });
  addEventListener('keydown', function(e){ if(e.key === 'Escape') mob.classList.remove('open'); });
  // reveal on scroll
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); }, {threshold:.12, rootMargin:'0px 0px -6% 0px'});
    d.querySelectorAll('.rv').forEach(function(el){ io.observe(el); });
  } else d.querySelectorAll('.rv').forEach(function(el){ el.classList.add('in'); });
  // video modal (Bunny Stream)
  var vm = d.getElementById('vm'), vmf = d.getElementById('vmf');
  if(vm){
    var closeV = function(){ vm.classList.remove('open'); vmf.src = 'about:blank'; d.body.style.overflow = ''; };
    d.querySelectorAll('[data-watch]').forEach(function(b){ b.addEventListener('click', function(){ vmf.src = 'https://iframe.mediadelivery.net/embed/728526/'+b.dataset.watch+'?autoplay=true&preload=true'; vm.classList.add('open'); d.body.style.overflow = 'hidden'; d.getElementById('vmx').focus(); if(window.fbq) fbq('trackCustom','WatchPitch'); }); });
    d.getElementById('vmx').addEventListener('click', closeV);
    vm.addEventListener('click', function(e){ if(e.target === vm) closeV(); });
    addEventListener('keydown', function(e){ if(e.key === 'Escape' && vm.classList.contains('open')) closeV(); });
  }
})();
