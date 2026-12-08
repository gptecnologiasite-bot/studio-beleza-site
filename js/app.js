/* ==========================================================
   Studio Beleza — interações
   CONFIGURAÇÃO: troque o WhatsApp abaixo pelo número real
   (DDI + DDD + número, só dígitos). Ex.: "5511987654321"
   ========================================================== */
const WHATSAPP_NUMERO = "5511999999999";
const NOME_NEGOCIO = "Studio Beleza";

document.addEventListener("DOMContentLoaded", () => {
  /* Ano atual no rodapé */
  document.getElementById("anoAtual").textContent = new Date().getFullYear();

  /* Imagens: se a foto principal falhar, usa a reserva (data-fallback) */
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.src !== img.dataset.fallback) img.src = img.dataset.fallback;
    }, { once: true });
  });

  /* Cabeçalho com sombra ao rolar */
  const topo = document.getElementById("topo");
  const onScroll = () => topo.classList.toggle("com-sombra", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Menu mobile */
  const btnMenu = document.getElementById("btnMenu");
  const menu = document.getElementById("menuPrincipal");
  const fecharMenu = () => {
    menu.classList.remove("aberto");
    btnMenu.setAttribute("aria-expanded", "false");
    btnMenu.setAttribute("aria-label", "Abrir menu");
  };
  btnMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    btnMenu.setAttribute("aria-expanded", String(aberto));
    btnMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", fecharMenu));

  /* Animação de entrada das seções */
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visivel");
        observador.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));

  /* Botões "Quero agendar" dos serviços -> preenchem o formulário */
  const campoServico = document.getElementById("campoServico");
  const campoNome = document.getElementById("campoNome");
  const aviso = document.getElementById("formAviso");

  document.querySelectorAll("[data-servico]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const servico = btn.dataset.servico;
      [...campoServico.options].forEach((op) => {
        if (op.text.replace(/\s+/g, " ").trim() === servico) op.selected = true;
      });
      document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
      aviso.className = "form-aviso ok";
      aviso.textContent = `Serviço escolhido: ${servico}. Complete seus dados para agendar.`;
      setTimeout(() => campoNome.focus({ preventScroll: true }), 600);
    });
  });

  /* Data mínima = hoje */
  const campoData = document.getElementById("campoData");
  const hoje = new Date();
  hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
  campoData.min = hoje.toISOString().slice(0, 10);

  /* Envio do agendamento: monta a mensagem e abre o WhatsApp */
  document.getElementById("formAgendar").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const nome = campoNome.value.trim();
    const servico = campoServico.value;
    const dataValor = campoData.value;
    const hora = document.getElementById("campoHora").value;
    const obs = document.getElementById("campoObs").value.trim();

    if (!nome || !servico || !dataValor || !hora) {
      aviso.className = "form-aviso erro";
      aviso.textContent = "Preencha nome, serviço, data e horário para continuar.";
      return;
    }

    const dataBR = dataValor.split("-").reverse().join("/");
    let mensagem =
      `Olá, ${NOME_NEGOCIO}! Quero agendar um horário.\n` +
      `Nome: ${nome}\nServiço: ${servico}\nData: ${dataBR} às ${hora}`;
    if (obs) mensagem += `\nObservação: ${obs}`;

    aviso.className = "form-aviso ok";
    aviso.textContent = `Tudo pronto, ${nome}! Abrindo o WhatsApp com seu agendamento...`;

    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
    setTimeout(() => window.open(url, "_blank", "noopener"), 500);
  });
});
