(function(w){
  function card(item){
    var c=BW.el('div',{className:'card'},[]);
    c.appendChild(BW.el('img',{src:item.poster||'https://via.placeholder.com/400x240?text=Poster'},[]));
    c.appendChild(BW.el('h3',null,[item.title]));
    c.appendChild(BW.el('p',null,[item.desc||'']));
    var b=BW.el('button',null,['Смотреть']);
    BW.on(b,'click', function(){ Player.open(item.src, item.title); });
    c.appendChild(BW.el('div',{className:'row'},[b]));
    return c;
  }
  function catalog(){
    var wrap=BW.el('div',null,[]);
    wrap.appendChild(BW.el('div',{className:'block'},[BW.el('h2',null,['Каталог (демо)']), BW.el('p',{className:'small'},['data/sample.json'])]));
    var grid=BW.el('div',{className:'grid'},[]); wrap.appendChild(grid);
    fetch('data/sample.json').then(function(r){return r.json();}).then(function(items){ items.forEach(function(it){ grid.appendChild(card(it)); }); })
      .catch(function(){ grid.appendChild(BW.el('div',{className:'block'},['Ошибка загрузки каталога'])); });
    return wrap;
  }
  w.Pages = w.Pages || {}; w.Pages.catalog = catalog;
})(window);
