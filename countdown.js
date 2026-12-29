/* Bell Session 1.10 countdown repair: attach to the actual workout state after Start. */
(function(){'use strict';
const PREP_MS=10000, COLOR='#b7ff42';let lastSession=null, finishedSession=null;
function current(){try{return state.active}catch{return null}}
function timed(a){return a&&a.spec&&Number(a.spec.duration)>0}
function saveState(){try{save()}catch(e){console.warn('Countdown save',e)}}
function prepare(a){if(!timed(a)||a.prepV110)return; a.prepV110=true;a.start=Date.now()+PREP_MS;a.lastMinute=-1;lastSession=a;saveState();draw()}
// Deliberately wait until the existing app's click handler has created state.active.
// A microtask in capture phase could run before that handler in some browsers.
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-act="start"]');if(!b||b.disabled)return;setTimeout(()=>{const a=current();if(timed(a))prepare(a)},0)},false);
function draw(){const a=current(),root=document.getElementById('view');if(!root)return;let box=document.getElementById('prep-v110');if(!timed(a)||!a.prepV110||Date.now()>=a.start){if(box)box.remove();return}if(!box){box=document.createElement('section');box.id='prep-v110';box.setAttribute('role','timer');box.style.cssText=`border:3px solid ${COLOR};background:#18291c;border-radius:20px;padding:22px;margin:14px 0;text-align:center;color:${COLOR}`;box.innerHTML='<div style="font-weight:800;font-size:19px;letter-spacing:.1em">GET READY</div><div id="prep-v110-number" style="font-size:clamp(80px,19vw,135px);font-weight:900;font-variant-numeric:tabular-nums;line-height:1.1">10</div><div style="font-size:16px;color:#e7ffcb">Timed workout starts at zero</div>';root.prepend(box)}const n=Math.max(1,Math.ceil((a.start-Date.now())/1000));box.querySelector('#prep-v110-number').textContent=n;root.querySelectorAll('[data-act]').forEach(b=>{if(b.dataset.act!=='discard')b.disabled=true})}
const priorCue=window.softCue;window.softCue=function(){const a=current();if(timed(a)&&a.prepV110&&Date.now()<a.start)return;if(typeof priorCue==='function')priorCue()};try{softCue=window.softCue}catch{}
setInterval(()=>{const a=current();if(!timed(a)||!a.prepV110){draw();return}if(Date.now()<a.start){draw();return}if(finishedSession!==a){finishedSession=a;document.getElementById('prep-v110')?.remove();try{render()}catch(e){console.error('Countdown transition',e)}}},100);
})();
