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
    const dissolve = makeDissolve(illustration);
    const render = now => {
      start ??= now;
      const t = (now-start)/1000;
      if (t >= 4.55) return finish();
      ctx.clearRect(0,0,840,1050);
      ctx.globalAlpha = ease(0,.78,t);
      ctx.drawImage(illustration,0,0);
      // Short descent, brief pause and slower reopening. A slight offset avoids a mechanical blink.
      for (const eye of eyes) {
        const age = t-eye.delay;
        const closed = ease(.91,1.075,age) * (1-ease(1.14,1.42,age));
        if (closed > 0) eye.paint(closed);
      }
      if (t > 1.25) drawTear(t);
      if (t > 2.82) dissolve((t-2.82)/1.33);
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
    for (const eye of eyes) prepareLid(eye,pixels);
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

  // Local coordinates along each canthus-to-canthus axis. The lid covers the
  // stationary iris, with a rounded margin, a soft lash shadow and a moving fold.
  const eyes = [
    {x:249,y:567,angle:-.234,w:114,delay:0},
    {x:459,y:520,angle:-.19,w:119,delay:.012}
  ];
  function prepareLid(eye,source) {
    const {x,y,angle,w}=eye, co=Math.cos(angle), si=Math.sin(angle);
    const block = document.createElement('canvas');
    block.width=130; block.height=82;
    const g=block.getContext('2d');
    const img=g.createImageData(130,82);
    const samples=[];
    const value=(dx,dy)=>source[(840*Math.round(y+dx*si+dy*co)+Math.round(x+dx*co-dy*si))*4];
    for (let i=0; i<130*82; i++) {
      const dx=i%130-5,dy=Math.floor(i/130)-64;
      const u=(dx*co+dy*si)/w, h=dy*co-dx*si;
      if(u<=0 || u>=1) continue;
      const arc=4*u*(1-u);
      if(h < -39*arc-3 || h>12*arc+3) continue;
      // Sample this person's own skin above the lash line, outside the eye.
      const base=(value(u*w,-31*arc-4)+value(u*w,-32*arc-4)+value(u*w,-30*arc-4))/3;
      samples.push({i:i*4,h,arc,base,grain:Math.random()-.5});
    }
    eye.paint=p=>{
      for(const {i,h,arc,base,grain} of samples) {
        const lower=(8-4*p)*arc, edge=(-23+27*p)*arc;
        const distance=h-edge;
        const upperCoverage=1-ease(-1,3,distance);
        const lowerCoverage=ease(lower-2,lower+3,h);
        const shadow=Math.exp(-distance*distance/17);
        const fold=Math.exp(-Math.pow((distance+13+5*p)/4,2));
        const highlight=Math.exp(-Math.pow((distance+9)/7,2));
        const v=base*(1-.77*shadow-.085*fold)+highlight*15+grain*50;
        img.data[i]=v; img.data[i+1]=v; img.data[i+2]=v-2;
        img.data[i+3]=255*ease(0,.32,p)*ease(0,.35,arc)*ease(-38*arc,-19*arc,h)*
          (1-ease(3*arc,11*arc,h))*Math.max(upperCoverage,lowerCoverage,shadow);
      }
      g.putImageData(img,0,0);
      ctx.drawImage(block,x-5,y-64);
    };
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

  // The print dissolves from the shoulders up. Cache the threshold field and
  // the bright grains once, so the animation never reads back the live canvas.
  function makeDissolve(plate) {
    const mask=document.createElement('canvas');
    mask.width=210;mask.height=263;
    const g=mask.getContext('2d',{willReadFrequently:true});
    g.drawImage(plate,0,0,210,263);
    const image=g.getImageData(0,0,210,263);
    const limits=new Float32Array(210*263),grains=[];
    for(let i=0;i<limits.length;i++) {
      const x=i%210, y=Math.floor(i/210);
      limits[i]=.58*(1-y/263)+.13*(1-x/210)+.17*Math.random()+.035*Math.sin(x*.07+y*.12);
      const light=image.data[i*4]/255;
      if(light>.14 && Math.random()<.11) {
        grains.push({x:4*x,y:4*y,light,birth:limits[i],vx:30+150*Math.random(),
          vy:45+155*Math.random(),size:1+Math.random()*2.8});
      }
    }
    return progress=>{
      for(let i=0;i<limits.length;i++) image.data[4*i+3]=255*clamp((limits[i]-progress)*8+1);
      g.putImageData(image,0,0);
      ctx.save();
      ctx.globalCompositeOperation='destination-in';
      ctx.drawImage(mask,0,0,840,1050);
      ctx.globalCompositeOperation='source-over';
      ctx.fillStyle='#fff9e9';
      for(const {x,y,light,birth,vx,vy,size} of grains) {
        const a=(progress-birth)/.37;
        if(a<=0 || a>=1) continue;
        ctx.globalAlpha=light*Math.sin(Math.PI*a)*(1-ease(.76,1,progress));
        ctx.fillRect(x+vx*a*a, y-vy*a+6*a*Math.sin(x+a*8),size,size);
      }
      ctx.restore();
    };
  }
  portrait.src = 'assets/jacky.jpg';
})();
