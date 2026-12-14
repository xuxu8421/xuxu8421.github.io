(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const scrub = $('scrub');
  const log = [
    [0, 'Recording begins', 'Monitoring', 'The chest band, microphone and oximeter are sending simulated samples.'],
    [22, 'First snore', 'Waiting for confirmation', 'The participant is on their back. An eight-second hold begins.'],
    [26, 'Second snore', 'Detection confirmed', 'A second bout arrives during the hold. The controller waits for the remaining four seconds.'],
    [30, 'Sound cue', 'Playback', 'The eight-second hold is complete. The controller records the cue and starts playback.'],
    [32, 'Playback ends', 'Observing', 'The controller watches for a change in sleeping position.'],
    [38, 'Turn to left', 'Cooldown', 'The chest band records a turn eight seconds after the cue began. Further cues are paused.'],
    [49, 'Oximeter stale', 'Missing data', 'The last sample arrived at 02:14:43. The chest band is still connected.'],
    [54, 'Signal restored', 'Cooldown', 'New oxygen readings are available. The gap remains visible in the record.']
  ];
  const time = sec => '02:' + (sec >= 60 ? '15:00' : '14:' + String(Math.floor(sec)).padStart(2, '0'));
  const oxygen = t => t < 11 ? 98 : t < 18 ? 97 : t < 24 ? 96 : t < 36 ? 97 : t < 42 ? 98 : t < 54 ? 97 : t < 58 ? 98 : 97;
  const stale = t => t >= 49 && t < 54;
  const rounded = v => Math.round(v * 100) / 100;
  // The chart and the log share a 60-second scale. Every trace is synthetic.
  function drawTraces() {
    const plot = document.querySelector('.record-tracks');
    const bump = (t,mid,width) => Math.exp(-(((t-mid)/width)**2));
    const line = (d, color, sw) => '<path d="' + d + '" fill="none" stroke="' + color +
      '" stroke-width="' + sw + '" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>';
    let html = '';
    for (let i=0;i<=60;i+=2) {
      html+=line('M'+(15*i)+' 0v302',i%10 ? '#ecf0f3' : '#dce4e9',i%10 ? .7:1);
    }
    for(const y of [48,145,237]) html+=line('M0 '+y+'h900','#e2e8ee',1);
    let breathing='',audio='',saturation='';
    for (let i=0;i<=1800;i++) {
      const t=i/30;
      const phase=2*Math.PI*t/4.35 + .32*Math.sin(t/3.25) + .7*bump(t,38,1.4);
      const amplitude=(1+.12*Math.cos(t*.74)-.25*bump(t,29,5))*(1+.16*bump(t,39,2));
      const y=49-25*amplitude*(Math.sin(phase)-.24*Math.cos(2*phase+.6)+.08*Math.sin(3*phase))+
        .9*Math.sin(14*t)+.65*Math.sin(21*t)+4*Math.cos(t/4);
      breathing+=(i?'L':'M')+i/2+' '+rounded(y);
    }
    let state=31027;
    const noise=()=>{state=state*16807%2147483647;return state/2147483647;};
    for(let x=0;x<900;x++){
      const t=x/15;
      const level=2.3+noise()*1.6+8*Math.pow(Math.max(0,Math.cos(1.46*t-1)),4)+
        29*bump(t,22.5,.64)+36*bump(t,26.8,.68)+19*bump(t,38,.52);
      const a=level*(.23+.77*noise());
      audio+='M'+x+' '+rounded(145-a)+'v'+rounded(a*(1.55+.9*noise()));
    }
    for(let i=0;i<=60;i++){
      if (i>43&&i<54) continue;
      const px=i*15,py=237-(oxygen(i)-97)*11;
      saturation+=!i||i===54?'M'+px+' '+py:'H'+px+'V'+py;
    }
    html+='<rect x="330" width="120" height="302" fill="#516ccc" opacity=".06"/>';
    html+='<rect x="450" width="30" height="302" fill="#fcdfc2" opacity=".54"/>';
    html+=line(breathing,'#2259bd',1.8)+line(audio,'#16766f',1.2)+line(saturation,'#7352ac',2);
    html+='<path d="M450 0V302" stroke="#c86937" stroke-dasharray="4 4" stroke-width="1.2" vector-effect="non-scaling-stroke"/>';
    plot.innerHTML=html;
  }
  let now=30,active=-1,running=false,started=0,request=0;
  function show(value) {
    now=Math.max(0,Math.min(60,value));
    scrub.value=String(now);
    $('traces').style.setProperty('--progress',now/60*100+'%');
    $('clock').value=time(now);
    scrub.setAttribute('aria-valuetext',time(now));
    $('posture-now').textContent=now<38?'Back':'Left side';
    $('ox-now').textContent=stale(now)?'SpO₂ · Stale':'SpO₂ '+oxygen(now)+'%';
    $('ox-now').classList.toggle('missing',stale(now));
    let n=0;
    while(n+1<log.length && log[n+1][0]<=now)n++;
    if(active===n) return;
    active=n;
    $('state').textContent=log[n][2];
    $('explain').textContent=log[n][3];
    [...$('events').children].forEach((button,i)=>{
      if (i===n) button.setAttribute('aria-current','true');
      else button.removeAttribute('aria-current');
    });
  }
  function tick(t) {
    if(!running)return;
    show((t-started)/1000);
    if(now>=60)pause();
    else request=requestAnimationFrame(tick);
  }
  function pause() {
    running=false;
    cancelAnimationFrame(request);
    $('play').setAttribute('aria-label','Play replay');
    $('play').querySelector('path').setAttribute('d','M5 2.7v14.6L17 10Z');
  }
  $('play').addEventListener('click',()=>{
    if(running) return pause();
    if(now>=60)show(0);
    started=performance.now()-now*1000;
    running=true;
    $('play').setAttribute('aria-label','Pause replay');
    $('play').querySelector('path').setAttribute('d','M4 3h4v14H4zm8 0h4v14h-4z');
    request=requestAnimationFrame(tick);
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  $('restart').addEventListener('click',()=>{pause(); show(0)});
  scrub.addEventListener('input',()=>{pause();show(Number(scrub.value))});
  // The full height of the graph accepts pointer input. The native slider also supports the keyboard.
  function pointerTime(e) {
    const rect=scrub.getBoundingClientRect();
    show(Math.round((e.clientX-rect.left)*600/rect.width)/10);
  }
  scrub.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    e.preventDefault();
    pause();
    scrub.focus({preventScroll:true});
    scrub.setPointerCapture(e.pointerId);
    pointerTime(e);
  });
  scrub.addEventListener('pointermove',e=>{if(scrub.hasPointerCapture(e.pointerId))pointerTime(e)});
  $('events').innerHTML=log.map(([sec,label])=>'<button type="button" data-seek="'+sec+'"><time>'+time(sec)+'</time><span>'+label+'</span></button>').join('');
  document.querySelectorAll('[data-seek]').forEach(b=>b.addEventListener('click',()=>{
    pause();show(Number(b.dataset.seek));
    if(b.tagName==='A') $('events').querySelector('[aria-current]').focus({preventScroll:true});
  }));
  $('export').addEventListener('click',()=>{
    const rows=log.map(([s,event,mode,note])=>[time(s),event,mode,note,'simulated']);
    rows.unshift(['time','event','status','notes','source']);
    const csv=rows.map(row=>row.map(s=>'"'+s.replaceAll('"','""')+'"').join(',')).join('\r\n');
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
    a.download='osa-simulated-session.csv';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  });
  drawTraces();
  show(now);
})();
