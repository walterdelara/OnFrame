/* V5.3: single-action home screen; retain library DOM for later relocation. */
function quickHomeImport(files){
 const videos=files.filter(f=>f.type.startsWith('video/')||/\.(mp4|mkv|webm|avi|mov|wmv|m4v|ogv|mpeg|mpg|mts|m2ts)$/i.test(f.name));
 const subs=files.filter(f=>/\.(srt|vtt|ass|ssa)$/i.test(f.name));
 if(!videos.length){$('homeStatus').textContent='Choose a local video file to start playback.';return;}
 addVideos(videos);
 const f=videos[0],key=JSON.stringify([f.name,f.size,f.lastModified]);
 const i=playlist.findIndex(x=>x.key===key);
 if(i>=0){load(i);if(subs.length)addSubs(subs);}
}
(()=>{
 recentAll=true;drawHistory();
 $('recentToggle').hidden=true;
 $('quickStream').onclick=()=>$('videoFiles').click();
 const picker=$('videoFiles'),old=picker.onchange;
 picker.onchange=e=>{if(document.body.dataset.screen==='home'){quickHomeImport([...picker.files]);picker.value=''}else old.call(picker,e)};
 // Keep home introductory copy stable instead of displaying a giant filename.
 const oldDraw=drawHome5;
 drawHome5=function(){oldDraw();$('heroTitle').textContent='Your cinema. Your way.';$('heroDesc').textContent='Watch your own videos, privately and offline.';$('heroArt').style.backgroundImage='';$('homeStatus').textContent='';};
 // Prior versions write an import status before load; suppress stale home status on return.
 drawHome5();
})();
