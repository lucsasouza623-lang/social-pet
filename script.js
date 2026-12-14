// ==========================================================
// DADOS DA LOJA  →  edite aqui
// ==========================================================
const LOJA = {
  nome: "Social Pet Agropecuária",
  whatsapp: "5547984697512", // formato: 55 + DDD + número (somente números)
  telefoneExibicao: "(47) 98469-7512", // formato: (DDD) 9XXXX-XXXX
  endereco: "Tijucas - SC", // coloque rua e número
  mensagem: "Olá! Vim pelo site da Social Pet e gostaria de mais informações."
};

// Links do WhatsApp
const linkWhats = `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(LOJA.mensagem)}`;
document.querySelectorAll(".js-whatsapp").forEach((el) => {
  el.href = linkWhats;
  el.target = "_blank";
  el.rel = "noopener";
});

// Telefone e endereço na página
document.querySelectorAll(".js-phone-text").forEach((el) => (el.textContent = LOJA.telefoneExibicao));
document.getElementById("addr").textContent = LOJA.endereco;

// Ano automático no rodapé
document.getElementById("year").textContent = new Date().getFullYear();

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => nav.classList.remove("open"))
);

// ==========================================================
// GALERIA  →  coloque as fotos nas pastas img/racao e img/animais
// e liste cada uma aqui (arquivo, categoria e legenda)
// categoria: "racao", "animais" ou "plantas"
// ==========================================================
const FOTOS = [
  { arquivo: "img/racao/special-dog-ultralife.jpg", categoria: "racao",   legenda: "Special Dog Ultralife Júnior" },
  { arquivo: "img/animais/gatinhos.jpg",            categoria: "animais", legenda: "Gatinhos" },
  { arquivo: "img/plantas/orquidea-azul.jpg",       categoria: "plantas", legenda: "Orquídea azul" },
  { arquivo: "img/racao/special-dog-gold.jpg",      categoria: "racao",   legenda: "Special Dog Gold 20kg" },
  { arquivo: "img/animais/peixes.jpg",              categoria: "animais", legenda: "Peixes ornamentais" },
  { arquivo: "img/plantas/orquidea-amarela.jpg",    categoria: "plantas", legenda: "Orquídea amarela" },
  { arquivo: "img/racao/bionatural-prime.jpg",      categoria: "racao",   legenda: "Bionatural Prime para gatos" },
  { arquivo: "img/plantas/orquidea-vermelha.jpg",   categoria: "plantas", legenda: "Orquídea vermelha" }
];

const galeria = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

FOTOS.forEach((f) => {
  const item = document.createElement("button");
  item.className = "gallery__item";
  item.dataset.categoria = f.categoria;

  const img = new Image();
  img.src = f.arquivo;
  img.alt = f.legenda;
  img.loading = "lazy";
  // Se a foto ainda não existir na pasta, mostra um ícone no lugar
  img.onerror = () => {
    img.remove();
    const vazio = document.createElement("div");
    vazio.className = "gallery__empty";
    vazio.textContent = { racao: "🦴", animais: "🐶", plantas: "🌸" }[f.categoria] || "🐾";
    item.prepend(vazio);
    item.onclick = null;
  };

  const legenda = document.createElement("span");
  legenda.textContent = f.legenda;

  item.append(img, legenda);
  item.onclick = () => {
    lightboxImg.src = f.arquivo;
    lightboxImg.alt = f.legenda;
    lightbox.hidden = false;
  };
  galeria.appendChild(item);
});

// Filtros
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const alvo = btn.dataset.filter;
    document.querySelectorAll(".gallery__item").forEach((el) => {
      el.classList.toggle("hidden", alvo !== "todos" && el.dataset.categoria !== alvo);
    });
  });
});

// Fechar a foto ampliada
const fechar = () => (lightbox.hidden = true);
document.getElementById("lightboxClose").addEventListener("click", fechar);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) fechar(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });

const PRODUTOS = [
  { id: 1, nome: "Special Dog Ultralife Júnior", categoria: "Ração", preco: 189.90, imagem: "img/racao/special-dog-ultralife.jpg", emoji: "🦴" },
  { id: 2, nome: "Special Dog Gold 20kg", categoria: "Ração", preco: 169.90, imagem: "img/racao/special-dog-gold.jpg", emoji: "🦴" },
  { id: 3, nome: "Bionatural Prime para gatos", categoria: "Ração", preco: 79.90, imagem: "img/racao/bionatural-prime.jpg", emoji: "🐱" },
  { id: 4, nome: "Coleira e Guia", categoria: "Acessórios", preco: 39.90, imagem: "img/acessorios/coleira-e-guia.jpg", emoji: "🎀" },
  { id: 5, nome: "Brinquedo de Corda", categoria: "Acessórios", preco: 24.90, imagem: "img/acessorios/brinquedo-corda.jpg", emoji: "🧸" },
  { id: 6, nome: "Orquídea Azul", categoria: "Plantas", preco: 49.90, imagem: "img/plantas/orquidea-azul.jpg", emoji: "🌸" },
  { id: 7, nome: "Orquídea Amarela", categoria: "Plantas", preco: 49.90, imagem: "img/plantas/orquidea-amarela.jpg", emoji: "🌼" },
  { id: 8, nome: "Orquídea Vermelha", categoria: "Plantas", preco: 49.90, imagem: "img/plantas/orquidea-vermelha.jpg", emoji: "🌺" }
];

let carrinho = JSON.parse(localStorage.getItem("socialPetCart") || "[]");
let categoriaAtiva = "Todos";
const formatarPreco = (valor) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function salvarCarrinho() { localStorage.setItem("socialPetCart", JSON.stringify(carrinho)); atualizarCarrinho(); }
function renderizarProdutos() {
  const termo = document.getElementById("productSearch").value.trim().toLowerCase();
  const produtos = PRODUTOS.filter((produto) => (categoriaAtiva === "Todos" || produto.categoria === categoriaAtiva) && produto.nome.toLowerCase().includes(termo));
  document.getElementById("shopGrid").innerHTML = produtos.length ? produtos.map((produto) => `
    <article class="shop-card">
      <div class="shop-card__image">${produto.imagem ? `<img src="${produto.imagem}" alt="${produto.nome}" loading="lazy">` : produto.emoji}</div>
      <div class="shop-card__body"><span class="shop-card__category">${produto.categoria}</span><h3>${produto.nome}</h3><strong class="shop-card__price">${formatarPreco(produto.preco)}</strong><button class="btn" type="button" data-add="${produto.id}">Adicionar ao carrinho</button></div>
    </article>`).join("") : '<p class="cart__empty">Nenhum produto encontrado.</p>';
}
function atualizarCarrinho() {
  document.getElementById("cartCount").textContent = carrinho.reduce((total, item) => total + item.quantidade, 0);
  const total = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
  document.getElementById("cartTotal").textContent = formatarPreco(total);
  document.getElementById("cartItems").innerHTML = carrinho.length ? carrinho.map((item) => `
    <div class="cart-item"><div class="cart-item__icon">${item.emoji || "🐾"}</div><div><h4>${item.nome}</h4><strong>${formatarPreco(item.preco)}</strong><div class="cart-item__qty"><button type="button" data-minus="${item.id}" aria-label="Diminuir quantidade">−</button><span>${item.quantidade}</span><button type="button" data-plus="${item.id}" aria-label="Aumentar quantidade">+</button></div></div><button class="cart-item__remove" type="button" data-remove="${item.id}" aria-label="Remover produto">Remover</button></div>`).join("") : '<p class="cart__empty">Seu carrinho está vazio.</p>';
  document.getElementById("cartCheckout").disabled = carrinho.length === 0;
}
function abrirCarrinho() { document.getElementById("cartOverlay").hidden = false; document.getElementById("cart").classList.add("open"); document.getElementById("cart").setAttribute("aria-hidden", "false"); }
function fecharCarrinho() { document.getElementById("cartOverlay").hidden = true; document.getElementById("cart").classList.remove("open"); document.getElementById("cart").setAttribute("aria-hidden", "true"); }

document.getElementById("productSearch").addEventListener("input", renderizarProdutos);
document.querySelectorAll(".shop-filter").forEach((botao) => botao.addEventListener("click", () => {
  document.querySelectorAll(".shop-filter").forEach((item) => item.classList.remove("active"));
  botao.classList.add("active"); categoriaAtiva = botao.dataset.category; renderizarProdutos();
}));
document.getElementById("shopGrid").addEventListener("click", (evento) => {
  const botao = evento.target.closest("[data-add]");
  if (!botao) return;
  const produto = PRODUTOS.find((item) => item.id === Number(botao.dataset.add));
  const existente = carrinho.find((item) => item.id === produto.id);
  if (existente) existente.quantidade += 1; else carrinho.push({ ...produto, quantidade: 1 });
  salvarCarrinho(); abrirCarrinho();
});
document.getElementById("cartItems").addEventListener("click", (evento) => {
  const alvo = evento.target;
  const itemId = Number(alvo.dataset.plus || alvo.dataset.minus || alvo.dataset.remove);
  if (!itemId) return;
  const item = carrinho.find((produto) => produto.id === itemId);
  if (alvo.dataset.plus) item.quantidade += 1;
  if (alvo.dataset.minus) item.quantidade -= 1;
  if (alvo.dataset.remove || item.quantidade <= 0) carrinho = carrinho.filter((produto) => produto.id !== itemId);
  salvarCarrinho();
});
document.getElementById("cartToggle").addEventListener("click", abrirCarrinho);
document.getElementById("cartClose").addEventListener("click", fecharCarrinho);
document.getElementById("cartOverlay").addEventListener("click", fecharCarrinho);
document.getElementById("cartCheckout").addEventListener("click", () => {
  if (!carrinho.length) return;
  const linhas = carrinho.map((item) => `• ${item.quantidade}x ${item.nome} — ${formatarPreco(item.preco * item.quantidade)}`);
  const total = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
  const texto = `Olá! Quero finalizar meu pedido:\n\n${linhas.join("\n")}\n\nTotal: ${formatarPreco(total)}\n\nNome:\nEndereço para entrega:\nForma de pagamento:`;
  window.open(`https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
});
renderizarProdutos();
atualizarCarrinho();
