
(function(){
  function fixLabels(){
    document.querySelectorAll('button,a,span').forEach(el=>{
      if(el.childElementCount===0 && el.textContent.trim()==='A11y') el.textContent='Accessibility';
    });
    document.querySelectorAll('[data-open-a11y]').forEach(btn=>{
      btn.setAttribute('aria-label','Open accessibility settings');
      if(!btn.textContent.includes('Accessibility')) btn.innerHTML='<span>Accessibility</span>';
    });
  }
  function polishEmptyStates(){
    document.querySelectorAll('[data-skeleton]').forEach(el=>{
      if(el.dataset.v6) return; el.dataset.v6='1';
      const title=el.dataset.emptyTitle||'Nothing to show yet.';
      const body=el.dataset.emptyBody||'New records will appear here when they are available.';
      el.innerHTML=`<div class="skeleton-card"></div><div class="skeleton-card short"></div><div class="empty-state"><h3>${title}</h3><p>${body}</p></div>`;
    });
  }
  function addVersionClass(){document.documentElement.classList.add('nuclicks-v6-real-redesign');document.body.classList.add('nuclicks-v6-real-redesign');}
  document.addEventListener('DOMContentLoaded',()=>{fixLabels();polishEmptyStates();addVersionClass();setTimeout(fixLabels,250);});
})();
