(function(){
  var t=document.getElementById('mob-toggle'),d=document.getElementById('mob-drawer'),o=document.getElementById('mob-overlay'),c=document.getElementById('drawer-close');
  function open(){d.removeAttribute('hidden');void d.offsetWidth;d.classList.add('is-open');o.classList.add('visible');t.setAttribute('aria-expanded','true');t.setAttribute('aria-label','Close navigation menu');document.documentElement.style.overflow='hidden';}
  function close(){d.classList.remove('is-open');setTimeout(function(){if(!d.classList.contains('is-open')){d.setAttribute('hidden','');}},300);o.classList.remove('visible');t.setAttribute('aria-expanded','false');t.setAttribute('aria-label','Open navigation menu');document.documentElement.style.overflow='';}
  if(t&&d&&o){
    t.addEventListener('click',function(){if(t.getAttribute('aria-expanded')==='true'){close();}else{open();}});
    if(c){c.addEventListener('click',close);}
    o.addEventListener('click',close);
    d.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();}});
    window.addEventListener('resize',function(){if(window.innerWidth>768){close();}});
  }
  document.querySelectorAll('.faq-q').forEach(function(b){
    b.addEventListener('click',function(){
      var item=b.parentNode,isOpen=item.classList.contains('open');
      item.classList.toggle('open',!isOpen);
      b.setAttribute('aria-expanded',isOpen?'false':'true');
    });
  });
  var fab=document.getElementById('fab-call'),ft=document.querySelector('.site-footer');
  if(fab&&ft&&'IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(e){fab.classList.toggle('is-hidden',e.isIntersecting);});},{threshold:0}).observe(ft);
  }
})();
