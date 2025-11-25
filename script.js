// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling para links de navegação
    const links = document.querySelectorAll('nav a');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            targetSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Manipulação básica do formulário de contato
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Mensagem enviada! (Isso é apenas um exemplo. Integre com um backend real.)');
        form.reset();
    });
});

      /* ===== Tema: alternância e persistência ===== */
      const toggle = document.getElementById('theme-toggle');
      if(toggle){
        // Inicializa tema salvo (ou preferencia do sistema)
        const saved = localStorage.getItem('theme');
        if(saved === 'dark'){
          document.body.classList.add('dark-mode');
          toggle.textContent = '🌙 Escuro';
        } else if (saved === 'light'){
          document.body.classList.remove('dark-mode');
          toggle.textContent = '🌞 Claro';
        } else {
          // sem preferência salva -> opcional: usar prefer-color-scheme
          const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
          if(prefersDark){
            document.body.classList.add('dark-mode');
            toggle.textContent = '🌙 Escuro';
          } else {
            toggle.textContent = '🌞 Claro';
          }
        }

        toggle.addEventListener('click', function(){
          document.body.classList.toggle('dark-mode');
          const isDark = document.body.classList.contains('dark-mode');
          toggle.textContent = isDark ? '🌙 Escuro' : '🌞 Claro';
          localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
      }

      /* ===== Debug leve: log se algo faltando ===== */
      // (remova em produção)
      if(!document.getElementById('theme-toggle')) console.warn('Botão de tema não encontrado');
      if(!document.getElementById('contact-form')) console.warn('Formulário #contact-form não encontrado');
