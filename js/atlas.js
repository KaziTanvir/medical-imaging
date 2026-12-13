/* Search, filtering, comparison and deep-link reveal. No network or dependencies. */
(() => {
 'use strict';
 const $=id=>document.getElementById(id), grid=$('atlas-grid'); if(!grid)return;
 const cards=[...grid.querySelectorAll('.atlas-card')], byId=new Map(cards.map(c=>[c.id,c]));
 const fields=['domain','status','kind','code']; const search=$('atlas-search'), count=$('atlas-count');
 const normalize=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const hay=new Map(cards.map(c=>[c.id,normalize(c.textContent)]));
 function apply(){const words=normalize(search.value).trim().split(/\s+/).filter(Boolean);let n=0;cards.forEach(c=>{const match=fields.every(f=>!$('atlas-'+f)||$('atlas-'+f).value==='all'||c.dataset[f]===$('atlas-'+f).value)&&words.every(w=>hay.get(c.id).includes(w));c.hidden=!match;if(match)n++;});count.textContent=`${n} of ${cards.length} entries shown${n?'':' · No matches. Reset or change search.'}`;}
 function reset(){search.value='';fields.forEach(f=>{if($('atlas-'+f))$('atlas-'+f).value='all';});apply();}
 search.addEventListener('input',apply);fields.forEach(f=>$('atlas-'+f)?.addEventListener('change',apply));$('atlas-reset').addEventListener('click',reset);
 const selected=new Set(), pane=$('atlas-compare'), target=$('atlas-selected');
 function render(){target.replaceChildren();pane.hidden=!selected.size;selected.forEach(id=>{const c=byId.get(id), a=document.createElement('article');a.className='atlas-selected-card'; const title=c.querySelector('h3').cloneNode(true);a.append(title); const p=document.createElement('p');p.textContent=`${c.dataset.code} · ${c.dataset.status} · ${c.dataset.kind}`;a.append(p,c.querySelector('p').cloneNode(true));c.querySelectorAll('details p:not(.micro)').forEach(p=>a.append(p.cloneNode(true)));target.append(a);});cards.forEach(c=>{const checkbox=c.querySelector('[data-pick]');checkbox.checked=selected.has(c.id);checkbox.disabled=selected.size>=4&&!checkbox.checked;});}
 grid.addEventListener('change',e=>{const id=e.target.dataset.pick;if(!id)return;if(e.target.checked&&selected.size<4)selected.add(id);else selected.delete(id);render();});$('atlas-clear').addEventListener('click',()=>{selected.clear();render();});
 function reveal(){const c=byId.get(location.hash.slice(1));if(c){if(c.hidden)reset();c.scrollIntoView({block:'start'});}}window.addEventListener('hashchange',reveal);apply();render();if(location.hash)reveal();
})();
