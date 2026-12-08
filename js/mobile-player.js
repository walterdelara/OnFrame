/* Responsive player refinements. Reuse existing queue and subtitle handlers. */
(()=>{
 const panel=document.querySelector('#playScreen aside'), marker=document.createComment('desktop queue position');panel.before(marker);panel.id='upNextPanel';
 const toggle=document.createElement('button');toggle.id='mobileQueueToggle';toggle.className='playerIcon';toggle.type='button';toggle.title='Up next';toggle.setAttribute('aria-label','Up next');toggle.setAttribute('aria-controls',panel.id);toggle.setAttribute('aria-expanded','false');toggle.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';$('playerSettings').after(toggle);
 const small=matchMedia('(max-width:850px), (max-width:950px) and (orientation:landscape) and (max-height:550px)');
 function setQueue(open){open=small.matches&&open;stage.classList.toggle('mobile-queue-open',open);toggle.setAttribute('aria-expanded',String(open));if(!open){$('queueMenu').hidden=true;$('queueOptions').setAttribute('aria-expanded','false')}else{ $('subtitlePopover').hidden=true;$('editorOpen').setAttribute('aria-expanded','false');showControls() }}
 function relocate(){setQueue(false);if(small.matches)stage.append(panel);else marker.after(panel)}
 small.addEventListener('change',relocate);relocate();
 toggle.onclick=()=>setQueue(!stage.classList.contains('mobile-queue-open'));
 document.addEventListener('pointerdown',e=>{if(stage.classList.contains('mobile-queue-open')&&!panel.contains(e.target)&&!toggle.contains(e.target))setQueue(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&stage.classList.contains('mobile-queue-open')&&$('queueMenu').hidden){setQueue(false);toggle.focus();e.stopImmediatePropagation();e.preventDefault()}},true);
 $('homeBack').addEventListener('click',()=>setQueue(false));$('editorOpen').addEventListener('click',()=>setQueue(false));$('playerSettings').addEventListener('click',()=>setQueue(false));
 // The whole card plays, except the independent watchlist/remove buttons. Native title button remains keyboard accessible.
 $('playlist').addEventListener('click',e=>{const row=e.target.closest('.entry');if(!row||e.target.closest('.cueQueueActions'))return;const main=row.querySelector('.entryMain');if(!main)return;if(!main.contains(e.target)){main.click();return}setQueue(false)});
 // Keep both existing subtitle selectors, their listeners and their clipped filename labels.
 const left=$('subtitlePopover').querySelector('.cueSubLeft');
 for(const [id,name] of [['tracks','Primary subtitle'],['tracks2','Second subtitle']]){const select=$(id),wrap=select.closest('.captionSelectClip');const label=document.createElement('label');label.htmlFor=id;label.textContent=name;left.append(label,wrap)}
 document.querySelector('.primaryCaption')?.remove();
 // Hide the embedded sound-track selector only; normal playback and audio processing remain available.
 const embedded=$('embeddedAudio');if(embedded){const label=embedded.closest('label')||embedded.previousElementSibling;if(label?.tagName==='LABEL'&&/embedded audio/i.test(label.textContent))label.hidden=true;for(const l of $('settings').querySelectorAll('label'))if(/^(Embedded audio)(\s|\()/i.test(l.textContent.trim()))l.hidden=true;embedded.hidden=true;}
})();
