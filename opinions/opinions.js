const formatNumber = n => new Intl.NumberFormat('fa-IR').format(n);
const target = document.getElementById('opinion-categories');
let questionIndex = 0;
const placeholderIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m4 17 5-5 4 4 3-3 5 5"/></svg>';

document.getElementById('opinion-total').textContent = `${formatNumber(opinionData.length)} پرسش`;

function makeOpinionCard(opinion, index) {
  const card = document.createElement('article');
  card.className = 'opinion-card';
  const picture = document.createElement('div');
  picture.className = 'opinion-picture';
  picture.innerHTML = placeholderIcon;
  picture.setAttribute('aria-hidden', 'true');
  if (opinion.image) {
    const img = document.createElement('img');
    img.src = opinion.image;
    img.alt = opinion.title || 'تصویر دیدگاه';
    picture.removeAttribute('aria-hidden');
    img.addEventListener('load', () => { picture.replaceChildren(img); });
    img.addEventListener('error', () => { picture.innerHTML = placeholderIcon; picture.setAttribute('aria-hidden', 'true'); });
  }
  const content = document.createElement('div');
  content.className = 'opinion-content';
  const title = document.createElement('h4');
  title.textContent = opinion.title || `عنوان دیدگاه ${formatNumber(index + 1)}`;
  const text = document.createElement('p');
  text.textContent = opinion.text || 'توضیحات یا نقل‌قول در اینجا قرار می‌گیرد.';
  if (!opinion.text) text.classList.add('placeholder-text');
  content.append(title, text);
  card.append(picture, content);
  return card;
}

groups.forEach(group => {
  const section = document.createElement('section');
  section.className = 'category';
  const heading = document.createElement('div');
  heading.className = 'category-header';
  heading.innerHTML = `<span class="category-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${group.icon}</svg></span><h3></h3>`;
  heading.querySelector('h3').textContent = group.title;
  section.append(heading);
  const list = document.createElement('div');
  list.className = 'accordion-list';
  group.questions.forEach((question, localIndex) => {
    const id = questionIndex++;
    const entry = document.createElement('div');
    entry.className = 'opinion-entry';
    const details = document.createElement('details');
    details.className = 'opinion-accordion';
    const summary = document.createElement('summary');
    summary.innerHTML = `<span class="number">${formatNumber(localIndex + 1)}</span><span class="question-text"></span><button class="question-copy" type="button" aria-label="کپی پرسش"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3"/></svg><span>کپی</span></button><svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
    summary.querySelector('.question-text').textContent = question;
    const cards = document.createElement('div');
    cards.className = 'opinion-cards';
    (opinionData[id] || []).forEach((opinion, index) => cards.append(makeOpinionCard(opinion, index)));
    details.append(summary, cards);
    const copy = summary.querySelector('.question-copy');
    copy.setAttribute('aria-label', `کپی پرسش ${formatNumber(localIndex + 1)}`);
    copy.addEventListener('click', async event => {
      event.preventDefault();
      event.stopPropagation();
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(question);
        } else {
          const field = document.createElement('textarea');
          field.value = question;
          field.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
          document.body.append(field);
          field.select();
          const copied = document.execCommand('copy');
          field.remove();
          if (!copied) throw new Error('Copy failed');
        }
        copy.querySelector('span').textContent = 'کپی شد';
        copy.classList.add('copied');
        setTimeout(() => {
          copy.querySelector('span').textContent = 'کپی';
          copy.classList.remove('copied');
        }, 1800);
      } catch (_) {
        copy.querySelector('span').textContent = 'نشد';
        setTimeout(() => { copy.querySelector('span').textContent = 'کپی'; }, 1800);
      }
    });
    entry.append(details);
    list.append(entry);
  });
  section.append(list);
  target.append(section);
});
