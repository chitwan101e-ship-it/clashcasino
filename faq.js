const faqFilters = document.querySelectorAll('[data-faq-filter]');
const faqSearch = document.querySelector('#faq-search');
const faqItems = Array.from(document.querySelectorAll('#faq-list details'));
const faqCount = document.querySelector('#faq-count');
let faqTopic = 'all';
function updateFaq() {
  const query = faqSearch.value.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  let visible = 0;
  for (const item of faqItems) {
    const text = (item.querySelector('summary').textContent + ' ' + item.querySelector('p').textContent).toLowerCase();
    const matchTopic = faqTopic === 'all' || item.dataset.faq === faqTopic;
    const compactText = text.replace(/[^a-z0-9]/g, '');
    const matchQuery = query.every(word => compactText.includes(word));
    item.hidden = !(matchTopic && matchQuery);
    if (!item.hidden) visible++;
  }
  faqCount.textContent = visible ? visible + (visible === 1 ? ' question' : ' questions') : 'No matches. Try another word or choose All.';
}
faqFilters.forEach((filter) => {
  filter.addEventListener('click', () => {
    faqTopic = filter.dataset.faqFilter;
    faqFilters.forEach((option) => option.setAttribute('aria-pressed', String(option === filter)));
    updateFaq();
  });
});
faqSearch.addEventListener('input', updateFaq);
updateFaq();

function openLinkedQuestion() {
  const question = document.getElementById(location.hash.slice(1));
  if (!question || !faqItems.includes(question)) return;
  if (question.hidden) {
    faqSearch.value = '';
    faqFilters[0].click();
  }
  question.open = true;
}
openLinkedQuestion();
window.addEventListener('hashchange', openLinkedQuestion);
