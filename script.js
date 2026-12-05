window.addEventListener('scroll', function () {
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = pageHeight > 0 ? (window.scrollY / pageHeight) * 100 : 0;
  document.getElementById('progress').style.width = percent + '%';
});

document.querySelectorAll('nav a').forEach(function (link) {
  link.addEventListener('click', function (event) {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});