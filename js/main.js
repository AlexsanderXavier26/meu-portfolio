// main.js - interatividade mínima (menu e validação do formulário)

// Botão que alterna o menu em telas pequenas
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      // alterna visibilidade (ex.: adicionar/remover classe ou estilo)
      if (nav.style.display === 'flex' || nav.style.display === '') {
        nav.style.display = 'none';
      } else {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
      }
    });
  }

  // Preencher anos do rodapé em várias páginas
  const ano = new Date().getFullYear();
  ['ano','ano2','ano3','ano4','ano5'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = ano;
  });

  // Validação simples do formulário visual (sem envio real)
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault(); // evitar envio real
      const nome = document.getElementById('nome').value.trim();
      const email = document.getElementById('email').value.trim();
      const msg = document.getElementById('mensagem').value.trim();
      const formMsg = document.getElementById('formMsg');

      if (!nome || !email || !msg) {
        formMsg.style.color = 'red';
        formMsg.textContent = 'Por favor, preencha todos os campos.';
        return;
      }

      // validação básica de email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        formMsg.style.color = 'red';
        formMsg.textContent = 'Digite um email válido.';
        return;
      }

      // Mensagem de sucesso (apenas visual)
      formMsg.style.color = 'green';
      formMsg.textContent = 'Obrigado! Sua mensagem foi validada (formulário visual).';
      form.reset();
    });
  }
});
