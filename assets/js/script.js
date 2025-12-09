document.addEventListener("DOMContentLoaded", () => {
  // NAV MOBILE
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");

  if (nav && navToggle) {
    navToggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });

    // Fechar menu ao clicar em link
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
      });
    });
  }

  // REVEAL ON SCROLL
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    reveals.forEach((el) => observer.observe(el));
  } else {
    // fallback
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // FAQ ACCORDION
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-question");
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });

  // FORM CONTATO (simulação)
  const contatoForm = document.getElementById("contatoForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contatoForm && formFeedback) {
    contatoForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const formData = new FormData(contatoForm);
      const nome = formData.get("nome");

      formFeedback.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada. Em breve entrarei em contato.`;
      formFeedback.style.color = "#22c55e";

      contatoForm.reset();

      setTimeout(() => {
        formFeedback.textContent = "";
      }, 5000);
    });
  }

  // LISTA DE LEADS FAKE NO CARD DO HERO
  const leadList = document.getElementById("leadList");
  if (leadList) {
    const nomes = ["Ana", "Carlos", "Mariana", "João", "Beatriz", "Ricardo", "Luana"];
    const cidades = ["SP", "RJ", "BH", "POA", "CUR", "REC", "FLN"];

    function gerarLeadFake() {
      const nome = nomes[Math.floor(Math.random() * nomes.length)];
      const cidade = cidades[Math.floor(Math.random() * cidades.length)];
      const minutos = Math.floor(Math.random() * 39) + 1; // 1–40

      const li = document.createElement("li");
      li.className = "lead-item";
      li.innerHTML = `<span>${nome} · ${cidade}</span><span>há ${minutos} min</span>`;

      leadList.prepend(li);

      const maxItems = 6;
      while (leadList.children.length > maxItems) {
        leadList.lastElementChild.remove();
      }
    }

    // Popular alguns no começo
    for (let i = 0; i < 4; i++) gerarLeadFake();

    // Adicionar novos leads de tempos em tempos (simulação visual)
    setInterval(gerarLeadFake, 7000);
  }
});
