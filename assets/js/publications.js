// Topic buttons and search. Without this script the page is the full list.
{
  const rows = [...document.querySelectorAll('#papers .paper')], topics = document.querySelector('#topics'), find = document.querySelector('#find');
  let topic = '';
  const show = () => {
    const q = find.value.trim().toLowerCase(); let n = 0;
    for (const row of rows) {
      const on = (!topic || row.dataset.topics.split(', ').includes(topic)) && `${row.dataset.name} ${row.firstElementChild.textContent}`.toLowerCase().includes(q);
      row.parentElement.hidden = !on; n += on;
    }
    document.querySelector('#count').textContent = n ? `${n} paper${n > 1 ? 's' : ''}, newest first` : 'No papers match. Try a shorter search or another topic.';
    for (const b of topics.children) b.setAttribute('aria-pressed', b.dataset.topic === topic);
  };
  topics.addEventListener('click', e => { if (e.target.dataset.topic !== undefined) { topic = e.target.dataset.topic; show(); } });
  find.addEventListener('input', show);
  document.querySelector('#filter').hidden = false; show();
}
