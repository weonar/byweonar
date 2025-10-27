(function(w){
  function qs(s,root){return (root||document).querySelector(s);}
  function qsa(s,root){return Array.prototype.slice.call((root||document).querySelectorAll(s));}
  function setStatus(t){var el=qs('#status'); if(el) el.textContent=t;}
  function save(k,v){try{localStorage.setItem(k, JSON.stringify(v));}catch(e){}}
  function load(k,def){try{var v=localStorage.getItem(k); return v?JSON.parse(v):def;}catch(e){return def;}}
  function enc(s){return encodeURIComponent(s||'');}
  function getParam(name){try{var u=new URL(location.href);return u.searchParams.get(name);}catch(e){return null;}}
  function on(el,ev,fn){if(el) el.addEventListener(ev,fn);}
  function el(tag, props, children){
    var e=document.createElement(tag);
    props=props||{}; Object.keys(props).forEach(function(k){ if(k in e) e[k]=props[k]; else e.setAttribute(k, props[k]); });
    (children||[]).forEach(function(c){ if(typeof c==='string') e.appendChild(document.createTextNode(c)); else if(c) e.appendChild(c); });
    return e;
  }
  w.BW = {qs:qs,qsa:qsa,setStatus:setStatus,save:save,load:load,enc:enc,getParam:getParam,on:on,el:el};
})(window);
