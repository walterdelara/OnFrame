/* OnFrame 1.1: compact queue and subtitle controls, no changes to file storage. */
(()=>{
const icon=p=>`<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const cc=$('editorOpen');cc.innerHTML=icon('<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10 10a3 3 0 1 0 0 4m8-4a3 3 0 1 0 0 4"/>');
const picker=$('tracks');const primary=document.createElement('div');primary.className='primaryCaption';cc.before(primary);primary.append(picker);picker.setAttribute('aria-label','Primary subtitle track');
const sync=()=>{for(const id of ['tracks','tracks2']){const el=$(id);if(el.options[0])el.options[0].textContent=id==='tracks'?'Off':'Second track off';el.disabled=el.options.length<=1;}cc.classList.toggle('captionsOn',Number(picker.value)>=0||Number($('tracks2').value)>=0);};const oldTracks=drawTracks;drawTracks=function(){oldTracks();sync()};picker.addEventListener('change',sync);$('tracks2').addEventListener('change',sync);sync();
const toolbar=document.querySelector('.queueActions');const search=$('search');toolbar.prepend(search);search.setAttribute('aria-label','Search queue');
for(const [id,label,path] of [['addVideo','Add video','<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M12 9v6m-3-3h6"/>'],['folder','Add folder','<path d="M3 6h7l2 2h9v12H3zM12 11v6m-3-3h6"/>'],['restoreFolder','Authorized folder','<path d="M3 6h7l2 2h9v12H3zM9 14l2 2 4-4"/>']]){const b=$(id);b.innerHTML=icon(path);b.title=label;b.setAttribute('aria-label',label)}
$('sessionInfo').hidden=true;
for(const id of ['autoplay','playlistLoop','favoritesOnly']){const el=$(id);el.closest('label').classList.add('cueToggle');}
const oldDraw=drawList;drawList=function(){oldDraw();const items=currentList();for(const [i,row] of [...$('playlist').querySelectorAll('.entry')].entries()){const main=row.querySelector('.entryMain'),body=row.querySelector('.cueQueueBody'),img=body?.querySelector('img'),actions=row.querySelector('.cueQueueActions');if(!main||!body||!img||!actions)continue;const item=items[i];const preview=document.createElement('div');preview.className='cuePreview';const percent=textEl('span',Math.round(progress(item))+'%','cuePercent');preview.append(img,percent);const details=document.createElement('div');details.className='cueDetails';main.querySelector('small')?.remove();main.querySelector('.progress')?.remove();details.append(main,actions);body.replaceChildren(preview,details);row.replaceChildren(body);}};drawList();
// Resolve the final renderer at event time instead of retaining the legacy renderer.
for(const id of ['search','sort','favoritesOnly']) $(id).oninput=()=>drawList();
v.addEventListener('timeupdate',()=>{const badge=$('playlist').querySelector('.active .cuePercent');if(badge&&Number.isFinite(v.duration)&&v.duration>0)badge.textContent=Math.round(clamp(v.currentTime/v.duration*100,0,100))+'%'});
})();
