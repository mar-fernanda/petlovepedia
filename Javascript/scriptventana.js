document.addEventListener('DOMContentLoaded', () => {
  console.log("✅ script.js cargado correctamente");

  // === 🍪 Banner de cookies ===
  const cookieBanner = document.getElementById('cookie-banner');
  const acceptBtn = document.getElementById('accept-cookies');

  if (cookieBanner && acceptBtn) {
    if (localStorage.getItem('cookiesAccepted') === 'true') {
      cookieBanner.style.display = 'none';
    }

    acceptBtn.addEventListener('click', () => {
      cookieBanner.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      cookieBanner.style.opacity = '0';
      cookieBanner.style.transform = 'translateY(20px)';
      setTimeout(() => {
        cookieBanner.style.display = 'none';
      }, 500);
      localStorage.setItem('cookiesAccepted', 'true');
      console.log("🍪 Cookies aceptadas");
    });
  }

  // === 🍔 Menú hamburguesa ===
  const menuIcon = document.querySelector('.menu-icon');
  const navLinks = document.querySelector('.nav-links');

  if (menuIcon && navLinks) {
    menuIcon.setAttribute('aria-expanded', 'false');

    menuIcon.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('show');
      menuIcon.classList.toggle('active');

      const expanded = navLinks.classList.contains('show');
      menuIcon.setAttribute('aria-expanded', expanded.toString());
    });

    // Cierra el menú al hacer clic fuera
    document.addEventListener('click', (e) => {
      const clickDentro = navLinks.contains(e.target) || menuIcon.contains(e.target);
      if (!clickDentro && navLinks.classList.contains('show')) {
        navLinks.classList.remove('show');
        menuIcon.classList.remove('active');
        menuIcon.setAttribute('aria-expanded', 'false');
      }
    });

    // Cierra el menú al hacer clic en un enlace
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('show');
        menuIcon.classList.remove('active');
        menuIcon.setAttribute('aria-expanded', 'false');
      });
    });
  } else {
    console.warn("⚠️ No se encontró el icono del menú o la lista de enlaces");
  }
});

