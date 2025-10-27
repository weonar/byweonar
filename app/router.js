(function(w){
  function go(route){ render(route||'home'); }
  function bindNav(){ BW.qsa('[data-route]').forEach(function(b){ BW.on(b,'click', function(){ go(b.getAttribute('data-route')); }); }); }
  function render(route){
    var view = BW.qs('#view'); view.innerHTML='';
    if(route==='home') view.appendChild(window.Pages.home());
    else if(route==='catalog') view.appendChild(window.Pages.catalog());
    else if(route==='plugins') view.appendChild(window.Pages.plugins());
    else if(route==='settings') view.appendChild(window.Pages.settings());
    else view.textContent='Страница не найдена';
    BW.setStatus('Открыто: '+route);
  }
  w.Router = {go:go, render:render, bindNav:bindNav};
})(window);
