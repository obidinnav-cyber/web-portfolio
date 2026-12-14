document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('productGrid');
    const template = document.getElementById('productTemplate');
    const searchInput = document.getElementById('searchInput');
    const categoryFilters = document.getElementById('categoryFilters');
    const cartCount = document.getElementById('cartCount');

    const products = [
        { id: 1, name: 'Беспроводные наушники', category: 'audio', categoryName: 'Аудио', price: 890, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85' },
        { id: 2, name: 'Портативная колонка', category: 'audio', categoryName: 'Аудио', price: 650, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85' },
        { id: 3, name: 'Ноутбук 14 дюймов', category: 'computer', categoryName: 'Компьютеры', price: 4800, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85' },
        { id: 4, name: 'Механическая клавиатура', category: 'computer', categoryName: 'Компьютеры', price: 520, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=85' },
        { id: 5, name: 'Смарт-часы', category: 'accessories', categoryName: 'Аксессуары', price: 1100, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85' },
        { id: 6, name: 'Зарядное устройство', category: 'accessories', categoryName: 'Аксессуары', price: 280, image: 'https://images.unsplash.com/photo-1587033411391-5d9e51cce126?auto=format&fit=crop&w=700&q=85' },
        { id: 7, name: 'Беспроводная мышь', category: 'computer', categoryName: 'Компьютеры', price: 210, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=700&q=85' },
        { id: 8, name: 'Сетевой адаптер USB-C', category: 'accessories', categoryName: 'Аксессуары', price: 190, image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=700&q=85' }
    ];

    let activeCategory = 'all';
    let cartItems = JSON.parse(localStorage.getItem('catalogCart') || '[]');

    const cartOverlay = document.getElementById('cartOverlay');
    const cartItemsElement = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const closeCart = document.getElementById('closeCart');

    function formatPrice(price) {
        return `${price.toLocaleString('ru-RU')} сомони`;
    }

    function renderProducts() {
        const query = searchInput.value.trim().toLowerCase();

        const visibleProducts = products.filter((product) => {
            const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
            const matchesSearch = product.name.toLowerCase().includes(query);
            return matchesCategory && matchesSearch;
        });

        productGrid.replaceChildren();

        if (visibleProducts.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'empty-state';
            empty.textContent = 'Товаров по этому запросу не найдено';
            productGrid.appendChild(empty);
            return;
        }

        visibleProducts.forEach((product) => {
            const fragment = template.content.cloneNode(true);
            const card = fragment.querySelector('.product-card');
            const photo = fragment.querySelector('.product-photo');
            const category = fragment.querySelector('.product-category');
            const name = fragment.querySelector('.product-name');
            const price = fragment.querySelector('.product-price');
            const addButton = fragment.querySelector('.add-button');

            photo.src = product.image;
            photo.alt = product.name;
            photo.addEventListener('error', () => {
                photo.hidden = true;
                photo.parentElement.style.background = 'linear-gradient(135deg, #dce7ff, #eef2fb)';
            });
            category.textContent = product.categoryName;
            name.textContent = product.name;
            price.textContent = formatPrice(product.price);

            addButton.addEventListener('click', () => {
                cartItems.push(product.id);
                saveCart();
                addButton.textContent = 'Добавлено';
                addButton.classList.add('added');

                window.setTimeout(() => {
                    addButton.textContent = 'В корзину';
                    addButton.classList.remove('added');
                }, 900);
            });

            card.dataset.productId = String(product.id);
            productGrid.appendChild(fragment);
        });
    }

    searchInput.addEventListener('input', renderProducts);

    categoryFilters.addEventListener('click', (event) => {
        const button = event.target.closest('.filter');
        if (!button) return;

        activeCategory = button.dataset.category;
        categoryFilters.querySelectorAll('.filter').forEach((filter) => {
            filter.classList.toggle('active', filter === button);
        });
        renderProducts();
    });

    function saveCart() {
        localStorage.setItem('catalogCart', JSON.stringify(cartItems));
        updateCart();
    }

    function updateCart() {
        cartCount.textContent = String(cartItems.length);
        cartItemsElement.replaceChildren();

        const groupedItems = cartItems.reduce((groups, productId) => {
            groups[productId] = (groups[productId] || 0) + 1;
            return groups;
        }, {});

        if (cartItems.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'cart-empty';
            empty.textContent = 'Корзина пока пуста';
            cartItemsElement.appendChild(empty);
            cartTotal.textContent = '0 сомони';
            return;
        }

        let total = 0;

        Object.entries(groupedItems).forEach(([productId, quantity]) => {
            const product = products.find((item) => item.id === Number(productId));
            if (!product) return;

            total += product.price * quantity;
            const row = document.createElement('article');
            row.className = 'cart-item';
            row.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="cart-item-info">
                    <strong>${product.name}</strong>
                    <span>${quantity} × ${formatPrice(product.price)}</span>
                </div>
                <button class="remove-item" type="button" data-product-id="${product.id}" aria-label="Удалить ${product.name}">×</button>
            `;
            const cartImage = row.querySelector('img');
            cartImage.addEventListener('error', () => {
                cartImage.hidden = true;
            });
            cartItemsElement.appendChild(row);
        });

        cartTotal.textContent = formatPrice(total);
    }

    document.getElementById('cartButton').addEventListener('click', () => {
        cartOverlay.hidden = false;
        document.body.classList.add('cart-open');
        closeCart.focus();
        updateCart();
    });

    closeCart.addEventListener('click', () => {
        cartOverlay.hidden = true;
        document.body.classList.remove('cart-open');
    });

    cartOverlay.addEventListener('click', (event) => {
        if (event.target === cartOverlay) {
            closeCart.click();
        }
    });

    cartItemsElement.addEventListener('click', (event) => {
        const removeButton = event.target.closest('.remove-item');
        if (!removeButton) return;

        const productId = Number(removeButton.dataset.productId);
        const index = cartItems.indexOf(productId);
        if (index !== -1) cartItems.splice(index, 1);
        saveCart();
    });

    document.getElementById('checkoutButton').addEventListener('click', () => {
        if (cartItems.length === 0) return;
        const checkout = document.getElementById('checkoutButton');
        checkout.textContent = 'Заказ оформлен';
        cartItems = [];
        saveCart();
        window.setTimeout(() => {
            checkout.textContent = 'Оформить заказ';
        }, 1500);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !cartOverlay.hidden) closeCart.click();
    });

    updateCart();
    renderProducts();
});
