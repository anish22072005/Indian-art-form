async function loadArtifacts(){
  const res = await fetch('artifacts.json');
  const items = await res.json();
  return items;
}

function createCard(item){
  const el = document.createElement('div');
  el.className = 'card';
  el.dataset.id = item.id;

  const thumb = document.createElement('div');
  thumb.className = 'thumb';
  const img = document.createElement('img');
  img.src = item.image;
  img.alt = item.title;
  thumb.appendChild(img);

  const title = document.createElement('div');
  title.className = 'title';
  title.textContent = item.title;

  const meta = document.createElement('div');
  meta.className = 'meta';
  meta.textContent = `${item.period} — ${item.year}`;

  el.appendChild(thumb);
  el.appendChild(title);
  el.appendChild(meta);

  el.addEventListener('click', ()=>openModal(item));
  return el;
}

function openModal(item){
  const modal = document.getElementById('modal');
  const body = document.getElementById('modal-body');
  body.innerHTML = '';

  const img = document.createElement('img');
  img.src = item.image;
  img.alt = item.title;

  const h = document.createElement('h2');
  h.textContent = item.title;
  const p = document.createElement('p');
  p.textContent = item.description;
  const info = document.createElement('p');
  info.className = 'meta';
  info.textContent = `${item.period} — ${item.year}`;

  body.appendChild(img);
  body.appendChild(h);
  body.appendChild(info);
  body.appendChild(p);

  modal.setAttribute('aria-hidden','false');
}

function closeModal(){
  const modal = document.getElementById('modal');
  modal.setAttribute('aria-hidden','true');
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal').addEventListener('click', (e)=>{
  if(e.target.id === 'modal') closeModal();
});

async function renderTimeline(){
  const items = await loadArtifacts();
  const timeline = document.getElementById('timeline');

  // group by period (order preserved as in JSON)
  items.forEach(item => {
    // create or find period container
    let periodEl = document.querySelector(`.period[data-period="${item.period}"]`);
    if(!periodEl){
      periodEl = document.createElement('section');
      periodEl.className = 'period';
      periodEl.dataset.period = item.period;

      const dateCol = document.createElement('div');
      dateCol.className = 'date';
      dateCol.textContent = item.period;

      const cards = document.createElement('div');
      cards.className = 'cards';

      periodEl.appendChild(dateCol);
      periodEl.appendChild(cards);
      timeline.appendChild(periodEl);
    }

    const cardsCol = periodEl.querySelector('.cards');
    const card = createCard(item);
    cardsCol.appendChild(card);
  });

  // Populate filter options
  populateFilter(items);

  // Reveal animations
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('reveal');
      }
    });
  }, {threshold: 0.12});

  document.querySelectorAll('.card').forEach(c=>observer.observe(c));
}

function populateFilter(items){
  const sel = document.getElementById('filter');
  const periods = Array.from(new Set(items.map(i=>i.period)));
  periods.forEach(p=>{
    const opt = document.createElement('option');
    opt.value = p;
    opt.textContent = p;
    sel.appendChild(opt);
  });

  sel.addEventListener('change', ()=>{
    const val = sel.value;
    document.querySelectorAll('.period').forEach(section=>{
      if(val === 'all' || section.dataset.period === val) section.style.display = '';
      else section.style.display = 'none';
    });
  });
}

renderTimeline();

