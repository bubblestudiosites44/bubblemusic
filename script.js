const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const sheet = document.getElementById('sheet');
const menuBtn = document.getElementById('menuBtn');
const closeSheet = document.getElementById('closeSheet');
menuBtn.addEventListener('click', () => {
  const hidden = sheet.getAttribute('aria-hidden') === 'false';
  sheet.setAttribute('aria-hidden', String(hidden));
  sheet.setAttribute('aria-hidden', String(!hidden));
  sheet.style.opacity = hidden ? '1' : '';
});
closeSheet.addEventListener('click', () => sheet.setAttribute('aria-hidden', 'true'));

// Modal controls
const modal = document.getElementById('modal');
const openModal = document.getElementById('openModal');
const closeModal = document.getElementById('closeModal');
const cancelSub = document.getElementById('cancelSub');

function showModal(show = true){
  modal.setAttribute('aria-hidden', String(!show));
  if (show){
    // trap focus simply by focusing first input
    const input = modal.querySelector('input');
    if (input) input.focus();
  } else {
    menuBtn.focus();
  }
}

openModal && openModal.addEventListener('click', (e) => { e.preventDefault(); showModal(true); });
closeModal && closeModal.addEventListener('click', () => showModal(false));
cancelSub && cancelSub.addEventListener('click', () => showModal(false));

// Contact form handlers (simple, client-side)
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  const data = new FormData(f);
  // Basic UX: show success, reset
  alert(`Thanks, ${data.get('name') || 'there'}! Message received.`);
  f.reset();
});

document.getElementById('subForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  alert(`Subscribed: ${data.get('email')}`);
  showModal(false);
  e.target.reset();
});

document.getElementById('resetBtn').addEventListener('click', () => {
  document.getElementById('contactForm').reset();
});

// Smooth in-page links (sheet links)
document.querySelectorAll('.sheetList a[href^=\"#\"]').forEach(a=>{
  a.addEventListener('click', (ev)=>{
    ev.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({behavior:'smooth', block:'center'});
    sheet.setAttribute('aria-hidden','true');
  });
});

// Small accessibility: close modal/sheet with Escape
window.addEventListener('keydown', (e)=>{
  if (e.key === 'Escape'){
    if (modal.getAttribute('aria-hidden') === 'false') showModal(false);
    if (sheet.getAttribute('aria-hidden') === 'false') sheet.setAttribute('aria-hidden','true');
  }
});