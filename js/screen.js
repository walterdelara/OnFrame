/* V5.1 — independent home and playback screens. No new media persistence. */
(()=>{
 const home=$('home5'),player=$('playScreen'),body=document.body;
 let importing=0;
 function screen(mode){const playing=mode==='player';body.dataset.screen=mode;home.hidden=playing;player.hidden=!playing;$('homeBack').hidden=!playing;$('returnPlayer').hidden=false;if(!playing){body.classList.remove('mini','focus','theater');stage.classList.remove('hide-controls','mobile-queue-open');clearTimeout(hideTimer);$('preview').hidden=true;$('miniExit').hidden=true;cancelCountdown();v.pause();remember();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});drawHome5();drawHistory()}window.scrollTo(0,0)}
 const beforeLoad=load;load=function(i){if(!playlist[i])return;if((importing||restoring5)&&body.dataset.screen==='home')return;screen('player');beforeLoad(i)};
 const beforeAdd=addVideos;addVideos=function(files){const inHome=body.dataset.screen==='home';if(inHome)importing++;try{beforeAdd(files)}finally{if(inHome){importing--;drawHome5();$('homeStatus').textContent=playlist.length?`${playlist.length} local video${playlist.length===1?'':'s'} ready. Select a title to play.`:'';$('returnPlayer').hidden=false}}};
 const beforeRemove=removeItem;removeItem=function(item){if(!playlist.includes(item))return;beforeRemove(item);queue5=playlist.map(x=>x.key);if(!playlist.length){if(document.pictureInPictureElement===v)document.exitPictureInPicture?.().catch(()=>{});pendingThumb=null;renderSub();$('seek').value=0;$('seek').style.setProperty('--progress','0%');$('time').textContent='00:00 / 00:00';if(body.dataset.screen==='player')$('homeBack').click()}saveProfile5()};
 $('homeBack').onclick=()=>screen('home');$('returnPlayer').onclick=()=>{if(itemNow())load(index)};
 // A home drop imports files without opening playback. Existing player drop is unchanged.
 for(const type of ['dragenter','dragover'])home.addEventListener(type,e=>{if(!e.dataTransfer?.types.includes('Files'))return;e.preventDefault();home.classList.add('drag-home')});home.addEventListener('dragleave',e=>{if(!home.contains(e.relatedTarget))home.classList.remove('drag-home')});home.addEventListener('drop',e=>{if(!e.dataTransfer?.files.length)return;e.preventDefault();home.classList.remove('drag-home');quickHomeImport([...e.dataTransfer.files])});
 // Home must not be sent into invisible theater/focus modes by playback shortcuts.
 document.addEventListener('keydown',e=>{if(body.dataset.screen!=='home'||captureKey||document.querySelector('dialog[open]')||e.target.closest('input,select,textarea,button')||e.ctrlKey||e.altKey||e.metaKey)return;const k=e.key.length===1?e.key.toLowerCase():e.key;const action=Object.keys(keys).find(a=>keys[a]===k);if(action&&action!=='settingsBtn'){if(action==='addSub')$('subFiles').click();e.stopImmediatePropagation();e.preventDefault()}},true);
 screen('home');
})();
