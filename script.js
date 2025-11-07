(function(){
  const root = document.documentElement;
  const body = document.body;
  const beltTicksGroup = document.getElementById('beltTicks');
  const replayBtn = document.getElementById('replayBtn');

  // Populate belt ticks for visual motion
  function initBeltTicks(){
    if(!beltTicksGroup) return;
    beltTicksGroup.innerHTML = '';
    for(let x=0;x<60;x++){
      const r = document.createElementNS('http://www.w3.org/2000/svg','rect');
      r.setAttribute('x', String(x*12));
      r.setAttribute('y','2');
      r.setAttribute('width','6');
      r.setAttribute('height','28');
      r.setAttribute('fill', x%2===0 ? '#151a24' : '#0f141e');
      beltTicksGroup.appendChild(r);
    }
  }

  function classesOn(el, cls){ cls.split(/\s+/).forEach(c=>el.classList.add(c)); }
  function classesOff(el, cls){ cls.split(/\s+/).forEach(c=>el.classList.remove(c)); }

  let timelineHandle = null;
  function clearTimeline(){ if(timelineHandle) { timelineHandle.forEach(clearTimeout); } timelineHandle = []; }

  function startTimeline(){
    clearTimeline();
    initBeltTicks();

    // Base speeds
    root.style.setProperty('--belt-speed','0.55s');
    root.style.setProperty('--step-speed','0.62s');

    // Reset classes
    body.className = '';

    // Start states
    body.offsetHeight; // reflow
    classesOn(body, 'running camera-orbit breathe');

    // Sequence plan (ms)
    // 0s: start running, camera begins orbit
    // 2s: adjust hoodie subtly
    // 4s: brush hair back quickly
    // 6s: check smartwatch
    // 8s: speed up a bit
    // 10s: side/low angle continues
    // 12s: close-up push toward face (determined, cute smile)
    // 14s: steady
    // 17s: slow down, hand on handle, satisfied smile

    const steps = [];

    // 2s adjust hoodie
    steps.push(setTimeout(()=>{
      classesOn(body,'adjust-hoodie');
      setTimeout(()=>classesOff(body,'adjust-hoodie'), 1000);
    }, 2000));

    // 4s brush hair
    steps.push(setTimeout(()=>{
      classesOn(body,'brush-hair');
      setTimeout(()=>classesOff(body,'brush-hair'), 900);
    }, 4000));

    // 6s check smartwatch
    steps.push(setTimeout(()=>{
      classesOn(body,'check-watch');
      setTimeout(()=>classesOff(body,'check-watch'), 1200);
    }, 6000));

    // 8s increase speed
    steps.push(setTimeout(()=>{
      root.style.setProperty('--belt-speed','0.40s');
      root.style.setProperty('--step-speed','0.48s');
    }, 8000));

    // 12s close-up face
    steps.push(setTimeout(()=>{
      classesOn(body,'close-up');
    }, 12000));

    // 17s slow down; place hand on handle (simulate by stopping arm swings), lean forward slightly
    steps.push(setTimeout(()=>{
      classesOn(body,'slowdown');
      // Simulate hand on handle and lean by removing arm animations
      classesOn(body,'check-watch'); // reuse that pose as a resting/handle-like pose
      root.style.setProperty('--belt-speed','1.2s');
      root.style.setProperty('--step-speed','1.2s');
    }, 17000));

    // 19s stop running state, final sweet smile implied by mouth arc remains
    steps.push(setTimeout(()=>{
      classesOff(body,'running');
    }, 19000));

    timelineHandle = steps;
  }

  replayBtn?.addEventListener('click', startTimeline);

  // Kick off
  startTimeline();
})();
