const data = {
  produtos: [
    {
      id: 1,
      nome: "iPhone 13",
      preco: 5000,
      categoria: "Celulares",
      imagem: "images/iphone13.jpg",
      descricao: "iPhone potente e moderno",
      emEstoque: true
    },
    {
      id: 2,
      nome: "Galaxy S22",
      preco: 4200,
      categoria: "Celulares",
      imagem: "images/s22.jpg",
      descricao: "Samsung top de linha",
      emEstoque: true
    },
    {
      id: 3,
      nome: "Notebook Dell",
      preco: 3500,
      categoria: "Notebooks",
      imagem: "images/notebook-dell.jpg",
      descricao: "Notebook para trabalho",
      emEstoque: false
    },
    {
      id: 4,
      nome: "MacBook Air",
      preco: 8000,
      categoria: "Notebooks",
      imagem: "images/mack.jpg",
      descricao: "Leve e poderoso",
      emEstoque: true
    },
    {
      id: 5,
      nome: "Headset Gamer",
      preco: 300,
      categoria: "Acessórios",
      imagem: "images/headset.jpg",
      descricao: "Som imersivo",
      emEstoque: true
    },
    {
      id: 6,
      nome: "Mouse Gamer",
      preco: 150,
      categoria: "Acessórios",
      imagem: "images/mouse.jpg",
      descricao: "Alta precisão",
      emEstoque: true
    },
    {
      id: 7,
      nome: "PlayStation 5",
      preco: 4500,
      categoria: "Games",
      imagem: "images/ps5.jpg",
      descricao: "Console nova geração",
      emEstoque: false
    },
    {
      id: 8,
      nome: "Xbox Series X",
      preco: 4300,
      categoria: "Games",
      imagem: "images/xbox.jpg",
      descricao: "Potência máxima",
      emEstoque: true
    }
  ]
};

const productList = document.getElementById("product-list");
const productDetails = document.getElementById("product-details");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const btnRender = document.getElementById("btnRender");

function formatPrice(preco) {
  return "R$ " + preco.toFixed(2);
}

function createProductCard(produto) {
  const card = document.createElement("div");
  card.setAttribute("data-id", produto.id);
  card.classList.add("card");

  card.style.border = "1px solid #334155";

  card.innerHTML = `
    <img src="${produto.imagem}">
    <h3>${produto.nome}</h3>
    <p>${formatPrice(produto.preco)}</p>
    <p>${produto.categoria}</p>
    <button class="details-btn">Ver detalhes</button>
    <button class="highlight-btn">Destacar</button>
  `;

  // EVENTOS
  card.querySelector(".details-btn").addEventListener("click", () => {
    showProductDetails(produto);
  });

  card.querySelector(".highlight-btn").addEventListener("click", () => {
    card.classList.toggle("highlight");
  });

  return card;
}

function renderProducts(produtos) {
  productList.innerHTML = "";

  produtos.forEach(produto => {
    const card = createProductCard(produto);
    productList.appendChild(card);
  });

  // querySelectorAll obrigatório
  const cards = document.querySelectorAll(".card");
  cards.forEach(card => {
    console.log("Card ID:", card.getAttribute("data-id"));
  });
}

function renderCategories() {
  const categorias = [...new Set(data.produtos.map(p => p.categoria))];

  categorySelect.innerHTML = `<option value="Todas">Todas</option>`;

  categorias.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
  });
}

function showProductDetails(produto) {
  productDetails.innerHTML = `
    <h2>${produto.nome}</h2>
    <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>
    <p><strong>Categoria:</strong> ${produto.categoria}</p>
    <p><strong>Status:</strong> ${produto.emEstoque ? "Em estoque" : "Indisponível"}</p>
    <p>${produto.descricao}</p>
  `;
}

function filterProducts() {
  const searchText = searchInput.value.toLowerCase();
  const selectedCategory = categorySelect.value;

  return data.produtos.filter(produto => {
    const matchName = produto.nome.toLowerCase().includes(searchText);
    const matchCategory = selectedCategory === "Todas" || produto.categoria === selectedCategory;
    return matchName && matchCategory;
  });
}

searchInput.addEventListener("input", () => {
  renderProducts(filterProducts());
});

categorySelect.addEventListener("change", () => {
  renderProducts(filterProducts());
});

btnRender.addEventListener("click", () => {
  renderProducts(filterProducts());
});

renderCategories();
renderProducts(data.produtos);