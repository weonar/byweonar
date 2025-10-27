(function(w){
  var KEY='bw.plugins.installed';
  function storeGet(){ return BW.load(KEY, []); }
  function storeSet(v){ BW.save(KEY, v); }
  function row(item, installed){
    var r=BW.el('div',{className:'block'},[]);
    r.appendChild(BW.el('h3',null,[item.name]));
    r.appendChild(BW.el('p',{className:'small'},[item.desc||'']));
    var actions=BW.el('div',{className:'actions row'},[]);
    var btnInstall=BW.el('button',{className:'primary'},[installed?'Обновить':'Установить']);
    var btnRemove=BW.el('button',null,['Удалить']);
    actions.appendChild(btnInstall); actions.appendChild(btnRemove);
    BW.on(btnInstall,'click', function(){ var list=storeGet(); var ix=list.findIndex(function(x){return x.id===item.id;}); if(ix>=0) list[ix]=item; else list.push(item); storeSet(list); location.reload(); });
    BW.on(btnRemove,'click', function(){ var list=storeGet().filter(function(x){return x.id!==item.id;}); storeSet(list); location.reload(); });
    r.appendChild(actions); return r;
  }
  function mountInstalled(container){
    var list=storeGet();
    if(!list.length){ container.appendChild(BW.el('div',{className:'small'},['Установленных плагинов нет'])); return; }
    list.forEach(function(it){ container.appendChild(row(it,true)); });
  }
  function plugins(){
    var wrap=BW.el('div',null,[]);
    wrap.appendChild(BW.el('div',{className:'block'},[BW.el('h2',null,['Магазин плагинов'])]));
    var store=BW.el('div',null,[]); wrap.appendChild(store);
    var installedBlock=BW.el('div',{className:'block'},[BW.el('h3',null,['Установленные'])]); wrap.appendChild(installedBlock); mountInstalled(installedBlock);
    fetch('data/community.json').then(function(r){return r.json();}).then(function(items){ items.forEach(function(it){ var installed=storeGet().some(function(x){return x.id===it.id;}); store.appendChild(row(it, installed)); }); })
      .catch(function(){ store.appendChild(BW.el('div',{className:'small'},['Не удалось загрузить список'])); });
    // загрузка установленных
    window.addEventListener('load', function(){ var list=storeGet(); list.forEach(function(p){ var s=document.createElement('script'); s.src=p.url; s.async=true; s.onload=function(){console.log('[BW] plugin loaded',p.id)}; s.onerror=function(){console.log('[BW] plugin failed',p.id)}; document.head.appendChild(s); }); });
    return wrap;
  }
  w.Pages = w.Pages || {}; w.Pages.plugins = plugins;
})(window);
