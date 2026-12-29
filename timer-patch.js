/* Bell Session v1.9: 10-second preparation countdown for timed sessions. */
(function(){'use strict';const DELAY=10000;const GREEN='#b7ff42';
const originalCue=window.softCue;
window.softCue=function(){try{if(state.active&&Date.now()<state.active.start)return}catch{}if(typeof originalCue==='function')return originalCue()};
try{softCue=window.softCue}catch{}
function isTimed(a){return !!(a&&a.spec&&Number(a.spec.duration)>0)}
function showCountdown(){const a=state.active;const root=document.getElementById('view');if(!root)return;let overlay=document.getElementById('prep-countdown');if(!isTimed(a)||Date.now()>=a.start){if(overlay)overlay.remove();return}if(!overlay){overlay=document.createElement('section');overlay.id='prep-countdown';overlay.setAttribute('role','timer');overlay.setAttribute('aria-label','Prepare for timed workout');overlay.style.cssText='background:#1b2a1d;border:3px solid '+GREEN+';border-radius:18px;padding:22px;margin:14px 0;text-align:center;color:'+GREEN+';box-shadow:0 0 0 3px #b7ff4215';overlay.innerHTML='<div style="font-size:18px;font-weight:800;letter-spacing:.1em">GET READY</div><div id="prep-number" style="font-size:clamp(78px,19vw,135px);font-weight:900;line-height:1.15;font-variant-numeric:tabular-nums">10</div><div style="font-size:17px;color:#e7ffcb">Workout begins when the countdown reaches zero</div>';root.prepend(overlay)}const n=Math.max(1,Math.ceil((a.start-Date.now())/1000));const number=overlay.querySelector('#prep-number');if(number)number.textContent=n;root.querySelectorAll('[data-act]').forEach(b=>{if(b.dataset.act!=='discard'){b.disabled=true;b.setAttribute('aria-disabled','true')}})}
// Existing app.js starts the session in the target phase of the click event.
// Defer until that handler finishes, then move the start time 10 seconds forward.
document.addEventListener('click',e=>{const b=e.target.closest('[data-act="start"]');if(!b||b.disabled)return;queueMicrotask(()=>{try{const a=state.active;if(!isTimed(a)||a.prepVersion==='v19')return;a.start+=DELAY;a.prepVersion='v19';a.lastMinute=-1;save();showCountdown()}catch(err){console.error('Preparation timer failed',err)}})},true);
// Restore normal controls at the start by re-rendering once. The timer's original
// timekeeping now begins at the adjusted start timestamp, without shortening work.
let finished=null;setInterval(()=>{try{const a=state.active;if(!isTimed(a)){finished=null;showCountdown();return}if(Date.now()<a.start){showCountdown();return}if(a.prepVersion==='v19'&&finished!==a.start){finished=a.start;const overlay=document.getElementById('prep-countdown');if(overlay)overlay.remove();render()}}catch(err){console.warn('Countdown update',err)}},100);
})();
