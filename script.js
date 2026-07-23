const products = [
    {
        id: 1,
        title: "Стикерпак Десертик",
        price: 250,
        availability: "in-stock", 
        availabilityText: "В наличии (6)",
        image: "товары/котята розовые.png", 
        specs: { "Размер": "А6", "Ламинация": "Сахарная" }
    },
    {
        id: 2,
        title: "Стикерпак Инопланемяу",
        price: 250,
        availability: "low-stock",
        availabilityText: "Осталось 67",
        image: "товары/нло.png",
        specs: { "Размер": "А6", "Ламинация": "Голо" }
    },
    {
        id: 3,
        title: "Стикерпак Эмо",
        price: 2590,
        availability: "out-of-stock",
        availabilityText: "у меня нет проблем кроме моей башки 1000-7 я умер прости",
        image: "товары/эмо.png",
        specs: { "Размер": "А6", "Ламинация": "Матовая" }
    },
    {
        id: 4,
        title: "Стикерпак Рыбки",
        price: 290,
        availability: "out-of-stock",
        availabilityText: "9",
        image: "товары/рыб.png",
        specs: { "Размер": "А6", "Ламинация": "Матовая" }
    },
    {
        id: 5,
        title: "Стикерпак Клубничка",
        price: 67,
        availability: "out-of-stock",
        availabilityText: "ок",
        image: "товары/клубника.png",
        specs: { "Размер": "А6", "Ламинация": "Матовая" }
    },
    {
        id: 6,
        title: "Стикерпак Клеточка",
        price: 29690,
        availability: "out-of-stock",
        availabilityText: "5",
        image: "товары/кол.png",
        specs: { "Тип": "Коллабный стикерпак с Йагой", "Размер": "А6", "Ламинация": "Матовая" }
    }
];

// Массив, где будут храниться товары в корзине
let cart = [];
let currentOpenedProduct = null;

// Элементы интерфейса
const catalog = document.getElementById('catalog');
const productModal = document.getElementById('productModal');
const cartModal = document.getElementById('cartModal');

// Отображение каталога
function renderCatalog() {
    catalog.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        
        let statusClass = product.availability;

        card.innerHTML = `
            <img class="product-img" src="${product.image}" alt="${product.title}">
            <div class="product-desc">
                <h3>${product.title}</h3>
                <div class="price">${product.price.toLocaleString()} ₽</div>
                <span class="status ${statusClass}">${product.availabilityText}</span>
            </div>
        `;
        
        card.addEventListener('click', () => openProductModal(product));
        catalog.appendChild(card);
    });
}

// Открытие модального окна товара
function openProductModal(product) {
    currentOpenedProduct = product;
    document.getElementById('modalTitle').innerText = product.title;
    document.getElementById('modalPrice').innerText = `${product.price.toLocaleString()} ₽`;
    document.getElementById('modalImg').src = product.image;
    
    const statusLabel = document.getElementById('modalStatus');
    statusLabel.innerText = product.availabilityText;
    statusLabel.className = `status ${product.availability}`;

    const specsList = document.getElementById('modalSpecs');
    specsList.innerHTML = '';
    for (const [key, value] of Object.entries(product.specs)) {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${key}:</strong> ${value}`;
        specsList.appendChild(li);
    }

    productModal.style.display = 'flex';
}

// ДОБАВЛЕНИЕ В КОРЗИНУ
document.getElementById('addToCartModalBtn').addEventListener('click', () => {
    if (currentOpenedProduct) {
        cart.push(currentOpenedProduct);
        updateCartUI();
        productModal.style.display = 'none'; // закрываем окно товара после добавления
    }
});

// Обновление цифр и списка в корзине
function updateCartUI() {
    // Обновляем счетчик в шапке
    document.getElementById('cartCount').innerText = cart.length;

    // Обновляем список товаров внутри корзины
    const list = document.getElementById('cartItemsList');
    list.innerHTML = '';

    if (cart.length === 0) {
        list.innerHTML = '<p style="text-align:center; color:#999;">Корзина пока пуста</p>';
    } else {
        cart.forEach((item, index) => {
            const itemRow = document.createElement('div');
            itemRow.classList.add('cart-item');
            itemRow.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.title}</h4>
                    <span>${item.price.toLocaleString()} ₽</span>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">Удалить</button>
            `;
            list.appendChild(itemRow);
        });
    }

    // Считаем общую сумму
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('cartTotalSum').innerText = total.toLocaleString();
}

// УДАЛЕНИЕ ИЗ КОРЗИНЫ
window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCartUI();
};

// Управление окнами (Открыть/Закрыть)
document.getElementById('cartBtn').addEventListener('click', () => cartModal.style.display = 'flex');
document.getElementById('closeModal').addEventListener('click', () => productModal.style.display = 'none');
document.getElementById('closeCartModal').addEventListener('click', () => cartModal.style.display = 'none');

// Закрытие по клику на серый фон
window.addEventListener('click', (e) => {
    if(e.target === productModal) productModal.style.display = 'none';
    if(e.target === cartModal) cartModal.style.display = 'none';
});

// Кнопка Оформить заказ (с отправкой в Telegram)
document.getElementById('checkoutBtn').addEventListener('click', async () => {
    if (cart.length === 0) {
        alert('Добавьте хотя бы один стикерпак!');
        return;
    }

    const name = document.getElementById('customerName').value.trim();
    const contact = document.getElementById('customerContact').value.trim();

    if (!name || !contact) {
        alert('Пожалуйста, заполните имя и ваши контакты!');
        return;
    }

    // Ваши рабочие данные бота
    const TOKEN = "8967478803:AAH1ezdE9c576m-h6zQXvfU0rVdjlRaKofk"; 
    const CHAT_ID = "901410426"; 

    // Собираем текст сообщения для Telegram
    let message = `🛍️ **НОВЫЙ ЗАКАЗ НА САЙТЕ!**\n\n`;
    message += `👤 **Покупатель:** ${name}\n`;
    message += `📞 **Контакты:** ${contact}\n\n`;
    message += `📦 **Товары:**\n`;

    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.title} — ${item.price} ₽\n`;
    });

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    message += `\n💰 **Итого к оплате:** ${total} ₽`;

    // Отправляем запрос на сервера Telegram через fetch
    const url = `https://telegram.org{TOKEN}/sendMessage`;
    
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: message,
                parse_mode: 'Markdown'
            })
        });

        if (response.ok) {
            alert('Спасибо за заказ! Мы свяжемся с вами в ближайшее время.');
            cart = []; // Очищаем корзину
            updateCartUI();
            document.getElementById('customerName').value = '';
            document.getElementById('customerContact').value = '';
            document.getElementById('cartModal').style.display = 'none'; // Закрываем корзину
        } else {
            alert('Что-то пошло не так при отправке. Попробуйте еще раз.');
        }
    } catch (error) {
        console.error('Ошибка:', error);
        alert('Ошибка сети. Проверьте подключение к интернету.');
    }
}); // 

// Старт сайта
renderCatalog();
