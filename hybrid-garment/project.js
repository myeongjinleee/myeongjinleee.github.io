// Fills the video slots and link buttons from MEDIA and LINKS in index.html.
{
  // Preview mode: only on your own computer. Add ?public to see what visitors see.
  const preview = ['localhost', '127.0.0.1'].includes(location.hostname) && !location.search.includes('public');

  for (const slot of document.querySelectorAll('[data-media]')) {
    const src = MEDIA[slot.dataset.media];
    if (!src) {
      slot.className = 'missing';
      slot.textContent = `${slot.dataset.note} (set "${slot.dataset.media}" in index.html)`;
      continue;
    }
    const id = src.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/);
    const el = document.createElement(id ? 'iframe' : 'video');
    if (id) {
      el.src = 'https://www.youtube-nocookie.com/embed/' + id[1];
      el.title = slot.dataset.note;
      el.allow = 'encrypted-media; picture-in-picture';
      el.allowFullscreen = true;
      el.loading = 'lazy';
    } else {
      el.controls = true;
      el.playsInline = true;
      el.preload = 'metadata';
      if ('loop' in slot.dataset) {
        el.muted = el.loop = true;
        el.autoplay = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      }
      el.src = src;
    }
    slot.append(el);
  }

  // Hide whatever depends only on videos that have not been added yet.
  for (const el of document.querySelectorAll('[data-if]')) {
    el.hidden = !preview && !el.dataset.if.split(' ').some(k => MEDIA[k]);
  }
  for (const el of document.querySelectorAll('[data-link]')) {
    const url = LINKS[el.dataset.link];
    if (url) el.href = url; else el.hidden = true;
  }

  const copy = document.getElementById('copy');
  copy.onclick = async () => {
    await navigator.clipboard.writeText(document.getElementById('bibtex').textContent);
    copy.textContent = 'Copied!';
    setTimeout(() => copy.textContent = 'Copy', 1500);
  };
}
