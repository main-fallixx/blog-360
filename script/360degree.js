  // Tilt interaction for the 3D orbit rigs
  function bindTilt(stageId, tiltId){
    const stage = document.getElementById(stageId);
    const tilt = document.getElementById(tiltId);
    if(!stage || !tilt) return;
    stage.addEventListener('mousemove', (e) => {
      const rect = stage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      tilt.style.transform = `rotateX(${52 - y * 18}deg) rotateZ(${-10 + x * 26}deg)`;
    });
    stage.addEventListener('mouseleave', () => {
      tilt.style.transform = 'rotateX(52deg) rotateZ(-10deg)';
    });
  }
  bindTilt('heroStage', 'heroTilt');
  bindTilt('liveStage', 'liveTilt');

  // Click the rig itself to trigger a spin, same as the hint link
  document.getElementById('heroTilt').addEventListener('click', () => triggerSpin('hero'));
  document.getElementById('liveTilt').addEventListener('click', () => triggerSpin('live'));

  // Click-to-spin sequence: countdown-free instant orbit -> strobe flashes -> progress ring fills -> captured -> reset
  function triggerSpin(id){
    const pivot = document.getElementById(id + 'Pivot');
    const flash = document.getElementById(id + 'Flash');
    const progress = document.getElementById(id + 'Progress');
    const rec = document.getElementById(id + 'Rec');
    const captured = document.getElementById(id + 'Captured');
    if(!pivot || pivot.dataset.busy === '1') return;
    pivot.dataset.busy = '1';

    rec.classList.add('recording');
    rec.querySelector('.rec-dot').style.background = '#ff2d55';
    rec.lastChild.textContent = ' RECORDING 360°';
    progress.classList.add('filled');
    flash.classList.add('strobe');
    pivot.classList.add('spinning');

    setTimeout(() => {
      pivot.classList.remove('spinning');
      flash.classList.remove('strobe');
      rec.classList.remove('recording');
      captured.style.opacity = '1';
    }, 1700);

    setTimeout(() => {
      captured.style.opacity = '0';
      progress.classList.remove('filled');
      rec.lastChild.textContent = ' TAP TO SPIN';
      pivot.dataset.busy = '0';
    }, 3600);
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if(!wasOpen) item.classList.add('open');
    });
  });