/* Phase 2: deterministic teaching models; no patient data, no external dependencies. */
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const num = id => Number(el(id).value);
  const rad = deg => deg * Math.PI / 180;
  const fmt = (x,n=2) => x.toFixed(n);
  const attr = (id,attrs) => { for (const [k,v] of Object.entries(attrs)) el(id).setAttribute(k,String(v)); };
  const result = (key,text) => { el(key+'-result').textContent = text; };
  const gray = (hu,w,l) => Math.round(255*Math.max(0,Math.min(1,(hu-(l-w/2))/w)));
  const grayFill = g => `rgb(${g},${g},${g})`;
  const labs = {
    xr() {
      const mu=num('xr-mu'), x=num('xr-x'), t=Math.exp(-mu*x);
      const width=x===0?0:Math.max(4,x/25*100), right=250+width;
      attr('xr-slab',{width,opacity:x===0?0:.35+.6*mu/.6});
      el('xr-out').querySelectorAll('path').forEach((path,i)=>{const y=102+i*18;path.setAttribute('d',`M${right} ${y}H522`);path.setAttribute('opacity',t);});
      attr('xr-meter',{y:230-120*t,height:120*t});
      result('xr',`Optical thickness μx = ${fmt(mu*x)}\nPrimary transmission = ${fmt(t*100,1)}%\nRemoved from primary beam = ${fmt((1-t)*100,1)}%`);
    },
    ct() {
      const a=num('ct-angle'), h=num('ct-hu'), w=num('ct-width'), l=num('ct-level');
      attr('ct-rotate',{transform:`rotate(${a} 190 169)`});
      for(const [id,hu] of [['ct-bg',40],['ct-air1',-1000],['ct-air2',-1000],['ct-bone',1000],['ct-target',h]])attr(id,{fill:grayFill(gray(hu,w,l))});
      result('ct',`Display interval: ${fmt(l-w/2,1)} to ${fmt(l+w/2,1)} HU\nTarget: ${h} HU → gray ${gray(h,w,l)} / 255\nGantry angle: ${a}°`);
    },
    mr() {
      const b=num('mr-field'), a=rad(num('mr-flip')), T1=num('mr-t1val'), T2=num('mr-t2val'), t=num('mr-elapsed');
      const mz=x=>1-(1-Math.cos(a))*Math.exp(-x/T1), xy=x=>Math.sin(a)*Math.exp(-x/T2);
      const z=mz(t), q=xy(t);
      attr('mr-arrow',{d:`M180 170L${180+125*q} ${170-125*z}`});
      // Curves on a common -1 to +1 vertical scale, x=0–2000 ms.
      const path=f=>Array.from({length:101},(_,i)=>`${i?'L':'M'}${375+235*i/100} ${160-110*f(i*20)}`).join(' ');
      attr('mr-t1',{d:path(mz)}); attr('mr-t2',{d:path(xy)});
      attr('mr-time',{x1:375+235*t/2000,x2:375+235*t/2000});
      result('mr',`Hydrogen resonance = ${fmt(b*42.58)} MHz\nMz / M₀ = ${fmt(z,3)}\nMxy / M₀ = ${fmt(q,3)}\nElapsed: ${t} ms`);
    },
    us() {
      const d=num('us-depth'), f=num('us-freq'), v=num('us-speed'), a=num('us-angle'), c=1540;
      const y=90+200*d/12;
      attr('us-send',{d:`M145 82V${y}`});attr('us-return',{d:`M185 ${y}V82`});attr('us-interface',{y1:y,y2:y});attr('us-depth-label',{y});
      attr('us-doppler',{transform:`rotate(${-a} 465 177)`});
      const shift=2*f*1e6*v*Math.cos(rad(a))/c;
      result('us',`Round-trip time = ${fmt(2*d/100/c*1e6)} µs\nWavelength = ${fmt(c/(f*1e6)*1000,3)} mm\nDoppler shift = ${fmt(Math.abs(shift)<1e-8?0:shift,1)} Hz`);
    },
    nm() {
      const mode=el('nm-mode').value, a=num('nm-angle'), half=num('nm-half'), t=num('nm-time'), remaining=2**(-t/half);
      attr('nm-pet',{display:mode==='pet'?'inline':'none'});attr('nm-spect',{display:mode==='spect'?'inline':'none'});
      el('nm-geometry-label').textContent=mode==='pet'?'PET: positron (amber), photons (cyan)':'SPECT: collimator (white), detector (green)';
      attr('nm-line',{transform:`rotate(${a} 190 165)`});el('nm-angle').disabled=mode!=='pet';
      attr('nm-bar',{y:232-130*remaining,height:130*remaining});
      result('nm',`${mode==='pet'?'PET: two ≈511 keV annihilation photons':'SPECT: accepted single gamma photon'}\nPhysical half-lives: ${fmt(t/half)}\nRemaining activity: ${fmt(remaining*100,2)}%`);
    }
  };
  document.querySelectorAll('[data-lab]').forEach(lab=>{
    const key=lab.dataset.lab, inputs=Array.from(lab.querySelectorAll('input[type=range],select'));
    const initial=inputs.map(i=>i.value);
    function refresh(){inputs.forEach(i=>{const o=el(i.id+'-value');if(o)o.textContent=`${i.value} ${i.dataset.unit||''}`;});labs[key]();}
    inputs.forEach(i=>{i.addEventListener('input',refresh);i.addEventListener('change',refresh);});
    lab.querySelector('[data-reset]').addEventListener('click',()=>{inputs.forEach((i,n)=>i.value=initial[n]);refresh();});
    refresh();
  });
  document.querySelectorAll('.scan-frame').forEach(frame=>{
    const input=frame.querySelector('.scan-input'), img=frame.querySelector('img'), placeholder=frame.querySelector('.scan-placeholder');let url;
    const clear=()=>{if(url)URL.revokeObjectURL(url);url=undefined;img.removeAttribute('src');img.hidden=true;placeholder.hidden=false;input.value='';};
    input.addEventListener('change',()=>{const f=input.files[0];if(!f)return;if(url)URL.revokeObjectURL(url);if(!['image/png','image/jpeg','image/webp'].includes(f.type)){clear();placeholder.textContent='Unsupported file. Choose a PNG, JPEG or WebP.';return;}url=URL.createObjectURL(f);img.src=url;img.hidden=false;placeholder.hidden=true;});
    img.addEventListener('error',()=>{clear();placeholder.textContent='Image could not be decoded. Choose another image.';});
    frame.querySelector('[data-clear-scan]').addEventListener('click',clear);
  });
})();
