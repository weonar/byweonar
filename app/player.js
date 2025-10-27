(function(w){
  var KEY = 'bw.player.url';
  var URLS = {
    weonar: 'https://weonar.github.io/weonar-plugin.github.io/index.html',
    msx: 'https://msx.benzac.de/player.html'
  };
  function set(url){ BW.save(KEY, url||''); }
  function get(){ return BW.load(KEY, ''); }
  function open(src, title){
    var url = get();
    if(url){ location.href = url + '?src=' + BW.enc(src) + '&title=' + BW.enc(title||''); return; }
    location.href = 'player.html?src=' + BW.enc(src) + '&title=' + BW.enc(title||'');
  }
  w.Player = {set:set, get:get, open:open, URLS:URLS};
})(window);
