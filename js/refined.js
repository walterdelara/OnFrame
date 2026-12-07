/* V5.2: preserve existing controls and handlers; relocate them into grouped settings. */
(()=>{
 const menu=$('navMenu'),toggle=$('menuToggle'),settings=$('settings');
 function menuOpen(open){menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));if(open)menu.querySelector('button:not([hidden])')?.focus()}
 toggle.onclick=()=>menuOpen(menu.hidden);
 document.addEventListener('pointerdown',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!toggle.contains(e.target)&&!e.target.closest(".accountGlass"))menuOpen(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){menuOpen(false);toggle.focus()}});
 menu.addEventListener('click',e=>{if(e.target.closest('button')&&!e.target.closest('#accountRow'))menuOpen(false)});

 $('menuSettings').onclick=()=>$('settingsBtn').click();
 const head=settings.querySelector('.dialoghead');head.querySelector('h2').textContent='Settings';
 const shell=document.createElement('div');shell.className='settingsShell';const nav=document.createElement('nav');nav.className='settingsNav';nav.setAttribute('aria-label','Settings categories');const content=document.createElement('div');content.className='settingsContent';shell.append(nav,content);
 const groups={};for(const [name,desc] of [['Playback','Playback behavior, navigation and timing.'],['Picture','Video fit, color and framing.'],['Subtitles','Appearance, timing and language tracks.'],['Audio','Sound processing and synchronization.'],['Appearance','Theme, layout and accessibility.'],['Keyboard','Customize keyboard controls.'],['Library & data','Preferences, history and diagnostics.']]){const panel=document.createElement('section');panel.hidden=true;panel.className='settingPanel';panel.id='setting-'+Object.keys(groups).length;const h=document.createElement('h3');h.textContent=name;const p=document.createElement('p');p.className='muted';p.textContent=desc;const grid=document.createElement('div');grid.className='settingsgrid';panel.append(h,p,grid);content.append(panel);const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-controls',panel.id);b.onclick=()=>{for(const g of Object.values(groups)){g.panel.hidden=true;g.button.removeAttribute('aria-current')}panel.hidden=false;b.setAttribute('aria-current','true');content.scrollTop=0};nav.append(b);groups[name]={panel,grid,button:b}}
 const byId={Playback:'advancedLoop speed nextDelay sleepMinutes startSleep sleepStatus individual n5seekStep n5autoRecover n5gestures intro outro autoSkip',Picture:'fit ratio brightness contrast zoom panX panY gamma saturation sharpness rotation mirror crop n5autoCrop',Subtitles:'delay font color outline opacity position delay2 livePreview resetPos secondFont secondColor secondOpacity secondOutline encoding embeddedSubs',Audio:'audioEnable audioSettings audioDelay embeddedAudio',Appearance:'theme sidebar accent compact n5highContrast n5tvNav n5uiScale n5controlOrder',Keyboard:'keys resetKeys shortcuts', 'Library & data':'exportSettings importSettings settingsFile diagnostics5 n5adaptive qualityInfo'};
 const lookup=new Map();for(const [name,ids] of Object.entries(byId))for(const id of ids.split(' '))lookup.set(id,name);
 const roots=[settings.querySelector('.settingsgrid'),$('proSettings'),nextSettings];
 function move(el,name){groups[name].grid.append(el)}
 for(const root of roots)for(const el of [...root.children]){const id=el.id||el.querySelector('[id]')?.id;let name=lookup.get(id);if(!name){const t=el.textContent.trim();name=/subtitle|formatting/i.test(t)?'Subtitles':/black bars/i.test(t)?'Picture':/intro|retry/i.test(t)?'Playback':/embedded audio/i.test(t)?'Audio':'Library & data'}move(el,name)}
 for(const id of ['audioEnable','audioSettings','exportSettings','importSettings','settingsFile','diagnostics5','keys','resetKeys','shortcuts'])move($(id),lookup.get(id));
 // Existing embedded-track labels are kept near the corresponding selectors.
 for(const name of ['Audio','Subtitles']){const grid=groups[name].grid;for(const label of [...grid.querySelectorAll(':scope > label')]){if(!label.querySelector('input,select')&&/Embedded/.test(label.textContent)){const id=name==='Audio'?'embeddedAudio':'embeddedSubs';if($(id))label.append($(id))}}}
 for(const el of [...settings.children])if(el!==head)el.remove();settings.append(shell);groups.Playback.button.click();
})();
