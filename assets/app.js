// Xerxes (operator) / Yenni / Zordic (bot agents) — complex diagnostics window.
// Default: built-in SIMULATED model. Optional: operator pastes a fine-grained,
// read-only GitHub token (memory only, never stored) to read diagnostics/models.json
// from the PRIVATE backend repository. external_actions_enabled stays false.
const PRIVATE_REPO = 'SUPRANODE00/xerxes-yenni-zordic-private-backend';
const SIMULATED = {
  state: 'SIMULATED', external_actions_enabled: false, human_approval_required: true,
  operator: { name: 'Xerxes', role: 'operator', potential: { a: 9, b: 5 } },
  agents: [
    { name: 'Yenni', role: 'bot-agent/device-status-model', potential: { a: 5, b: 7 } },
    { name: 'Zordic', role: 'bot-agent/hosting-database-model', potential: { a: 7, b: 5 } },
  ],
};
let granted = false, pulses = 0;
const $ = id => document.getElementById(id);
const log = s => { $('log').textContent += '\n' + s; };
const fmt = z => `${z.a >= 0 ? '+' : ''}${z.a}${z.b >= 0 ? '+' : ''}${z.b}i`;

function render(model, source) {
  const nodes = [model.operator, ...model.agents];
  const total = nodes.reduce((t, n) => ({ a: t.a + n.potential.a, b: t.b + n.potential.b }), { a: 0, b: 0 });
  $('diag').innerHTML = nodes.map(n =>
    `<div class="row"><b>${n.name}</b><span>z = ${fmt(n.potential)} · |z| ${Math.hypot(n.potential.a, n.potential.b).toFixed(2)} · phase ${(Math.atan2(n.potential.b, n.potential.a) * 180 / Math.PI).toFixed(1)}°</span></div>`).join('')
    + `<div class="row"><b>Total potential</b><span>z = ${fmt(total)} · |z| ${Math.hypot(total.a, total.b).toFixed(2)}</span></div>`
    + `<div class="row"><b>Source</b><span>${source}</span></div>`;
}

async function readPrivateBackend() {
  const token = $('token').value.trim();
  if (!token) { log('[zordic] No token — staying on SIMULATED model.'); return; }
  if (!granted) { log('[xerxes] Held — grant in-tab consent first.'); return; }
  try {
    const r = await fetch(`https://api.github.com/repos/${PRIVATE_REPO}/contents/diagnostics/models.json`,
      { headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github.raw+json' } });
    if (!r.ok) throw new Error(`GitHub API ${r.status}`);
    render(await r.json(), 'PRIVATE BACKEND · read-only, operator token in-tab');
    log('[zordic] Private backend diagnostics loaded read-only. Token not stored.');
  } catch (e) { log(`[zordic] Private read failed (${e.message}). SIMULATED model retained.`); }
  $('token').value = '';
}

$('grant').onclick = () => { granted = true; $('consent').textContent = 'GRANTED · IN-TAB ONLY'; log('[xerxes] Consent granted in-tab. External actions still disabled.'); };
$('stop').onclick = () => { granted = false; $('consent').textContent = 'REVOKED'; $('token').value = ''; render(SIMULATED, 'SIMULATED'); log('[xerxes] STOP — consent revoked, token cleared, agents held.'); };
$('pulse').onclick = () => { pulses++; log(granted ? `[pulse ${pulses}] Yenni: device shape OK (redacted). Zordic: hosting shape OK (redacted).` : `[pulse ${pulses}] Held — Xerxes consent required first.`); };
$('read').onclick = readPrivateBackend;
render(SIMULATED, 'SIMULATED · built-in model');
