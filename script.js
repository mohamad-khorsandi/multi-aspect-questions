const copyIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3"/></svg>';
const fa = n => new Intl.NumberFormat('fa-IR').format(n);
const container = document.getElementById('categories');
const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2200);
}
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try { await navigator.clipboard.writeText(text); return; } catch (_) { /* use fallback */ }
  }
  const field = document.createElement('textarea');
  field.value = text;
  field.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
  document.body.appendChild(field);
  field.select();
  const ok = document.execCommand('copy');
  field.remove();
  if (!ok) throw new Error('Copy failed');
}
document.getElementById('total').textContent = `${fa(groups.reduce((sum, group) => sum + group.questions.length, 0))} پرسش`;
groups.forEach(group => {
  const section = document.createElement('section');
  section.className = 'category';
  section.innerHTML = `<div class="category-header"><span class="category-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${group.icon}</svg></span><h3></h3><span class="count">${fa(group.questions.length)} پرسش</span></div><div class="questions"></div>`;
  section.querySelector('h3').textContent = group.title;
  const list = section.querySelector('.questions');
  group.questions.forEach((question, index) => {
    const row = document.createElement('article');
    row.className = 'question';
    row.innerHTML = `<span class="number">${fa(index + 1)}</span><p class="question-text"></p><button class="copy" type="button" aria-label="کپی پرسش ${fa(index + 1)}">${copyIcon}<span class="label">کپی</span></button>`;
    row.querySelector('p').textContent = question;
    const button = row.querySelector('button');
    let resetTimer;
    button.addEventListener('click', async () => {
      try {
        await copyText(question);
        button.classList.add('copied');
        button.querySelector('.label').textContent = 'کپی شد';
        showToast('پرسش کپی شد');
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          button.classList.remove('copied');
          button.querySelector('.label').textContent = 'کپی';
        }, 2200);
      } catch (_) { showToast('کپی انجام نشد. متن پرسش را انتخاب کنید.'); }
    });
    list.appendChild(row);
  });
  container.appendChild(section);
});
