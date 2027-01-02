// Follow bookmarks saved when the guides were sections on the homepage.
const oldSections = new Map([
  ['#games', 'blog.html'],
  ['#start', 'getting-started.html'],
  ['#payments', 'wallet.html'],
  ['#faq', 'faq.html']
]);

function followGuideBookmark() {
  const page = oldSections.get(window.location.hash);
  if (page) window.location.replace(page + window.location.search);
}

followGuideBookmark();
window.addEventListener('hashchange', followGuideBookmark);
