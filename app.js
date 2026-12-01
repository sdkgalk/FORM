'use strict';

function openOverlay(id) { $6(id).classList.add('active'); }
function closeOverlay(id) { $6(id).classList.remove('active'); }

const guide = $6('guide');
function showGuide() { if (!guide.open) guide.showModal(); }
function rememberGuide() {
  try { localStorage.setItem('formai_guide_v8', 'seen'); } catch {}
}
guide.addEventListener('submit', rememberGuide);
guide.addEventListener('cancel', rememberGuide);
try { if (!localStorage.getItem('formai_guide_v8')) showGuide(); }
catch { showGuide(); }

function showLegacyAi() {
  const root = $6('previousAi');
  root.replaceChildren();
  if (trainingKey !== V6KEY) return;
  let previous;
  try { previous = JSON.parse(localStorage.getItem('formai_state_v2'))?.HISTORY; } catch {}
  if (!Array.isArray(previous) || !previous.length) return;
  const details = document.createElement('details');
  details.className = 'v6card';
  const heading = document.createElement('summary');
  heading.textContent = '舊版 AI 攝影機紀錄（本機）';
  details.append(heading);
  for (const row of previous) {
    if (!row || typeof row !== 'object') continue;
    const line = document.createElement('p');
    line.textContent = [row.name, row.date, row.detail].filter(Boolean).join(' · ');
    details.append(line);
  }
  root.append(details);
}

nav6('pg-home');
showLegacyAi();
if (location.protocol !== 'file:' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(console.warn);
}

