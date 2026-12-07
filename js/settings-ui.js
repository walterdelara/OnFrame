/* V1.6.2: profile-first navigation and unified settings, preserving existing handlers. */
(()=>{
 const nav=$('navMenu'),toggle=$('menuToggle'),row=$('accountRow'),card=$('accountCard'),list=$('accountSwitch'),settings=$('settings');
 const menu=nav.querySelector('.navMenuScroll');
 // Keep original profile select and controls available to existing code, but expose only the account menu.
 const media=$('mediaAccess16'),restore=$('restoreVideos'),forget=[...menu.querySelectorAll('button')].find(b=>b.textContent.trim()==='Forget authorized folder');
 const groups=[...settings.querySelectorAll('.settingPanel')];
 const group=name=>groups.find(p=>p.querySelector('h3').textContent===name);
 const mediaPanel=document.createElement('section');mediaPanel.className='settingPanel';mediaPanel.id='setting-media';mediaPanel.hidden=true;
 mediaPanel.innerHTML='<h3>Media access</h3><p class="muted">Manage permission to read your original videos. No video files are stored or uploaded.</p><div class="settingsAccessStatus" role="status"></div><div class="settingsAccessActions"></div>';
 const accessActions=mediaPanel.querySelector('.settingsAccessActions');accessActions.append(media,restore);if(forget)accessActions.append(forget);
 const mediaTab=document.createElement('button');mediaTab.textContent='Media access';mediaTab.setAttribute('aria-controls',mediaPanel.id);
 settings.querySelector('.settingsNav').append(mediaTab);settings.querySelector('.settingsContent').append(mediaPanel);
 const tabs=[...settings.querySelectorAll('.settingsNav button')];
 function selectGroup(tab){for(const t of tabs){const selected=t===tab;if(selected)t.setAttribute('aria-current','true');else t.removeAttribute('aria-current');$(t.getAttribute('aria-controls')).hidden=!selected}settings.querySelector('.settingsContent').scrollTop=0;refreshAccess()}
 for(const t of tabs)t.onclick=()=>selectGroup(t);
 function refreshAccess(){mediaPanel.querySelector('.settingsAccessStatus').textContent=window.onframeAccess.supported()?(window.onframeAccess.hasFolder()?'A folder reference is saved. Access is subject to browser permission.':'Persistent folder access is available. Select a folder to remember your media.'):'Compatibility mode: reconnect the original files when you return.'}
 // Close settings before opening the permission dialog or native picker; retain the original action.
 for(const b of [media,restore,forget].filter(Boolean)){const action=b.onclick;b.onclick=function(e){settings.close();return action.call(this,e)}}
 // Direct avatar menu. Move the existing Settings button, preserving its original event handlers.
 const hiddenIds=['profile5','newProfile5','menuSettings','recentToggle','libraryToggle','mini'];
 for(const id of hiddenIds){const el=$(id);if(el)el.hidden=true}
 for(const el of [...menu.children])if(!hiddenIds.includes(el.id)&&el!==row)el.remove();
 menu.append($('settingsBtn'));card.hidden=true;
 toggle.setAttribute('aria-label','Open profile menu');nav.setAttribute('aria-label','Profile menu');row.setAttribute('aria-controls','accountSwitch');
 function updateAvatar(){const name=profiles5[profile5]?.name||'Default';const initials=name.trim().split(/\s+/).slice(0,2).map(s=>Array.from(s)[0]||'').join('').toUpperCase()||'D';toggle.replaceChildren(textEl('span',initials,'accountAvatar'));toggle.title=name+' · Profile menu';toggle.setAttribute('aria-label',name+' · Open profile menu')}
 // Replace the old two-stage row handler with one profile picker, using the existing profile actions.
 row.onclick=()=>{if(!list.hidden){list.hidden=true;row.setAttribute('aria-expanded','false');return}currentRefresh();list.hidden=false;row.setAttribute('aria-expanded','true');positionList()};
 function currentRefresh(){window.onframeRefreshProfile();list.hidden=true;}
 function positionList(){const a=nav.getBoundingClientRect(),r=row.getBoundingClientRect();let x=a.right+8,y=r.top;if(x+list.offsetWidth>innerWidth-8){x=Math.max(8,Math.min(a.left,innerWidth-list.offsetWidth-8));y=a.bottom+6}list.style.left=x+'px';list.style.top=Math.max(8,Math.min(y,innerHeight-list.offsetHeight-8))+'px'}
 toggle.addEventListener('click',()=>{if(!nav.hidden){currentRefresh();updateAvatar()}else list.hidden=true});
 // Profile changes update the header even when the menu has closed.
 new MutationObserver(updateAvatar).observe($('profile5'),{childList:true,subtree:true});$('profile5').addEventListener('change',updateAvatar);$('newProfile5').addEventListener('click',updateAvatar);updateAvatar();
 list.addEventListener('click',e=>{if(e.target.closest('button')){nav.hidden=true;list.hidden=true;toggle.setAttribute('aria-expanded','false');row.setAttribute('aria-expanded','false');updateAvatar();toggle.focus()}});
 window.addEventListener('resize',()=>{if(!list.hidden)positionList()});
 new MutationObserver(()=>{if(document.body.dataset.screen==='player'){nav.hidden=true;list.hidden=true;toggle.setAttribute('aria-expanded','false')}}).observe(document.body,{attributes:true,attributeFilter:['data-screen']});
 // Unified keyboard view/edit tabs. Existing capture and storage code remains in charge of edits.
 const keyboard=group('Keyboard'),grid=keyboard.querySelector('.settingsgrid'),editor=$('keys'),reset=$('resetKeys');
 const legacy=$('shortcuts');legacy.hidden=true;legacy.remove();
 const tabbar=document.createElement('div');tabbar.className='keyboardTabs';tabbar.setAttribute('role','tablist');tabbar.setAttribute('aria-label','Keyboard mode');
 const view=document.createElement('div');view.id='keyboardView';view.className='keyboardView';view.setAttribute('role','tabpanel');
 const edit=document.createElement('div');edit.id='keyboardEdit';edit.className='keyboardEdit';edit.setAttribute('role','tabpanel');edit.hidden=true;
 const hint=textEl('p','Choose a shortcut and press a new key. Escape cancels.','muted');edit.append(hint,editor,reset);
 const keyName=k=>({' ':'Space',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Escape:'Esc'}[k]|| (k.length===1?k.toUpperCase():k));
 function drawView(){view.replaceChildren();for(const [action,key] of Object.entries(keys)){const line=document.createElement('div');line.className='shortcutRow';const title=action==='back'?'Rewind '+nextPrefs.seekStep+' seconds':action==='forward'?'Forward '+nextPrefs.seekStep+' seconds':names[action]||action;line.append(textEl('span',title));const cap=document.createElement('kbd');cap.textContent=keyName(key);line.append(cap);view.append(line)}}
 const modes=['View shortcuts','Edit shortcuts'].map((name,i)=>{const b=textEl('button',name);b.type='button';b.id='keyboardTab'+i;b.setAttribute('role','tab');b.setAttribute('aria-controls',i?edit.id:view.id);b.onclick=()=>switchMode(i);tabbar.append(b);return b});
 function switchMode(i){if(captureKey){captureKey=null;drawKeys()}view.hidden=!!i;edit.hidden=!i;modes.forEach((b,j)=>{b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1});drawView()}
 tabbar.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();switchMode(modes[0].getAttribute('aria-selected')==='true'?1:0);modes.find(b=>b.tabIndex===0).focus()}});
 grid.replaceChildren(tabbar,view,edit);keyboard.querySelector('p').textContent='View or customize your playback shortcuts.';switchMode(0);
 const originalDrawKeys=drawKeys;drawKeys=function(){originalDrawKeys();for(const [i,action] of Object.keys(keys).entries()){const label=editor.children[i];if(!label)continue;const title=action==='back'?'Rewind '+nextPrefs.seekStep+' seconds':action==='forward'?'Forward '+nextPrefs.seekStep+' seconds':names[action]||action;const b=label.querySelector('button');label.replaceChildren(textEl('span',title),b);b.textContent=keyName(keys[action])}drawView()};drawKeys();
 $('shortcutDialog').addEventListener('close',drawView);settings.addEventListener('close',()=>{if(captureKey){captureKey=null;drawKeys()}});
 tabs.find(t=>t.textContent==='Keyboard').addEventListener('click',drawView);
 // Normalize direct labels with toggles; keep original input elements and listeners intact.
 for(const label of settings.querySelectorAll('.settingPanel label'))if(label.querySelector(':scope > input[type=checkbox]'))label.classList.add('settingToggle');
 for(const id of ['audioSettings','advancedLoop','livePreview','qualityInfo','diagnostics5'])$(id)?.classList.add('settingsWide');
 // Keep basic playback options first, and optional segment tools below them.
 const playbackGrid=group('Playback').querySelector('.settingsgrid');playbackGrid.append($('advancedLoop'));
 const findSub=$('subtitleSearch');group('Subtitles').querySelector('.settingsgrid').append(findSub);
 refreshAccess();
})();
