/* V5.4 presentation and player controls. */
function updatePlayerIcons(){
 const icon=(body)=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
 for(const [id,dir] of [['back',-1],['forward',1]]){const n=nextPrefs.seekStep;const el=$(id);el.innerHTML=icon((dir<0?'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>':'<path d="M20 10a8 8 0 1 0-1 7M20 4v6h-6"/>')+`<text x="12" y="15" text-anchor="middle" font-size="7" fill="currentColor" stroke="none">${n}</text>`);el.title=el.ariaLabel=(dir<0?'Rewind ':'Forward ')+n+' seconds'}
 const muted=v.muted||v.volume===0;$('mute').innerHTML=icon('<path d="M3 9h4l5-4v14l-5-4H3z"/>'+(muted?'<path d="m16 9 5 6m0-6-5 6"/>':'<path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>'));$('mute').title=$('mute').ariaLabel=muted?'Unmute':'Mute';
}
(()=>{
 const updateTitle=()=>{$('playerTitle').textContent=itemNow()?.file.name||'Local video'};
 const oldList=drawList;drawList=function(){oldList();updateTitle()};updateTitle();
 $('playerSettings').onclick=()=>$('settings').showModal();
 $('queueOptions').onclick=()=>{const m=$('queueMenu');m.hidden=!m.hidden;$('queueOptions').setAttribute('aria-expanded',String(!m.hidden))};$('queueOptions').setAttribute('aria-expanded','false');$('queueOptions').setAttribute('aria-controls','queueMenu');
 $('playlistLoop').checked=read('qs54Loop',false)===true;$('playlistLoop').onchange=()=>save('qs54Loop',$('playlistLoop').checked);
 $('mute').addEventListener('click',()=>{if(matchMedia('(hover:none)').matches)$('mute').parentElement.classList.toggle('volume-open');updatePlayerIcons()});v.addEventListener('volumechange',updatePlayerIcons);updatePlayerIcons();
 const progress=()=>{$('seek').style.setProperty('--progress',(Number($('seek').value)/10)+'%')};v.addEventListener('timeupdate',progress);v.addEventListener('loadedmetadata',progress);$('seek').addEventListener('input',progress);progress();
 // Keep the navigation and settings accessible even in focused playback.
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.dataset.screen==='player'&&!document.fullscreenElement&&!document.querySelector('dialog[open],#subtitlePopover:not([hidden]),#queueMenu:not([hidden])')&&!document.body.classList.contains('focus')){if(document.body.classList.contains('theater'))document.body.classList.remove('theater');else $('homeBack').click()}},true);
})();
// Keep the requested picture ratio inside the full-window stage, without resizing the shell.
function fitPicture54(){const ratio=String(prefs.ratio).split('/').map(Number);const r=ratio.length===2&&ratio[0]>0&&ratio[1]>0?ratio[0]/ratio[1]:0;const w=stage.clientWidth,h=stage.clientHeight;if(!r||!w||!h){v.style.width='100%';v.style.height='100%';return}v.style.width=Math.min(w,h*r)+'px';v.style.height=Math.min(h,w/r)+'px'}
const applyPicture54=apply;apply=function(){applyPicture54();fitPicture54()};new ResizeObserver(fitPicture54).observe(stage);v.addEventListener('loadedmetadata',fitPicture54);
