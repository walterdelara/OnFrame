/* V1.6.1: keep full subtitle names in native choices; clip only the visible label. */
(()=>{
 for(const id of ['tracks','tracks2']){
  const select=$(id),wrap=document.createElement('span'),label=document.createElement('span');wrap.className='captionSelectClip';label.className='captionSelectLabel';label.setAttribute('aria-hidden','true');select.before(wrap);wrap.append(select,label);
  const sync=()=>{const text=select.selectedOptions[0]?.textContent||'Off';label.textContent=text;select.title=text};
  select.addEventListener('change',sync);new MutationObserver(sync).observe(select,{childList:true,subtree:true,characterData:true});const prev=drawTracks;drawTracks=function(){prev();sync()};sync();
 }
})();
