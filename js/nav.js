document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]');
  if (g) {
    e.preventDefault();
    const t = document.getElementById(g.dataset.go);
    t && t.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  const o = e.target.closest('[data-open]');
  if (o) {
    e.preventDefault();
    window.open(o.dataset.open, '_blank', 'noopener,noreferrer');
    return;
  }
  const d = e.target.closest('[data-dl]');
  if (d) {
    e.preventDefault();
    const a = document.createElement('a');
    a.href = d.dataset.dl;
    a.download = '';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-go],[data-dl],[data-open]')) {
    e.preventDefault();
    e.target.click();
  }
});