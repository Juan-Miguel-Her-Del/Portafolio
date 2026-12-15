const projects=window.PROJECTS||[];
const $=s=>document.querySelector(s);
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tags=p=>`<div class="tags">${p.tech.map(t=>`<span>${escapeHTML(t)}</span>`).join('')}</div>`;
const github=p=>p.github&&/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/.test(p.github)?`<a href="${escapeHTML(p.github)}" target="_blank" rel="noopener noreferrer">Repositorio ↗</a>`:'<span class="eyebrow">PROYECTO LOCAL</span>';
function demo(p){
 if(!p.demoUrl)return '';
 try{const url=new URL(p.demoUrl);if(url.protocol!=='https:'||url.username||url.password)return ''}catch(e){return ''}
 return `<a class="demo-link" href="${escapeHTML(p.demoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Ver proyecto ${escapeHTML(p.title)}">Ver proyecto ↗</a>`;
}
const status=p=>`<span class="project-status">${escapeHTML(p.status||'Proyecto académico')}</span>`;
const motifs=['Aα','Ri /','IC +','E↻','Ht.','◉'];
const colors=['#354639','#233c58','#244d43','#3f5330','#3d3557','#323157'];
$('#featured').innerHTML=projects.map((p,i)=>({p,i})).filter(x=>x.p.featured).map(({p,i},j)=>`<article class="project"><div class="project-visual" style="--glow:${colors[j%6]}" aria-hidden="true"><span>${motifs[j%6]}</span><small>${escapeHTML(p.title.toUpperCase())}</small><span class="visual-number">0${j+1} / FEATURED</span></div><div class="project-body"><p class="eyebrow">${escapeHTML(p.category.toUpperCase())}</p><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.description)}</p>${status(p)}${tags(p)}<div class="card-bottom"><div class="project-links">${demo(p)}${github(p)}</div><button class="detail-button" data-project="${i}">Explorar proyecto ↗</button></div></div></article>`).join('');
let active='Todos',limit=12;
const categories=['Todos',...new Set(projects.map(p=>p.category))];
$('#filters').innerHTML=categories.map(c=>`<button type="button" data-category="${escapeHTML(c)}" aria-pressed="${c===active}">${escapeHTML(c)}</button>`).join('');
function render(){
 const term=$('#search').value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const matches=projects.map((p,i)=>({p,i})).filter(({p})=>(active==='Todos'||p.category===active)&&[p.title,p.category,p.description,...p.tech].join(' ').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(term));
 $('#catalog').innerHTML=matches.slice(0,limit).map(({p,i},j)=>`<article class="catalog-row"><span class="idx">${String(j+1).padStart(2,'0')}</span><div><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.category)} · ${escapeHTML(p.status)}</p></div>${tags({...p,tech:p.tech.slice(0,2)})}<div class="row-actions">${demo(p)}<button class="detail-button" data-project="${i}" aria-label="Ver detalle de ${escapeHTML(p.title)}">Ver detalle ↗</button></div></article>`).join('')||'<p class="empty">No encontré proyectos con esa búsqueda. Prueba otra tecnología o categoría.</p>';
 $('#count').textContent=`${matches.length} proyectos · ${Math.min(limit,matches.length)} visibles`;
 $('#more').hidden=matches.length<=limit;
 $('#more').style.display=matches.length<=limit?'none':'flex';
}
$('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;active=b.dataset.category;limit=12;$('#filters').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()});
$('#search').addEventListener('input',()=>{limit=12;render()});
$('#more').addEventListener('click',()=>{limit+=12;render()});
let lastFocus;
document.addEventListener('click',e=>{const b=e.target.closest('[data-project]');if(!b)return;const p=projects[Number(b.dataset.project)];if(!p)return;lastFocus=b;$('#detail-content').innerHTML=`<p class="eyebrow">${escapeHTML(p.category.toUpperCase())}</p><h2>${escapeHTML(p.title)}</h2><p>${escapeHTML(p.description)}</p>${status(p)}${tags(p)}<div class="actions">${demo(p)}${github(p)}</div>${p.demoNote?`<p class="demo-note">${escapeHTML(p.demoNote)}</p>`:""}`;$('#detail').showModal()});
$('#close-detail').addEventListener('click',()=>$('#detail').close());
$('#detail').addEventListener('click',e=>{if(e.target===$('#detail')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
$('#detail').addEventListener('close',()=>lastFocus?.focus());
function syncTheme(){const dark=document.documentElement.dataset.theme==='dark';$('#theme').textContent=dark?'☀':'☾';$('#theme').setAttribute('aria-label',dark?'Activar modo claro':'Activar modo oscuro')}
$('#theme').addEventListener('click',()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('portfolio-theme',document.documentElement.dataset.theme)}catch(e){}syncTheme()});
$('#year').textContent=new Date().getFullYear();syncTheme();render();
