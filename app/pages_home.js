(function(w){
  function home(){
    var wrap = BW.el('div', null, []);
    wrap.appendChild(BW.el('div', {className:'block'}, [
      BW.el('h2', null, ['ByWeonar Mirror']), BW.el('p',{className:'small'},['Форк с контролем плеера и магазином плагинов'])
    ]));
    wrap.appendChild(BW.el('div',{className:'block'},[
      BW.el('div',{className:'row'},[BW.el('span',{className:'label'},['Текущий плеер: ']), BW.el('code',null,[Player.get()||'встроенный (player.html)'])])
    ]));
    return wrap;
  }
  w.Pages = w.Pages || {}; w.Pages.home = home;
})(window);
