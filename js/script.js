/* =========================================================
   Portfólio de Alessandro Santana de Araújo
   Script principal (JavaScript puro, sem bibliotecas)
   Funções: menu ativo, menu mobile, tema claro/escuro,
            validação e simulação de envio do formulário
   ========================================================= */

// Executa tudo só depois que o HTML terminou de carregar
document.addEventListener("DOMContentLoaded", function () {
  marcarLinkAtivo();
  configurarMenuMobile();
  configurarTema();
  configurarFormulario();
  atualizarAno();
});

/* ---------- 1. Destaca no menu a página que está aberta ---------- */
function marcarLinkAtivo() {
  // Pega só o nome do arquivo da URL atual (ex.: "formacao.html")
  var paginaAtual = window.location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".menu a");

  links.forEach(function (link) {
    if (link.getAttribute("href") === paginaAtual) {
      link.classList.add("ativo");
      link.setAttribute("aria-current", "page"); // acessibilidade
    }
  });
}

/* ---------- 2. Menu "hambúrguer" para celular ---------- */
function configurarMenuMobile() {
  var botao = document.getElementById("botao-menu");
  var menu = document.getElementById("menu");
  if (!botao || !menu) return;

  // Abre/fecha o menu alternando a classe "aberto"
  botao.addEventListener("click", function () {
    var aberto = menu.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", aberto);
    botao.textContent = aberto ? "✕" : "☰";
  });
}

/* ---------- 3. Tema claro / escuro ---------- */
function configurarTema() {
  var botao = document.getElementById("botao-tema");
  if (!botao) return;

  // Recupera a escolha salva anteriormente (se o navegador permitir)
  var temaSalvo = null;
  try {
    temaSalvo = localStorage.getItem("tema");
  } catch (erro) {
    // localStorage indisponível: segue com o tema padrão
  }

  if (temaSalvo === "escuro") {
    document.body.classList.add("tema-escuro");
  }
  atualizarIconeTema(botao);

  // Ao clicar, alterna a classe no <body> e salva a escolha
  botao.addEventListener("click", function () {
    var escuro = document.body.classList.toggle("tema-escuro");
    try {
      localStorage.setItem("tema", escuro ? "escuro" : "claro");
    } catch (erro) {
      // ignora se não for possível salvar
    }
    atualizarIconeTema(botao);
  });
}

// Mostra lua no tema claro e sol no tema escuro
function atualizarIconeTema(botao) {
  var escuro = document.body.classList.contains("tema-escuro");
  botao.textContent = escuro ? "☀️" : "🌙";
  botao.setAttribute("title", escuro ? "Mudar para tema claro" : "Mudar para tema escuro");
}

/* ---------- 4. Formulário de contato: validação + envio simulado ---------- */
function configurarFormulario() {
  var formulario = document.getElementById("form-contato");
  if (!formulario) return; // só existe na página de contato

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); // impede o envio real (o envio é simulado)

    var nome = document.getElementById("nome");
    var email = document.getElementById("email");
    var mensagem = document.getElementById("mensagem");
    var valido = true;

    // Limpa erros de uma tentativa anterior
    [nome, email, mensagem].forEach(limparErro);

    // Nome: obrigatório e com pelo menos 3 letras
    if (nome.value.trim() === "") {
      mostrarErro(nome, "Informe o seu nome.");
      valido = false;
    } else if (nome.value.trim().length < 3) {
      mostrarErro(nome, "O nome precisa ter pelo menos 3 caracteres.");
      valido = false;
    }

    // E-mail: obrigatório e no formato usuario@dominio.com
    var formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (email.value.trim() === "") {
      mostrarErro(email, "Informe o seu e-mail.");
      valido = false;
    } else if (!formatoEmail.test(email.value.trim())) {
      mostrarErro(email, "E-mail inválido. Exemplo: usuario@dominio.com");
      valido = false;
    }

    // Mensagem: obrigatória e com pelo menos 10 caracteres
    if (mensagem.value.trim() === "") {
      mostrarErro(mensagem, "Escreva a sua mensagem.");
      valido = false;
    } else if (mensagem.value.trim().length < 10) {
      mostrarErro(mensagem, "A mensagem precisa ter pelo menos 10 caracteres.");
      valido = false;
    }

    // Se tudo estiver certo: limpa o formulário e mostra a confirmação
    if (valido) {
      formulario.reset();
      abrirModal();
    }
  });

  // Fecha o modal pelo botão, clicando fora dele ou com a tecla Esc
  var modalFundo = document.getElementById("modal");
  document.getElementById("fechar-modal").addEventListener("click", fecharModal);
  modalFundo.addEventListener("click", function (evento) {
    if (evento.target === modalFundo) fecharModal();
  });
  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") fecharModal();
  });
}

// Marca o campo com erro e escreve a mensagem logo abaixo dele
function mostrarErro(campo, texto) {
  var bloco = campo.parentElement;
  bloco.classList.add("com-erro");
  bloco.querySelector(".mensagem-erro").textContent = texto;
}

// Remove a marcação de erro de um campo
function limparErro(campo) {
  var bloco = campo.parentElement;
  bloco.classList.remove("com-erro");
  bloco.querySelector(".mensagem-erro").textContent = "";
}

function abrirModal() {
  document.getElementById("modal").classList.add("visivel");
  document.getElementById("fechar-modal").focus();
}

function fecharModal() {
  var modal = document.getElementById("modal");
  if (modal) modal.classList.remove("visivel");
}

/* ---------- 5. Ano atual no rodapé ---------- */
function atualizarAno() {
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
}
