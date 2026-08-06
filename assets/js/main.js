// ===== Menu mobile (navbar) =====
const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');

if (navbarToggle && navbarMenu) {
  navbarToggle.addEventListener('click', () => {
    navbarMenu.classList.toggle('aberto');
  });
}

// ===== Ano atual no rodapé =====
const anoAtualEl = document.getElementById('ano-atual');
if (anoAtualEl) {
  anoAtualEl.textContent = new Date().getFullYear();
}

// ===== FAQ Accordion (usado em páginas que possuem .faq-item) =====
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const pergunta = item.querySelector('.faq-pergunta');

  pergunta.addEventListener('click', () => {
    const jaAtivo = item.classList.contains('ativo');

    faqItems.forEach(i => i.classList.remove('ativo'));

    if (!jaAtivo) {
      item.classList.add('ativo');
    }
  });
});
