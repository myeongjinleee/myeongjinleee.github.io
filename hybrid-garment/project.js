// Fills the demo video and link buttons from MEDIA and LINKS in index.html, and plays the clips.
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

  // Clips play while they are on screen; a click, Space or Enter pauses them.
  // With reduced motion they get normal controls and wait for the reader.
  const clips = document.querySelectorAll('video[loop]');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (const v of clips) v.controls = true;
  } else {
    const stopped = new Set();
    const seen = new IntersectionObserver(list => {
      for (const { target: v, isIntersecting } of list) {
        if (isIntersecting && !stopped.has(v)) v.play().catch(() => {}); else v.pause();
      }
    }, { threshold: .25 });
    for (const v of clips) {
      const toggle = () => {
        if (v.paused) { stopped.delete(v); v.play(); } else { stopped.add(v); v.pause(); }
      };
      v.onclick = toggle;
      v.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } };
      seen.observe(v);
    }
  }

  // Comparison carousels: swipe, arrows, or the names below the video.
  for (const box of document.querySelectorAll('.carousel')) {
    const slides = box.querySelector('.slides');
    const tabs = [...box.querySelectorAll('.tabs button')];
    const current = () => Math.round(slides.scrollLeft / slides.clientWidth);
    const go = i => slides.scrollTo({
      left: (i + tabs.length) % tabs.length * slides.clientWidth,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
    const mark = () => tabs.forEach((t, i) => i === current() ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'));
    tabs.forEach((t, i) => t.onclick = () => go(i));
    box.querySelector('.prev').onclick = () => go(current() - 1);
    box.querySelector('.next').onclick = () => go(current() + 1);
    slides.onscroll = mark;
    mark();
  }

  const copy = document.getElementById('copy');
  copy.onclick = async () => {
    await navigator.clipboard.writeText(document.getElementById('bibtex').textContent);
    copy.textContent = 'Copied!';
    setTimeout(() => copy.textContent = 'Copy', 1500);
  };
}
