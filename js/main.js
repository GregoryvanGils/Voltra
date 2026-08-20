  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.mobile-menu a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.classList.remove('open'); hamburger.classList.remove('active');
  }));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  document.getElementById('year').textContent = new Date().getFullYear();

  const form = document.getElementById('offerteForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const data = new FormData(form);
    const body = [
      'Naam: ' + data.get('naam'),
      'Telefoon: ' + (data.get('telefoon') || '-'),
      'E-mail: ' + data.get('email'),
      'Type project: ' + data.get('type'),
      'Interesse: ' + data.get('onderdeel'),
      '', data.get('bericht') || ''
    ].join('\n');
    const subject = 'Offerteaanvraag Voltra — ' + data.get('naam');
    window.location.href = 'mailto:Voltra@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    status.textContent = 'Uw e-mailprogramma wordt geopend om het bericht te verzenden.';
    status.classList.add('show');
  });
