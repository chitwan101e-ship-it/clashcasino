const worldFilter = document.querySelector('#world-filter');
const worldCards = [...document.querySelectorAll('.world-card')];
const worldCount = document.querySelector('#world-count');
worldFilter.addEventListener('input', () => {
  const query = worldFilter.value.toLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;
  worldCards.forEach((card) => {
    const terms = (card.dataset.terms + " " + card.textContent).toLowerCase().replace(/[^a-z0-9]/g, '');
    card.hidden = !query.every(word => terms.includes(word.replace(/[^a-z0-9]/g, '')));
    if (!card.hidden) count++;
  });
  worldCount.textContent = count ? count + (count === 1 ? ' guide' : ' guides') : 'No matching guides. Try a game or platform name.';
});
