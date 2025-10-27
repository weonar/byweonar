(function(w){
  function settings(){
    var wrap=BW.el('div',null,[]);
    wrap.appendChild(BW.el('div',{className:'block'},[BW.el('h2',null,['Настройки'])]));
    var row=BW.el('div',{className:'row'},[]);
    row.appendChild(BW.el('span',{className:'label'},['URL внешнего плеера:']));
    var input=BW.el('input',{className:'url',style:'min-width:320px',placeholder:'https://weonar.github.io/weonar-plugin.github.io/index.html'});
    input.value = Player.get()||'';
    var saveBtn=BW.el('button',null,['Сохранить']); var clearBtn=BW.el('button',null,['Сбросить']);
    BW.on(saveBtn,'click', function(){ Player.set(input.value.trim()); BW.setStatus('Плеер сохранён'); });
    BW.on(clearBtn,'click', function(){ Player.set(''); input.value=''; BW.setStatus('Сброшено на встроенный плеер'); });
    var quick=BW.el('div',{className:'row'},[]);
    quick.appendChild(BW.el('span',{className:'label'},['Быстрый выбор:']));
    var b1=BW.el('button',null,['Weonar']); BW.on(b1,'click', function(){ input.value=Player.URLS.weonar; });
    var b2=BW.el('button',null,['MSX']); BW.on(b2,'click', function(){ input.value=Player.URLS.msx; });
    row.appendChild(input); row.appendChild(saveBtn); row.appendChild(clearBtn);
    wrap.appendChild(row); wrap.appendChild(BW.el('div',{className:'block'},[quick,b1,b2]));
    return wrap;
  }
  w.Pages = w.Pages || {}; w.Pages.settings = settings;
})(window);
