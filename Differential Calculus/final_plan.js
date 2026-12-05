// The day-by-day plan to the Math 101 final. Used by index.html and past_finals.html.
// Ticks live in localStorage 'math101-pf' under .plan, keyed by the day label.
const FINAL_PLAN = [
  ['2026-12-05', 'Sat 5 Dec', 'p1445-1', '⏱ 1445 T1, timed. Your starting point: don’t worry about the score. Evening: redo everything in My review'],
  ['2026-12-06', 'Sun 6 Dec', 'p1445-2', '⏱ 1445 T2, timed. Evening: redo everything in My review'],
  ['2026-12-07', 'Mon 7 Dec', 'p1446-1', '⏱ 1446 T1, timed. Evening: My review, then all curve sketches (By topic → Curve sketching)'],
  ['2026-12-08', 'Tue 8 Dec', 'p1446-2', '⏱ 1446 T2, timed. Evening: redo everything in My review'],
  ['2026-12-09', 'Wed 9 Dec', 'p1447-2', '⏱ 1447 T2, your teacher’s paper (do it earlier if they go over it in class). Evening: redo everything in My review'],
  ['2026-12-10', 'Thu 10 Dec', 'mockA', '⏱ ★ Mock A, timed. Evening: My review, everything not mastered'],
  ['2026-12-11', 'Fri 11 Dec', 'pred', '⏱ ★ Predicted, timed. Evening: My review (dy/dx and Limits first)'],
  ['2026-12-12', 'Sat 12 Dec', 'mockB', '⏱ ★ Mock B (the hardest one), timed. Evening: redo everything in My review'],
  ['2026-12-13', 'Sun 13 Dec', 'mockC', '⏱ ★ Mock C, timed. Evening: get My review to zero'],
  ['2026-12-14', 'Mon 14 Dec', 'p1447-1', '🎯 Dress rehearsal: official 1447 T1 at the real exam time, real conditions. Target 46+'],
  ['2026-12-15', 'Tue 15 Dec', 'review', 'Light day: only My review (read all your notes) + the 46 rules. No new papers. Pack pens and ID. Sleep early.'],
  ['2026-12-16', 'Wed 16 Dec', null, 'EXAM. Bismillah 💪', true]
];
const FINAL_DATE = '2026-12-16';

function planToday() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function planDaysLeft() {
  const [y, m, d] = FINAL_DATE.split('-').map(Number), t = new Date();
  return Math.round((new Date(y, m - 1, d) - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5);
}
// get(label) -> bool, set(label, bool); href(paperId) -> link for that paper
function renderFinalPlan(el, get, set, href) {
  const today = planToday();
  el.innerHTML = FINAL_PLAN.map(([iso, d, pid, w, ex]) => {
    const cls = [ex ? 'exam' : '', get(d) ? 'done' : '', iso === today ? 'today' : '', iso < today ? 'past' : ''].filter(Boolean).join(' ');
    const box = ex ? '<span></span>' : `<input type="checkbox" data-d="${d}" ${get(d) ? 'checked' : ''} aria-label="Done: ${d}">`;
    const go = pid ? ` <a class="plango" href="${href(pid)}">open →</a>` : '';
    return `<li class="${cls}">${box}<span class="d">${d}${iso === today ? '<b class="todaytag">TODAY</b>' : ''}</span><span class="w">${w}${go}</span></li>`;
  }).join('');
  el.addEventListener('change', e => {
    const d = e.target.dataset.d; if (!d) return;
    set(d, e.target.checked); e.target.closest('li').classList.toggle('done', e.target.checked);
  });
}
