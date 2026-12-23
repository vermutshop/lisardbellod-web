// Some personal posts from the old blog still have photos on third-party hosts.
// Keep even a partial gallery. Supply one local illustration only if all originals fail.
(() => {
  const template = document.getElementById('archive-photo');
  const body = document.querySelector('.blog-article-content');
  if (!template || !body) return;

  // blog-image-fallback.js removes an unavailable image, including a lazy-loaded one.
  const check = () => {
    if (body.querySelector('img')) return;
    observer.disconnect();
    for (const note of body.querySelectorAll('.blog-image-unavailable')) {
      const row = note.closest('p');
      note.remove();
      if (row && !row.textContent.trim() && !row.querySelector('a[href], video, iframe')) row.remove();
    }
    template.replaceWith(template.content.cloneNode(true));
  };
  const observer = new MutationObserver(check);
  observer.observe(body, { childList: true, subtree: true });
  check();
})();
