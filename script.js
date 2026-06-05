// script.js - полная логика для спа-салона "Берег Счастья"

// ===== ВЕРСИОНИРОВАНИЕ ДАННЫХ =====
const DATA_VERSION = '3.0';

// ===== ИНИЦИАЛИЗАЦИЯ БАЗЫ ДАННЫХ (localStorage) =====
function initDB() {
    const savedVersion = localStorage.getItem('dataVersion');
    if (savedVersion !== DATA_VERSION) {
        localStorage.removeItem('reviews');
        localStorage.setItem('dataVersion', DATA_VERSION);
        console.log(' Данные обновлены до версии ' + DATA_VERSION);
    }
    
    if (!localStorage.getItem('reviews')) {
        const defaultReviews = [
            { id: 1, stars: 4, name: "Анна", date: "02.04.26", text: "Была на классическом массаже у Елены. Массаж отличный — спина прямо задышала, ушли зажимы в плечах. Атмосфера волшебная: приглушённый свет, тихая музыка, аромат масел. Чай с мятой после процедуры — отдельный плюс. Снимаю звезду только за прохладу в начале, но мастер быстро всё исправила." },
            { id: 2, stars: 5, name: "Сергей", date: "15.02.26", text: "Подарил жене сертификат на спа-ритуал на двоих. Она в восторге: «Лучший вечер за последние годы». Мне тоже понравилось: ненавязчивый сервис, профессиональные мастера. Отдельное спасибо за красивую упаковку сертификата. Теперь это наше любимое место для особенных поводов." },
            { id: 3, stars: 5, name: "Екатерина", date: "28.12.25", text: "Шоколадное обёртывание — это сказка! Пришла уставшая, а вышла обновлённой. Кожа бархатная, запах шоколада держится несколько часов. Мастер подробно рассказала о пользе процедуры, дала советы по уходу. Чай с мятой и мёдом после сеанса — идеальный финал. Уже порекомендовала подругам." },
            { id: 4, stars: 5, name: "Мария", date: "20.11.25", text: "Стоун-терапия — любовь с первого камня. Тепло проникает глубоко, мышцы расслабляются сами собой. После сеанса чувствовала лёгкость во всём теле, спала как младенец. Мастер Анастасия — настоящий профессионал: деликатная, внимательная. Теперь я фанат «Берега Счастья», записалась на курс." },
            { id: 5, stars: 5, name: "Михаил", date: "10.03.26", text: "Был на антицеллюлитном массаже по рекомендации жены. Шёл с опаской, но мастер Дмитрий всё сделал грамотно: объяснил каждый этап, подбирал силу под мои ощущения. После первого сеанса ушли отёки, после третьего — кожа стала подтянутее. Курс из 10 процедур прошёл легко. Спасибо за результат." },
            { id: 6, stars: 5, name: "Ольга", date: "05.03.26", text: "Водила сына (7 лет) на детский массаж. Ребёнок активный, но с осанкой были проблемы. Мастер Елена нашла подход с первой минуты: играла, разговаривала, сын не заметил, что это «лечебная» процедура. Уже после пятого занятия он стал ровнее сидеть. Спасибо за бережное отношение и реальный результат." },
            { id: 7, stars: 5, name: "Виктория", date: "28.02.26", text: "Букальный массаж — чудо, о котором мечтала! Мастер Анастасия работает мягко, но эффективно. После первого сеанса ушла отёчность, появился румянец. После курса из 5 процедур овал лица подтянулся, разгладились мелкие морщинки. Лицо выглядит отдохнувшим даже после бессонной ночи. Огромное спасибо!" },
            { id: 8, stars: 5, name: "Дмитрий", date: "18.02.26", text: "Тайский массаж превзошёл все ожидания. Думал, будет больно, но мастер работает очень чётко и ритмично. Тело стало гибким, будто после хорошей йоги. Отдельный плюс за травяные мешочки — аромат невероятный. Теперь хожу раз в две недели для профилактики. Рекомендую всем, кто сидит в офисе." },
            { id: 9, stars: 4, name: "Светлана", date: "05.02.26", text: "Делала массаж лица с подтяжкой перед важным мероприятием. Результат увидела сразу: контуры стали чётче, кожа засияла. Мастер работает аккуратно, без болезненных ощущений. Дала рекомендации по домашнему уходу. Единственное — хотелось бы чуть больше времени на процедуру. В остальном всё идеально." },
            { id: 10, stars: 5, name: "Алексей", date: "22.01.26", text: "Гидромассаж в джакузи — отличный способ расслабиться после тренировок. Вода тёплая, напор сильный, но комфортный. Спина и ноги отдохнули буквально за полчаса. Персонал вежливый, всё чисто и уютно. Приду ещё, особенно зимой. Отличное сочетание цены и качества." },
            { id: 11, stars: 5, name: "Ирина", date: "10.01.26", text: "Покупала сертификат маме на день рождения. Оформили быстро, прислали красивую открытку на почту. Мама была в восторге от процедуры и атмосферы. Говорит, что наконец-то смогла по-настоящему выдохнуть. Спасибо за то, что делаете такие подарки возможными. Обязательно вернёмся вместе!" },
            { id: 12, stars: 5, name: "Павел", date: "02.01.26", text: "Хожу на стоун-терапию уже третий раз. Каждый сеанс как перезагрузка: уходит хроническая усталость, нормализуется сон. Камни прогревают глубоко, но не обжигают. Мастер чувствует тело, работает точно по зажимам. Цены адекватные, сервис на высоте. Моё личное место силы в городе." }
        ];
        localStorage.setItem('reviews', JSON.stringify(defaultReviews));
    }
    
    if (!localStorage.getItem('certificates')) localStorage.setItem('certificates', JSON.stringify([]));
    if (!localStorage.getItem('bookings')) localStorage.setItem('bookings', JSON.stringify([]));
}

function getReviews() { return JSON.parse(localStorage.getItem('reviews')) || []; }

function addReview(review) {
    const reviews = getReviews();
    const newId = reviews.length > 0 ? Math.max(...reviews.map(r => r.id)) + 1 : 1;
    const newReview = { id: newId, ...review, date: new Date().toLocaleDateString('ru-RU') };
    reviews.push(newReview);
    localStorage.setItem('reviews', JSON.stringify(reviews));
    return newReview;
}

function saveCertificate(order) {
    const certificates = JSON.parse(localStorage.getItem('certificates')) || [];
    const newOrder = {
        id: certificates.length + 1, ...order,
        date: new Date().toISOString(),
        certificateNumber: 'BC-' + Math.random().toString(36).substr(2, 8).toUpperCase()
    };
    certificates.push(newOrder);
    localStorage.setItem('certificates', JSON.stringify(certificates));
    return newOrder;
}

function getBookings() { return JSON.parse(localStorage.getItem('bookings')) || []; }

function saveBooking(booking) {
    const bookings = getBookings();
    const newBooking = {
        id: bookings.length + 1, ...booking,
        clientEmail: booking.clientEmail || 'не указан',
        comment: booking.comment || '',
        source: booking.source || 'сайт',
        createdAt: new Date().toISOString(),
        status: 'новая'
    };
    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    return newBooking;
}

// ===== ОТЗЫВЫ С ЛИСТАНИЕМ =====
let currentPage = 0;
const reviewsPerPage = 4;

function renderStars(filledCount) {
    let html = '';
    for (let i = 0; i < 5; i++) {
        html += `<img src="./images/star-${i < filledCount ? 'full' : 'stroke'}.png" alt="★" class="star">`;
    }
    return html;
}

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[m]);
}

function displayReviews() {
    const container = document.getElementById('reviewsContainer');
    if (!container) return;
    
    const allReviews = getReviews();
    const start = currentPage * reviewsPerPage;
    const pageReviews = allReviews.slice(start, start + reviewsPerPage);
    
    const leftCol = pageReviews.filter((_, i) => i % 2 === 0);
    const rightCol = pageReviews.filter((_, i) => i % 2 === 1);
    
    const renderCard = (r) => `
        <div class="review-card">
            <div class="review-header">
                <div class="stars">${renderStars(r.stars)}</div>
                <div class="review-meta">
                    <span class="review-name">${escapeHtml(r.name)}</span>
                    <span class="review-date">${r.date}</span>
                </div>
            </div>
            <p class="review-text">${escapeHtml(r.text)}</p>
        </div>`;
    
    container.innerHTML = `
        <div class="reviews-column">${leftCol.map(renderCard).join('')}</div>
        <div class="reviews-column">${rightCol.map(renderCard).join('')}</div>
    `;
    
    updateArrowsAndPagination(allReviews.length);
}

function updateArrowsAndPagination(total) {
    const totalPages = Math.ceil(total / reviewsPerPage);
    const prevArrow = document.getElementById('prevArrow');
    const nextArrow = document.getElementById('nextArrow');
    
    if (prevArrow) prevArrow.classList.toggle('hidden', currentPage === 0);
    if (nextArrow) nextArrow.classList.toggle('hidden', currentPage + 1 >= totalPages);
    
    const pagination = document.getElementById('pagination');
    if (!pagination || totalPages <= 1) {
        if (pagination) pagination.innerHTML = '';
        return;
    }
    
    pagination.innerHTML = '';
    for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement('div');
        dot.className = 'pagination-dot' + (i === currentPage ? ' active' : '');
        dot.addEventListener('click', () => { currentPage = i; displayReviews(); });
        pagination.appendChild(dot);
    }
}

function prevPage() { if (currentPage > 0) { currentPage--; displayReviews(); } }
function nextPage() {
    const total = Math.ceil(getReviews().length / reviewsPerPage);
    if (currentPage + 1 < total) { currentPage++; displayReviews(); }
}

// ===== МОДАЛКА ДЛЯ ОТЗЫВА (звёзды-картинки) =====
function showReviewForm() {
    let selectedStars = 0;
    const modal = document.createElement('div');
    modal.id = 'reviewModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <h3>Оставить отзыв</h3>
            <div class="rating-input">
                <span>Ваша оценка:</span>
                <div class="stars-input" id="starsInput">
                    ${[1,2,3,4,5].map(i => 
                        `<img src="./images/star-stroke.png" alt="☆" class="star-select" data-val="${i}">`
                    ).join('')}
                </div>
            </div>
            <input type="text" id="reviewName" placeholder="Ваше имя *" class="review-input">
            <textarea id="reviewText" placeholder="Ваш отзыв *" rows="4" class="review-textarea"></textarea>
            
            <!-- ГАЛОЧКА СОГЛАСИЯ -->
            <label style="display: flex; align-items: center; gap: 10px; margin: 15px 0; font-size: 14px;">
                <input type="checkbox" id="consentReview" style="width: 18px; height: 18px;">
                Я согласен(на) на <a href="./privacy.html" target="_blank" style="color: #C20071;">обработку персональных данных</a>
            </label>
            
            <button id="submitReview" class="btn-submit">Отправить отзыв</button>
        </div>`;
    document.body.appendChild(modal);
    
    // Обработка клика по звёздам-картинкам
    const stars = modal.querySelectorAll('.star-select');
    stars.forEach((star, idx) => {
        star.addEventListener('click', () => {
            selectedStars = idx + 1;
            stars.forEach((s, i) => {
                s.src = `./images/star-${i < selectedStars ? 'full' : 'stroke'}.png`;
            });
        });
    });
    
    // Отправка
    modal.querySelector('#submitReview').addEventListener('click', () => {
        const consent = modal.querySelector('#consentReview').checked;
        if (!consent) return alert('Для отправки отзыва необходимо дать согласие на обработку персональных данных');
        
        const name = modal.querySelector('#reviewName').value.trim();
        const text = modal.querySelector('#reviewText').value.trim();
        if (!name || !text) return alert('Заполните обязательные поля: имя и текст отзыва');
        addReview({ stars: selectedStars, name, text });
        modal.remove();
        currentPage = 0;
        displayReviews();
        alert('Спасибо за отзыв!');
    });
    
    // Закрытие
    const close = () => modal.remove();
    modal.querySelector('.modal-close').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
}

// ===== РАСЧЁТ СУММЫ СЕРТИФИКАТА =====
function calculateTotalAmount() {
    let total = 0;
    document.querySelectorAll('#sumDropdown input:checked').forEach(cb => total += parseInt(cb.value) || 0);
    document.querySelectorAll('#serviceDropdown input:checked').forEach(cb => {
        const label = cb.closest('.select-option');
        const text = label ? label.innerText.trim() : cb.value;
        const match = text.match(/(\d+)/);
        if (match) total += parseInt(match[0]);
    });
    return total;
}

function getSelectedItemsDescription() {
    const items = [];
    document.querySelectorAll('#sumDropdown input:checked').forEach(cb => items.push(`Сумма ${cb.value} руб`));
    document.querySelectorAll('#serviceDropdown input:checked').forEach(cb => {
        const label = cb.closest('.select-option');
        items.push(label ? label.innerText.trim() : cb.value);
    });
    return items;
}

// ===== ОПЛАТА СЕРТИФИКАТА (двухколоночная) =====
function showPaymentModal(totalAmount, description, selectedItems) {
    const modal = document.createElement('div');
    modal.id = 'paymentModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content modal-payment">
            <span class="modal-close">&times;</span>
            <h3>Оформление сертификата</h3>
            
            <div class="payment-summary">
                <p class="summary-label">Вы выбрали:</p>
                <ul class="summary-list">
                    ${selectedItems.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
                </ul>
                <p class="summary-total">Итого: <span>${totalAmount} руб</span></p>
            </div>
            
            <div class="payment-form-grid">
                <div class="payment-column">
                    <p class="column-title">Данные получателя</p>
                    <input type="text" id="recipientName" placeholder="Имя получателя *" class="review-input">
                    <input type="email" id="recipientEmail" placeholder="Email получателя *" class="review-input">
                    <input type="text" id="senderName" placeholder="Ваше имя (кто дарит)" class="review-input">
                    <textarea id="giftMessage" placeholder="Поздравление (по желанию)" rows="3" class="review-textarea"></textarea>
                </div>
                
                <div class="payment-column">
                    <p class="column-title">Данные карты</p>
                    <input type="text" id="cardNumber" placeholder="Номер карты (16 цифр) *" class="review-input" maxlength="19">
                    <div class="card-row">
                        <input type="text" id="expiryDate" placeholder="ММ/ГГ *" class="review-input" maxlength="5">
                        <input type="text" id="cvv" placeholder="CVV *" class="review-input" maxlength="3">
                    </div>
                    <input type="text" id="cardHolder" placeholder="Владелец карты (ИМЯ ФАМИЛИЯ) *" class="review-input">
                    
                    <!-- ГАЛОЧКА СОГЛАСИЯ -->
                    <label style="display: flex; align-items: center; gap: 10px; margin: 15px 0; font-size: 14px;">
                        <input type="checkbox" id="consentPayment" style="width: 18px; height: 18px;">
                        Я согласен(на) на <a href="./privacy.html" target="_blank" style="color: #C20071;">обработку персональных данных</a>
                    </label>
                </div>
            </div>
            
            <button id="confirmPaymentBtn" class="btn-submit">Оплатить ${totalAmount} руб</button>
            <p class="payment-note"> Безопасная оплата. Данные защищены.</p>
        </div>`;
    
    document.body.appendChild(modal);
    
    // Форматирование номера карты
    const cardInput = modal.querySelector('#cardNumber');
    cardInput?.addEventListener('input', function() {
        let v = this.value.replace(/\D/g, '').slice(0, 16);
        this.value = v.replace(/(.{4})/g, '$1 ').trim();
    });
    
    // Форматирование срока
    const expInput = modal.querySelector('#expiryDate');
    expInput?.addEventListener('input', function() {
        let v = this.value.replace(/\D/g, '').slice(0, 4);
        this.value = v.length > 2 ? v.slice(0, 2) + '/' + v.slice(2) : v;
    });
    
    // Обработка оплаты
    modal.querySelector('#confirmPaymentBtn').addEventListener('click', () => {
        const consent = modal.querySelector('#consentPayment').checked;
        if (!consent) return alert('Для оплаты необходимо дать согласие на обработку персональных данных');
        
        const card = modal.querySelector('#cardNumber').value.replace(/\s/g, '');
        const exp = modal.querySelector('#expiryDate').value;
        const cvv = modal.querySelector('#cvv').value.replace(/\s/g, '');
        const holder = modal.querySelector('#cardHolder').value.trim();
        const recName = modal.querySelector('#recipientName').value.trim();
        const recEmail = modal.querySelector('#recipientEmail').value.trim();
        const sendName = modal.querySelector('#senderName').value.trim();
        
        if (!holder) return alert('Введите имя владельца карты');
        if (!recName || !recEmail) return alert('Введите имя и email получателя');
        if (!recEmail.includes('@')) return alert('Введите корректный email');
        if (!/^\d{16}$/.test(card)) return alert('Некорректный номер карты (16 цифр)');
        if (!/^\d{2}\/\d{2}$/.test(exp)) return alert('Некорректный срок (ММ/ГГ)');
        if (!/^\d{3}$/.test(cvv)) return alert('Некорректный CVV (3 цифры)');
        
        const btn = modal.querySelector('#confirmPaymentBtn');
        btn.disabled = true; btn.textContent = 'Обработка...';
        
        setTimeout(() => {
            const order = saveCertificate({
                amount: totalAmount, description, items: selectedItems,
                recipientName: recName, recipientEmail: recEmail,
                senderName: sendName || 'Аноним', message: modal.querySelector('#giftMessage').value,
                cardLast4: card.slice(-4)
            });
            modal.remove();
            alert(` Оплата прошла успешно!\nСертификат отправлен на ${recEmail}\nНомер: ${order.certificateNumber}\nСумма: ${totalAmount} руб`);
            document.querySelectorAll('#sumDropdown input:checked, #serviceDropdown input:checked').forEach(cb => cb.checked = false);
            document.querySelectorAll('.select-text').forEach(el => {
                if (el.closest('#sumSelect')) el.textContent = 'Выберите сумму';
                if (el.closest('#serviceSelect')) el.textContent = 'Выберите услугу';
            });
        }, 1500);
    });
    
    // Закрытие
    const close = () => modal.remove();
    modal.querySelector('.modal-close').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
}

function initCertificatePayment() {
    const payBtn = document.querySelector('.gift-certificate .btn-more');
    if (!payBtn) return;
    payBtn.addEventListener('click', () => {
        const total = calculateTotalAmount();
        const items = getSelectedItemsDescription();
        if (!items.length) return alert('Пожалуйста, выберите сумму или услугу');
        showPaymentModal(total, items.join(' + '), items);
    });
}

// ===== ЗАПИСЬ НА УСЛУГУ (двухколоночная) =====
function showBookingForm(serviceName = null) {
    const servicesDB = [
        { name: "Классический расслабляющий массаж", price: "2500", duration: "60 / 90 мин", description: "Мягкое, но глубокое воздействие на мышцы всего тела. Снимает напряжение, улучшает кровообращение и сон. Рекомендуется при стрессах, усталости и болях в спине." },
        { name: "Тайский массаж", price: "3500", duration: "90 / 120 мин", description: "Древняя техника, сочетающая надавливание, растяжку и работу по энергетическим линиям. Восстанавливает гибкость, снимает глубокие зажимы, дарит ощущение лёгкости." },
        { name: "Антицеллюлитный массаж", price: "2800", duration: "60 / 90 мин", description: "Интенсивная техника с разминанием и вакуумными банками. Убирает отёки, разбивает жировые отложения, подтягивает кожу." },
        { name: "Шоколадное обёртывание", price: "3500", duration: "60 мин", description: "Питание, увлажнение и антистресс. Кожа становится бархатистой, настроение повышается. Идеально перед важным событием." },
        { name: "Спа-ритуал на двоих", price: "6000", duration: "120 мин", description: "Романтический вечер вдвоём. Массаж, обёртывание, чайная церемония. Отдельный кабинет для двоих." },
        { name: "Массаж лица с подтяжкой", price: "4000", duration: "60 мин", description: "Лифтинг без уколов. Улучшает овал лица, убирает отёки, разглаживает мимические морщины." },
        { name: "Гидромассаж в джакузи", price: "1800", duration: "30 / 45 мин", description: "Водный массаж для спины и ног. Расслабляет мышцы, снимает отёки, улучшает кровообращение." },
        { name: "Стоун-терапия", price: "4500", duration: "90 мин", description: "Массаж горячими камнями. Глубокое тепло расслабляет мышцы, снимает хроническую боль и стресс." },
        { name: "Детский массаж (от 3 до 12 лет)", price: "2000", duration: "45 мин", description: "Мягкое воздействие для роста и здоровья. Укрепляет мышцы, улучшает осанку, помогает при гипертонусе." }
    ];
    
    let selected = servicesDB.find(s => s.name === serviceName) || servicesDB[0];
    
    let dates = '';
    for (let i = 1; i <= 14; i++) {
        const d = new Date(); d.setDate(d.getDate() + i);
        dates += `<option value="${d.toISOString().split('T')[0]}">${d.toLocaleDateString('ru-RU')} (${d.toLocaleDateString('ru-RU', {weekday:'short'})})</option>`;
    }
    const times = ['10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00'].map(t => `<option value="${t}">${t}</option>`).join('');
    
    const modal = document.createElement('div');
    modal.id = 'bookingModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content modal-payment">
            <span class="modal-close">&times;</span>
            <h3>Запись на процедуру</h3>
            
            <div class="payment-summary">
                <p class="summary-label">Выбрана услуга:</p>
                <p class="summary-total"><span>${selected.name}</span><br><small>${selected.duration} · ${selected.price} руб</small></p>
            </div>
            
            <div class="payment-form-grid">
                <div class="payment-column">
                    <p class="column-title">Дата и время</p>
                    <select id="bookingDate" class="review-input">${dates}</select>
                    <select id="bookingTime" class="review-input">${times}</select>
                </div>
                
                <div class="payment-column">
                    <p class="column-title">Описание процедуры</p>
                    <div class="service-desc-box">${selected.description}</div>
                </div>
            </div>
            
            <div style="margin-bottom: 20px;">
                <p class="column-title">Ваши контактные данные</p>
                <input type="text" id="clientName" placeholder="Ваше имя *" class="review-input">
                <input type="tel" id="clientPhone" placeholder="Телефон *" class="review-input">
                <input type="email" id="clientEmail" placeholder="Email (по желанию)" class="review-input">
                <textarea id="clientComment" placeholder="Комментарий (пожелания...)" rows="2" class="review-textarea"></textarea>
                
                <!-- ГАЛОЧКА СОГЛАСИЯ -->
                <label style="display: flex; align-items: center; gap: 10px; margin-top: 15px; font-size: 14px;">
                    <input type="checkbox" id="consentBooking" style="width: 18px; height: 18px;">
                    Я согласен(на) на <a href="./privacy.html" target="_blank" style="color: #C20071;">обработку персональных данных</a>
                </label>
            </div>
            
            <button id="submitBookingBtn" class="btn-submit">Отправить заявку</button>
            <p class="payment-note"> Мы перезвоним вам в ближайшее время для подтверждения</p>
        </div>`;
    
    document.body.appendChild(modal);
    
    // Блокировка прошедших дат
    const dateSel = modal.querySelector('#bookingDate');
    const min = new Date(); min.setDate(min.getDate() + 1);
    const minStr = min.toISOString().split('T')[0];
    for (let i = dateSel.options.length - 1; i >= 0; i--) {
        if (dateSel.options[i].value < minStr) dateSel.remove(i);
    }
    
    // Отправка заявки
    modal.querySelector('#submitBookingBtn').addEventListener('click', () => {
        const consent = modal.querySelector('#consentBooking').checked;
        if (!consent) return alert('Для отправки заявки необходимо дать согласие на обработку персональных данных');
        
        const srv = selected.name;
        const dt = modal.querySelector('#bookingDate').value;
        const tm = modal.querySelector('#bookingTime').value;
        const nm = modal.querySelector('#clientName').value.trim();
        const ph = modal.querySelector('#clientPhone').value.trim();
        const em = modal.querySelector('#clientEmail').value.trim();
        const cm = modal.querySelector('#clientComment').value.trim();
        
        if (!nm || !ph) return alert('Введите ваше имя и телефон (обязательные поля)');
        if (!dt) return alert('Выберите дату');
        if (!tm) return alert('Выберите время');
        
        saveBooking({ service: srv, date: dt, time: tm, clientName: nm, clientPhone: ph, clientEmail: em, comment: cm, source: 'сайт' });
        modal.remove();
        alert(` Заявка отправлена!\n${srv}\n${dt} в ${tm}\nМы перезвоним для подтверждения.`);
    });
    
    // Закрытие
    const close = () => modal.remove();
    modal.querySelector('.modal-close').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
}

function initBookingButtons() {
    document.querySelectorAll('.btn-book').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const card = btn.closest('.service-card');
            showBookingForm(card?.querySelector('.service-title')?.innerText);
        });
    });
    document.querySelector('.about-buttons .btn-primary')?.addEventListener('click', () => showBookingForm());
    document.querySelector('.about-buttons .btn-secondary')?.addEventListener('click', () => {
        document.querySelector('.gift-certificate')?.scrollIntoView({ behavior: 'smooth' });
    });
}

function initFooterLinks() {
    document.querySelectorAll('.footer-service-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showBookingForm(link.getAttribute('data-service'));
        });
    });
}

function initCustomSelect(selectId, arrowId, dropdownId) {
    const trigger = document.getElementById(selectId);
    const arrow = document.getElementById(arrowId);
    const dropdown = document.getElementById(dropdownId);
    if (!trigger || !arrow || !dropdown) return;
    
    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('.select-dropdown.open').forEach(d => { if (d !== dropdown) d.classList.remove('open'); });
        document.querySelectorAll('.select-arrow.open').forEach(a => { if (a !== arrow) a.classList.remove('open'); });
        dropdown.classList.toggle('open');
        arrow.classList.toggle('open');
    });

    document.addEventListener('click', () => { dropdown.classList.remove('open'); arrow.classList.remove('open'); });
    
    dropdown.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        cb.addEventListener('change', (e) => {
            e.stopPropagation();
            if (selectId === 'sumSelect' && cb.checked) {
                dropdown.querySelectorAll('input[type="checkbox"]').forEach(otherCb => {
                    if (otherCb !== cb) otherCb.checked = false;
                });
            }
            const selected = Array.from(dropdown.querySelectorAll('input:checked')).map(c => {
                const l = c.closest('.select-option'); return l ? l.innerText.trim() : c.value;
            });
            const txt = trigger.querySelector('.select-text');
            if (selected.length === 0) {
                txt.textContent = selectId === 'sumSelect' ? 'Выберите сумму' : 'Выберите услугу';
            } else if (selected.length === 1) {
                txt.textContent = selected[0];
            } else {
                txt.textContent = `Выбрано ${selected.length} позиций`;
            }
        });
    });
}

function showAdminPanel() {
    const bookings = getBookings();
    const certs = JSON.parse(localStorage.getItem('certificates')) || [];
    const modal = document.createElement('div');
    modal.id = 'adminModal'; modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 700px; max-height: 80vh; overflow-y: auto;">
            <span class="modal-close">&times;</span>
            <h3>Админ-панель</h3>
            <div style="margin-bottom: 30px;">
                <h4 style="margin-bottom: 15px;">Записи (${bookings.length})</h4>
                ${bookings.length === 0 ? '<p>Пока нет записей</p>' : `<div style="display:flex;flex-direction:column;gap:10px;">${bookings.slice().reverse().map(b => `<div style="background:#FDF9F5;padding:12px;border-radius:12px;"><div style="display:flex;justify-content:space-between;"><strong>#${b.id}</strong><span style="color:#B48C6C;">${b.date} ${b.time}</span></div><div>${b.service}</div><div>${b.clientName}, ${b.clientPhone}</div>${b.comment?`<div style="font-size:12px;color:#666;">${b.comment}</div>`:''}</div>`).join('')}</div>`}
            </div>
            <div>
                <h4 style="margin-bottom: 15px;">Сертификаты (${certs.length})</h4>
                ${certs.length === 0 ? '<p>Пока нет продаж</p>' : `<div style="display:flex;flex-direction:column;gap:10px;">${certs.slice().reverse().map(c => `<div style="background:#FDF9F5;padding:12px;border-radius:12px;"><div><strong>${c.certificateNumber}</strong> — ${c.amount} руб</div><div>Для: ${c.recipientName} (${c.recipientEmail})</div><div>От: ${c.senderName}</div><div style="font-size:12px;color:#666;">${new Date(c.date).toLocaleString('ru-RU')}</div></div>`).join('')}</div>`}
            </div>
            <div style="margin-top: 20px; display: flex; gap: 10px;">
                <button id="clearBookingsBtn" style="background:#C44;color:white;border:none;padding:8px 16px;border-radius:20px;cursor:pointer;">Очистить записи</button>
                <button id="clearCertsBtn" style="background:#C44;color:white;border:none;padding:8px 16px;border-radius:20px;cursor:pointer;">Очистить сертификаты</button>
            </div>
        </div>`;
    document.body.appendChild(modal);
    modal.querySelector('#clearBookingsBtn')?.addEventListener('click', () => { if(confirm('Удалить все записи?')) { localStorage.setItem('bookings','[]'); modal.remove(); showAdminPanel(); }});
    modal.querySelector('#clearCertsBtn')?.addEventListener('click', () => { if(confirm('Удалить все сертификаты?')) { localStorage.setItem('certificates','[]'); modal.remove(); showAdminPanel(); }});
    const close = () => modal.remove();
    modal.querySelector('.modal-close').addEventListener('click', close);
}

document.addEventListener('keydown', (e) => { if (e.shiftKey && e.key.toLowerCase() === 'a') { e.preventDefault(); showAdminPanel(); }});

function initFaq() {
    document.querySelectorAll('.faq-question').forEach(q => q.addEventListener('click', () => q.closest('.faq-item').classList.toggle('open')));
}

function initScrollToTop() {
    const btn = document.getElementById('scrollToTopBtn');
    if (!btn) return;
    window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 300));
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ===== ЕДИНАЯ ТОЧКА ВХОДА =====
document.addEventListener('DOMContentLoaded', () => {
    initDB();
    displayReviews();
    document.getElementById('prevArrow')?.addEventListener('click', prevPage);
    document.getElementById('nextArrow')?.addEventListener('click', nextPage);
    document.getElementById('addReviewBtn')?.addEventListener('click', showReviewForm);
    
    initCustomSelect('sumSelect', 'sumArrow', 'sumDropdown');
    initCustomSelect('serviceSelect', 'serviceArrow', 'serviceDropdown');
    initCertificatePayment();
    
    initBookingButtons();
    initFooterLinks();
    initFaq();
    initScrollToTop();
    
    console.log(' Берег Счастья: скрипт загружен');
});

// ===== АВТО-ПОДСВЕТКА АКТИВНОГО ПУНКТА МЕНЮ =====
(function() {
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.menu-item').forEach(link => {
        const linkFile = link.getAttribute('href').split('/').pop();
        if (linkFile === currentFile) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
})();
