/* V5.4 presentation and player controls. */
function updatePlayerIcons(){
 const icon=(body)=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
 for(const [id,dir] of [['back',-1],['forward',1]]){const n=nextPrefs.seekStep;const el=$(id);el.innerHTML=icon((dir<0?'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>':'<path d="M20 10a8 8 0 1 0-1 7M20 4v6h-6"/>')+`<text x="12" y="15" text-anchor="middle" font-size="7" fill="currentColor" stroke="none">${n}</text>`);el.title=el.ariaLabel=(dir<0?'Rewind ':'Forward ')+n+' seconds'}
 const muted=v.muted||v.volume===0;$('mute').innerHTML=icon('<path d="M3 9h4l5-4v14l-5-4H3z"/>'+(muted?'<path d="m16 9 5 6m0-6-5 6"/>':'<path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>'));$('mute').title=$('mute').ariaLabel=matchMedia('(max-width:850px), (max-width:950px) and (orientation:landscape) and (max-height:550px)').matches?'Volume':muted?'Unmute':'Mute';
}
(()=>{
 const updateTitle=()=>{$('playerTitle').textContent=itemNow()?.file.name||'Local video'};
 const oldList=drawList;drawList=function(){oldList();updateTitle()};updateTitle();
 $('playerSettings').onclick=()=>$('settings').showModal();
 $('queueOptions').onclick=()=>{const m=$('queueMenu');m.hidden=!m.hidden;$('queueOptions').setAttribute('aria-expanded',String(!m.hidden))};$('queueOptions').setAttribute('aria-expanded','false');$('queueOptions').setAttribute('aria-controls','queueMenu');
 $('playlistLoop').checked=read('qs54Loop',false)===true;$('playlistLoop').onchange=()=>save('qs54Loop',$('playlistLoop').checked);
 const playButton=$('play'),volumeButton=$('mute'),volumeGroup=volumeButton.parentElement,slider=$('volume'),desktopMute=volumeButton.onclick;
 const syncPlay=()=>{const paused=v.paused;playButton.innerHTML=paused?'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M5 3.5v17l15-8.5z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/></svg>';playButton.title=playButton.ariaLabel=paused?'Play':'Pause'};
 for(const event of ['play','pause','ended','emptied'])v.addEventListener(event,syncPlay);syncPlay();
 const mobileVolume=matchMedia('(max-width:850px), (max-width:950px) and (orientation:landscape) and (max-height:550px)');
 const setVolumeOpen=open=>{volumeGroup.classList.toggle('volume-open',open);if(mobileVolume.matches)volumeButton.setAttribute('aria-expanded',String(open));else volumeButton.removeAttribute('aria-expanded')};
 function syncVolumeMode(){setVolumeOpen(false);slider.setAttribute('aria-orientation',mobileVolume.matches?'vertical':'horizontal');volumeButton.title=volumeButton.ariaLabel=mobileVolume.matches?'Volume':v.muted||v.volume===0?'Unmute':'Mute'}
 volumeGroup.querySelector('.volumeReveal').id='volumePopover';volumeButton.setAttribute('aria-controls','volumePopover');
 volumeButton.onclick=e=>{if(mobileVolume.matches&&e.detail!==0){setVolumeOpen(!volumeGroup.classList.contains('volume-open'));showControls()}else desktopMute.call(volumeButton,e)};
 // A keyboard activation on mobile also opens the volume control; the M shortcut retains mute.
 volumeButton.addEventListener('keydown',e=>{if(mobileVolume.matches&&(e.key==='Enter'||e.key===' ')){e.preventDefault();setVolumeOpen(!volumeGroup.classList.contains('volume-open'));showControls()}});
 slider.addEventListener('input',()=>{if(mobileVolume.matches&&Number(slider.value)>0&&v.muted)v.muted=false});
 document.addEventListener('pointerdown',e=>{if(!volumeGroup.contains(e.target))setVolumeOpen(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&volumeGroup.classList.contains('volume-open')){setVolumeOpen(false);volumeButton.focus();e.preventDefault();e.stopImmediatePropagation()}},true);
 $('homeBack').addEventListener('click',()=>setVolumeOpen(false));mobileVolume.addEventListener('change',syncVolumeMode);
 v.addEventListener('volumechange',()=>{updatePlayerIcons();if(mobileVolume.matches)volumeButton.title=volumeButton.ariaLabel='Volume'});updatePlayerIcons();syncVolumeMode();
 const progress=()=>{$('seek').style.setProperty('--progress',(Number($('seek').value)/10)+'%')};v.addEventListener('timeupdate',progress);v.addEventListener('loadedmetadata',progress);$('seek').addEventListener('input',progress);progress();
 // Keep the navigation and settings accessible even in focused playback.
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.dataset.screen==='player'&&!document.fullscreenElement&&!document.querySelector('dialog[open],#subtitlePopover:not([hidden]),#queueMenu:not([hidden]),#stage.mobile-queue-open')&&!document.body.classList.contains('focus')){if(document.body.classList.contains('theater'))document.body.classList.remove('theater');else $('homeBack').click()}},true);
})();
// Preserve desktop framing; use the full mobile player area without cropping in Fit mode.
const portraitMobile54=matchMedia('(max-width:850px), (max-width:950px) and (orientation:landscape) and (max-height:550px)');
let mobileFill54=read('onframeMobileFill',true)!==false;
function fitPicture54(){
 const ratio=String(prefs.ratio).split('/').map(Number);
 const r=ratio.length===2&&ratio[0]>0&&ratio[1]>0?ratio[0]/ratio[1]:0;
 const w=stage.clientWidth,h=stage.clientHeight;
 // Treat the orientation of manually rotated media as its displayed orientation.
 const quarterTurn=Math.abs(Number(pro.rotation)||0)%180===90;
 const mediaWidth=quarterTurn?v.videoHeight:v.videoWidth;
 const mediaHeight=quarterTurn?v.videoWidth:v.videoHeight;
 const adaptive=mobileFill54&&portraitMobile54.matches&&mediaWidth>0&&mediaHeight>0&&!document.body.classList.contains('mini');
 // A rotated video needs its unrotated box dimensions swapped before the existing transform.
 v.style.objectFit=prefs.fit;
 // Center the swapped box even when one dimension exceeds the stage.
 v.style.left=adaptive&&quarterTurn?'50%':'';
 v.style.top=adaptive&&quarterTurn?'50%':'';
 v.style.right=adaptive&&quarterTurn?'auto':'';
 v.style.bottom=adaptive&&quarterTurn?'auto':'';
 v.style.marginLeft=adaptive&&quarterTurn?(-h/2)+'px':'';
 v.style.marginTop=adaptive&&quarterTurn?(-w/2)+'px':'';
 if(adaptive){v.style.width=(quarterTurn?h:w)+'px';v.style.height=(quarterTurn?w:h)+'px';return}
 if(!r||!w||!h){v.style.width='100%';v.style.height='100%';return}
 v.style.width=Math.min(w,h*r)+'px';v.style.height=Math.min(h,w/r)+'px';
}
const applyPicture54=apply;apply=function(){applyPicture54();fitPicture54()};
const applyProPicture54=applyPro;applyPro=function(){applyProPicture54();fitPicture54()};
new ResizeObserver(fitPicture54).observe(stage);
for(const event of ['loadedmetadata','resize','emptied'])v.addEventListener(event,fitPicture54);
portraitMobile54.addEventListener('change',fitPicture54);
document.addEventListener('fullscreenchange',fitPicture54);
// Keep the original Fit / Fill / Stretch controls, with an opt-out for automatic mobile fill.
const mobileFillLabel54=document.createElement('label');mobileFillLabel54.className='settingToggle settingsWide';
const mobileFillInput54=document.createElement('input');mobileFillInput54.type='checkbox';mobileFillInput54.id='mobileFill54';mobileFillInput54.checked=mobileFill54;
mobileFillLabel54.append('Use full player area on mobile',mobileFillInput54);
$('fit').closest('label').after(mobileFillLabel54);
mobileFillInput54.addEventListener('change',()=>{mobileFill54=mobileFillInput54.checked;save('onframeMobileFill',mobileFill54);fitPicture54()});
fitPicture54();
