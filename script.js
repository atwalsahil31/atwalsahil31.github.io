(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Scroll progress bar */
  const bar = document.querySelector('.progress');
  const onScroll = () => {
    const h = document.documentElement;
    const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    bar.style.transform = `scaleX(${p})`;
    document.querySelector('.nav').classList.toggle('scrolled', h.scrollTop > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Reveal-on-scroll */
  const targets = document.querySelectorAll('.section-head, .pillar, .project, .timeline li, .contact-lede, .contact-list li');
  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 3) * 90}ms`;
  });
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach((el) => io.observe(el));
  } else {
    targets.forEach((el) => el.classList.add('in'));
  }

  /* Rotating focus areas */
  const roles = ['Machine Translation', 'Recommender Systems', 'Large Language Models', 'Apache Spark', 'Web Development'];
  const roleEl = document.getElementById('role');
  if (roleEl && !reduce) {
    let i = 0;
    setInterval(() => {
      roleEl.classList.add('out');
      setTimeout(() => {
        i = (i + 1) % roles.length;
        roleEl.textContent = roles[i];
        roleEl.classList.remove('out');
      }, 350);
    }, 2600);
  }

  /* Neural-network constellation background */
  const canvas = document.getElementById('net');
  const ctx = canvas.getContext('2d');
  let w, h, dpr, nodes = [], raf;
  const mouse = { x: -9999, y: -9999 };
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  let ink = css('--net-node'), line = css('--net-line');

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(90, Math.round((w * h) / 16000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 1
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const max = 140;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (!reduce) {
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        const dx = mouse.x - a.x, dy = mouse.y - a.y, d = Math.hypot(dx, dy);
        if (d < 180) { a.x += dx * 0.004; a.y += dy * 0.004; }
      }
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < max) {
          ctx.globalAlpha = (1 - d / max) * 0.55;
          ctx.strokeStyle = line;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = ink;
    nodes.forEach((n) => { ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill(); });
    if (!reduce) raf = requestAnimationFrame(draw);
  };

  window.addEventListener('resize', () => { cancelAnimationFrame(raf); resize(); draw(); });
  window.addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  window.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf); else if (!reduce) draw();
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    ink = css('--net-node'); line = css('--net-line');
  });

  resize();
  draw();
})();
