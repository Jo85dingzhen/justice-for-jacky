/* Commemorative illustration. All coordinates follow the original 840 × 1050 portrait.
   A separate canvas leaves the archival image and its fallback untouched. */
(async () => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const query = new URLSearchParams(location.search);
  const key = 'jl-memorial-last-shown';
  const interval = 12 * 60 * 60 * 1000;
  // City shares are entry points. Other fragments go straight to their section.
  const sectionLink = location.hash && !location.hash.startsWith('#c-');
  const navigation = performance.getEntriesByType('navigation')[0]?.type;
  // Refresh and history traversal never start a new viewing window.
  if (navigation === 'reload' || navigation === 'back_forward' ||
      motion.matches || sectionLink || !window.HTMLDialogElement ||
      !HTMLDialogElement.prototype.showModal) return;
  let english;
  try {
    english = (query.get('lang') || localStorage.getItem('jl-lang')) === 'en';
  } catch { return; }

  const dialog = document.createElement('dialog');
  dialog.id = 'memorial';
  dialog.setAttribute('aria-label', english ? 'Memorial animation' : '纪念动画');
  dialog.innerHTML = `
    <figure>
      <canvas width="840" height="1050" aria-hidden="true"></canvas>
      <figcaption><b lang="zh">梁杰财</b><span lang="en">Jie Cai “Jacky” Liang</span></figcaption>
    </figure>
    <button type="button" lang="en" aria-label="skip" autofocus>skip　→</button>`;
  const canvas = dialog.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Check and record together so two city links opened at once share one viewing.
  // Skipping counts. Visits during the interval do not extend it.
  function claimOpening() {
    const now = Date.now();
    const last = Number(localStorage.getItem(key));
    if (last > 0 && last <= now && now - last < interval) return false;
    localStorage.setItem(key, String(now));
    return true;
  }
  try {
    const play = navigator.locks
      ? await navigator.locks.request(key, claimOpening)
      : claimOpening();
    if (!play) return;
  } catch {
    // If storage is blocked, avoid showing the opening on every visit.
    return;
  }

  const caption = dialog.querySelector('figcaption');
  const skip = dialog.querySelector('button');
  caption.style.opacity = '0';
  const portrait = new Image();
  let frame, timeout, start;
  function finish() {
    clearTimeout(timeout);
    cancelAnimationFrame(frame);
    motion.removeEventListener('change', finish);
    window.removeEventListener('pagehide', finish);
    window.removeEventListener('hashchange', finish);
    portrait.onload = portrait.onerror = null;
    dialog.close();
    dialog.remove();
  }
  dialog.onclick = dialog.oncancel = finish;
  motion.addEventListener('change', finish);
  window.addEventListener('pagehide', finish);
  window.addEventListener('hashchange', finish);
  document.body.append(dialog);
  dialog.showModal();
  if (getComputedStyle(dialog).position !== 'fixed' || !dialog.querySelector('canvas').clientWidth) return finish();
  timeout = setTimeout(finish, 1500); // Never block reading on an unavailable image.
  portrait.onerror = finish;
  portrait.onload = () => {
    clearTimeout(timeout);
    timeout = setTimeout(finish, 5300);
    const illustration = makeIllustration();
    const render = now => {
      start ??= now;
      const t = (now-start)/1000;
      if (t >= 4.55) return finish();
      ctx.clearRect(0,0,840,1050);
      ctx.globalAlpha = ease(0,.78,t);
      ctx.drawImage(illustration,0,0);
      if (t > 1.25) drawTear(t);
      caption.style.opacity = ease(.38,1.03,t) * (1-ease(3.02,3.93,t));
      if (t >= 3.46) {
        skip.style.opacity = 1-ease(3.46,3.87,t);
      }
      if (t >= 3.88) {
        if (!dialog.classList.contains('leaving')) {
          dialog.classList.add('leaving');
          document.body.classList.add('portrait-return');
        }
        dialog.style.opacity = 1-ease(3.88,4.55,t);
      }
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
  };

  const clamp = a => Math.max(0,Math.min(1,a));
  function ease(a,b,x) {
    const p = clamp((x-a)/(b-a));
    return p*p*(3-2*p);
  }
  // Use a fine crossed screen to give the highlights the texture of a printed portrait.
  function makeIllustration() {
    const plate = document.createElement('canvas');
    plate.width=840; plate.height=1050;
    const c = plate.getContext('2d',{willReadFrequently:true});
    c.drawImage(portrait,0,0);
    const image = c.getImageData(0,0,840,1050), pixels = image.data;
    for (let y=0; y<1050; y++) {
      const shoulder = 1-ease(784,1040,y);
      for (let x=0; x<840; x++) {
        const i=4*(840*y+x);
        const light=clamp((pixels[i]-9)/221);
        const screen=Math.sin(.88*x+.37*y)*Math.sin(.88*y-.37*x);
        const shade=clamp(light + (screen*.09 + (Math.random()-.5)*.255)*Math.sin(Math.PI*light));
        const v=shade*shoulder*ease(0,85,x)*ease(840,755,x);
        pixels[i]=9+228*v; pixels[i+1]=10+226*v; pixels[i+2]=11+220*v;
      }
    }
    c.putImageData(image,0,0);
    return plate;
  }

  // A bead pools against the lower lid before gravity takes it down the cheek.
  function drawTear(t) {
    const pool=ease(1.25,1.84,t), fall=clamp((t-1.76)/1.12);
    const d=fall*fall*(1.65-.65*fall);
    const point=u=>[503+28*(1-Math.exp(-u*4))+9*u,512+174*u];
    const [x,y]=point(d);
    ctx.save();
    ctx.lineCap='round';
    ctx.globalAlpha=pool*(1-ease(2.82,3.29,t));
    ctx.beginPath();ctx.moveTo(478,519);ctx.quadraticCurveTo(495,514,517,508);
    ctx.lineWidth=2;ctx.strokeStyle='rgba(255,255,250,.50)';ctx.stroke();
    ctx.fillStyle='#fff';
    ctx.beginPath();ctx.arc(505,510,1.9,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.arc(321,547,1.55,0,Math.PI*2);ctx.fill();
    // Two narrow highlights on the wet track, strongest just above the bead.
    for(const [offset,width,color] of [[1,7,'rgba(25,24,23,.27)'],[-1,2.7,'rgba(255,255,253,.70)'],[3,1,'rgba(255,255,250,.34)']]) {
      const gradient=ctx.createLinearGradient(0,507,0,y+1);
      gradient.addColorStop(0,'rgba(255,255,255,.12)');gradient.addColorStop(1,color);
      ctx.strokeStyle=gradient;ctx.lineWidth=width;
      ctx.beginPath();
      for(let i=0;i<=40;i++) {
        const [tx,ty]=point(d*i/40);
        ctx.lineTo(tx+offset+.55*Math.sin(i*d*.56),ty);
      }
      ctx.stroke();
    }
    ctx.translate(x,y);
    ctx.rotate(-.4*Math.exp(-d*5));
    ctx.scale(.45+.67*pool, .2+.78*pool+.34*fall);
    ctx.beginPath();
    ctx.moveTo(0,-13);ctx.bezierCurveTo(1,-9,8,-4,8,2);
    ctx.bezierCurveTo(8,13,-8,13,-8,2);
    ctx.bezierCurveTo(-8,-4,-2,-7,0,-13);
    const lens=ctx.createRadialGradient(-2,-2,1,0,1,9);
    lens.addColorStop(0,'rgba(244,244,237,.35)');
    lens.addColorStop(.63,'rgba(90,89,83,.5)');
    lens.addColorStop(.82,'rgba(250,250,248,.9)');
    lens.addColorStop(1,'rgba(36,34,31,.8)');
    ctx.fillStyle=lens;ctx.fill();
    ctx.strokeStyle='rgba(36,33,31,.52)';ctx.lineWidth=1.2;ctx.stroke();
    ctx.fillStyle='#fff';
    ctx.beginPath();ctx.ellipse(-3,-3,1.9,3.4,.42,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.arc(2,6,1.6,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }

  portrait.src = 'assets/jacky.jpg';
})();
