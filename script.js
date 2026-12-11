const productsGrid = document.getElementById('productsGrid');
const statusMessage = document.getElementById('statusMessage');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');


const productModal = document.getElementById('productModal');
const modalImg = document.getElementById('modalImg');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalPrice = document.getElementById('modalPrice');
const modalRating = document.getElementById('modalRating');
const closeModalBtn = document.getElementById('closeModalBtn');

let allProducts = [];


fetch('https://dummyjson.com/products')
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Ошибка сервера: ${response.status}`);
    }
    return response.json();
  })
  .then((data) => {
    allProducts = data.products;
    statusMessage.textContent = '';
    populateCategories(allProducts);
    renderProducts(allProducts);
  })
  .catch((error) => {
    statusMessage.textContent = 'Не удалось загрузить товары. Попробуйте позже.';
    statusMessage.classList.add('error');
    console.error('Ошибка при получении данных:', error);
  });


function renderProducts(products) {
  productsGrid.innerHTML = '';

  if (products.length === 0) {
    statusMessage.textContent = 'Товары не найдены';
    statusMessage.classList.remove('error');
    return;
  }

  statusMessage.textContent = '';

  products.forEach((product) => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
      <img src="${product.thumbnail}" alt="${product.title}">
      <div class="card-body">
        <h3 class="card-title">${product.title}</h3>
        <div class="card-footer">
          <span class="price">$${product.price}</span>
          <span class="rating">★ ${product.rating}</span>
        </div>
      </div>
    `;

  
    card.addEventListener('click', () => openModal(product));

    productsGrid.appendChild(card);
  });
}


function populateCategories(products) {
  const categories = [...new Set(products.map((item) => item.category))];

  categories.forEach((category) => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  });
}


function filterProducts() {
  const searchQuery = searchInput.value.trim().toLowerCase();
  const selectedCategory = categorySelect.value;

  const filtered = allProducts.filter((product) => {
    const matchesTitle = product.title.toLowerCase().includes(searchQuery);
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;

    return matchesTitle && matchesCategory;
  });

  renderProducts(filtered);
}

searchInput.addEventListener('input', filterProducts);
categorySelect.addEventListener('change', filterProducts);

// 5. Работа с модальным окном
function openModal(product) {
  modalImg.src = product.thumbnail;
  modalImg.alt = product.title;
  modalCategory.textContent = product.category;
  modalTitle.textContent = product.title;
  modalDescription.textContent = product.description;
  modalPrice.textContent = `$${product.price}`;
  modalRating.textContent = `Рейтинг: ★ ${product.rating}`;

  productModal.classList.remove('hidden');
}

function closeModal() {
  productModal.classList.add('hidden');
}

closeModalBtn.addEventListener('click', closeModal);


productModal.addEventListener('click', (event) => {
  if (event.target === productModal) {
    closeModal();
  }
});


document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !productModal.classList.contains('hidden')) {
    closeModal();
  }
});