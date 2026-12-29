/* Bell Session v1.8 audio repair. Loads after the existing app.js. */
(function(){'use strict';
const KEY='bell-session-chime-v18';
const OPTIONS=[['warm_wood','Warm woodblock'],['soft_bell','Soft bell'],['deep_gong','Deep gong']];
let choice=localStorage.getItem(KEY)||'warm_wood';
let player=null;let primed=false;let busy=false;
function getPlayer(){if(!player){player=new Audio('./'+choice+'.wav');player.preload='auto';player.volume=.75;}return player}
function selectChoice(v){if(!OPTIONS.some(o=>o[0]===v))return;choice=v;localStorage.setItem(KEY,v);if(player){player.pause();player=null}getPlayer().load()}
async function playSound(){const a=getPlayer();try{a.pause();a.currentTime=0;await a.play();primed=true;return true}catch(err){console.warn('Bell Session chime playback blocked',err);const msg=document.getElementById('sound-result');if(msg)msg.textContent='Audio blocked: check Edge site sound permissions, device volume, and media output. '+err.message;return false}}
// The original test button called unlockAudio() and softCue() in sequence.
// Override both: do not check AudioContext.state before attempting playback.
window.unlockAudio=function(){getPlayer();};
window.softCue=function(){void playSound();};
// Existing app.js function declarations are global; assignment updates the binding.
try{unlockAudio=window.unlockAudio;softCue=window.softCue}catch(e){console.warn('Audio hook unavailable',e)}
function addSettings(){const root=document.getElementById('view');if(!root||!document.getElementById('audio')||document.getElementById('sound-choice'))return;const label=document.createElement('label');label.textContent='EMOM chime';const select=document.createElement('select');select.id='sound-choice';for(const [id,name] of OPTIONS){let opt=document.createElement('option');opt.value=id;opt.textContent=name;opt.selected=id===choice;select.append(opt)}label.append(select);const note=document.createElement('p');note.className='muted';note.id='sound-result';note.setAttribute('role','status');note.textContent='Choose a sound, then tap Test chime. Set completion remains silent.';const test=document.createElement('button');test.type='button';test.textContent='Play selected chime';test.className='primary wide';test.id='play-selected-chime';const audioSetting=document.getElementById('audio').closest('label');audioSetting.after(label,test,note);select.addEventListener('change',()=>{selectChoice(select.value);note.textContent='Selected '+select.options[select.selectedIndex].textContent+'. Tap Play selected chime.'});test.addEventListener('click',async()=>{note.textContent='Playing '+select.options[select.selectedIndex].textContent+'…';const ok=await playSound();if(ok)note.textContent='Played '+select.options[select.selectedIndex].textContent+'. If silent, check Edge and device output volume.'})}
const observer=new MutationObserver(()=>addSettings());observer.observe(document.documentElement,{subtree:true,childList:true});addSettings();
// Prime audio on the Start workout gesture. Browser restrictions may still apply
// when screen is locked or the app is backgrounded.
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="start"]');if(b){const a=getPlayer();a.load();/* do not emit a sound at start; existing minute cue follows */}},true);
})();
