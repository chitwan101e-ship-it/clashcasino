// The list is HTML so every platform and title can be read without JavaScript.
const titleSearch = document.querySelector('#title-search');
const platformChoice = document.querySelector('#platform-choice');
const statusText = document.querySelector('#found');
const fold = text => text.toLowerCase().replace(/\band\b/g, '').replace(/[^a-z0-9]/g, '');
const groups = Array.from(document.querySelectorAll('.match-group'), group => ({
  group,
  count: group.querySelector('summary span'),
  entries: Array.from(group.querySelectorAll('li'), item => ({
    item,
    terms: fold(item.textContent)
  }))
}));

function filterTitles() {
  const query = fold(titleSearch.value);
  const selected = platformChoice.value;
  let total = 0;
  let visibleGroups = 0;
  for (const {group, count, entries} of groups) {
    const eligible = !selected || selected === group.dataset.platform;
    let num = 0;
    for (const {item, terms} of entries) {
      item.hidden = !eligible || !terms.includes(query);
      if (!item.hidden) num++;
    }
    count.textContent = num;
    group.hidden = num === 0;
    group.open = num > 0 && Boolean(query || selected);
    if (num) visibleGroups++;
    total += num;
  }
  statusText.textContent = total
    ? total + (total === 1 ? ' listing' : ' listings') + ' across ' + visibleGroups +
      (visibleGroups === 1 ? ' platform' : ' platforms')
    : 'No matches. Try part of the title or reset the filters.';
}

const initialFilters = new URLSearchParams(location.search);
titleSearch.value = initialFilters.get('q') || '';
platformChoice.value = initialFilters.get('platform') || '';
if (!platformChoice.value) platformChoice.value = '';
document.querySelector('.find-fields').hidden = false;
titleSearch.addEventListener('input', filterTitles);
platformChoice.addEventListener('change', filterTitles);
document.querySelector('#clear-results').addEventListener('click', () => {
  titleSearch.value = '';
  platformChoice.value = '';
  filterTitles();
  titleSearch.focus();
});
filterTitles();
