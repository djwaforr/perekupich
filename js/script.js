document.addEventListener('DOMContentLoaded', () => {
  
  // Бургер-меню
  const burger = document.getElementById('burgerBtn');
  const navMenu = document.getElementById('navMenu');
  if (burger && navMenu) {
    burger.addEventListener('click', () => navMenu.classList.toggle('active'));
    document.addEventListener('click', (e) => {
      if (!burger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
      }
    });
  }

  // Расширенный каталог (12 автомобилей включая спорткары)
  const carsData = [
    { id: 1, brand: 'BMW', model: 'X5 M50i', year: 2021, mileage: 28500, trans: 'Автомат', body: 'Внедорожник', price: 7900000, img: 'https://avatars.mds.yandex.net/get-autoru-vos/2184575/3e042a2a6372668b78011cd779f060ef/1200x900', slug: 'bmw-x5' },
    { id: 2, brand: 'Mercedes', model: 'GLE 450', year: 2022, mileage: 17400, trans: 'Автомат', body: 'Внедорожник', price: 8900000, img: 'https://avatars.mds.yandex.net/get-autoru-vos/18105905/2959dd5cc6ffc739a11b0207aa8a23a2/1200x900', slug: 'mercedes-gle' },
    { id: 3, brand: 'Audi', model: 'Q7 55 TFSI', year: 2020, mileage: 44000, trans: 'Автомат', body: 'Внедорожник', price: 6100000, img: 'https://avatars.mds.yandex.net/get-autoru-vos/2176223/7dce31f1394d7afed75f5434f055572d/1200x900', slug: 'audi-q7' },
    { id: 4, brand: 'Porsche', model: 'Cayenne S', year: 2022, mileage: 12100, trans: 'Автомат', body: 'Внедорожник', price: 12800000, img: 'https://avatars.mds.yandex.net/get-autoru-vos/16153624/611e6f0621668c8eb131273127c12e19/1200x900', slug: 'porsche-cayenne' },
    { id: 5, brand: 'BMW', model: 'M8 Competition', year: 2021, mileage: 15900, trans: 'Робот', body: 'Купе', price: 13200000, img: 'https://avatars.mds.yandex.net/get-autoru-vos/4530839/46e851066f718effe3bd891085936432/1200x900', slug: 'bmw-m8' },
    { id: 6, brand: 'Mercedes', model: 'E 300', year: 2022, mileage: 9800, trans: 'Автомат', body: 'Седан', price: 6500000, img: 'https://i.gaw.to/content/photos/26/19/261962_2017_Mercedes-Benz_E-Class.jpg?1024x640', slug: 'mercedes-e300' },
    { id: 7, brand: 'Audi', model: 'RS6 Avant', year: 2022, mileage: 23000, trans: 'Робот', body: 'Универсал', price: 11200000, img: 'https://avatars.mds.yandex.net/get-autoru-vos/1541975/85e87434934e512e5b84337d842b3ccf/1200x900', slug: 'audi-rs6' },
    { id: 8, brand: 'Lexus', model: 'LX 570', year: 2021, mileage: 37000, trans: 'Автомат', body: 'Внедорожник', price: 9800000, img: 'https://avatars.mds.yandex.net/get-autoru-vos/2171484/a54780ac059b4004416dd03cd3e2c98d/1200x900', slug: 'lexus-lx' },
    { id: 9, brand: 'Porsche', model: '911 Turbo S', year: 2023, mileage: 5200, trans: 'Робот', body: 'Спорткар', price: 18900000, img: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=400&auto=format', slug: 'porsche-911' },
    { id: 10, brand: 'Ferrari', model: 'Roma', year: 2022, mileage: 3800, trans: 'Робот', body: 'Спорткар', price: 22900000, img: 'https://avatars.mds.yandex.net/get-autoru-vos/16417992/edc38e626f339a703f39df03c80c042a/1200x900', slug: 'ferrari-roma' },
    { id: 11, brand: 'Lamborghini', model: 'Urus', year: 2022, mileage: 12500, trans: 'Автомат', body: 'Внедорожник', price: 24900000, img: 'https://avatars.mds.yandex.net/get-autoru-vos/6014934/5260b1aada7755825c3f015b03f72d76/1200x900', slug: 'lamborghini-urus' },
    { id: 12, brand: 'BMW', model: 'M4 Competition', year: 2023, mileage: 4200, trans: 'Робот', body: 'Купе', price: 9900000, img: 'https://avatars.mds.yandex.net/get-autoru-vos/11574941/ae652e891875a3c1a8ebf9f18b4626b1/1200x900', slug: 'bmw-m4' }
  ];

  const carsContainer = document.getElementById('carsContainer');
  if (carsContainer) {
    let filteredCars = [...carsData];
    
    const searchInput = document.getElementById('searchInput');
    const brandFilter = document.getElementById('brandFilter');
    const bodyFilter = document.getElementById('bodyFilter');
    const transFilter = document.getElementById('transFilter');
    const priceSlider = document.getElementById('priceSlider');
    const mileageSlider = document.getElementById('mileageSlider');
    const priceValue = document.getElementById('priceValue');
    const mileageValue = document.getElementById('mileageValue');
    const resetBtn = document.getElementById('resetFilters');

    function renderCars() {
      carsContainer.innerHTML = '';
      if (filteredCars.length === 0) {
        carsContainer.innerHTML = '<div class="glass-card" style="padding:40px; text-align:center; grid-column:1/-1;">Автомобилей не найдено. Измените параметры фильтра.</div>';
        return;
      }
      filteredCars.forEach(car => {
        carsContainer.innerHTML += `
          <div class="car-card">
            <img class="car-img" src="${car.img}" alt="${car.brand} ${car.model}">
            <div class="car-title">${car.brand} ${car.model}</div>
            <div class="car-details">
              <span>${car.year} г.</span>
              <span>${car.mileage.toLocaleString()} км</span>
              <span>${car.trans}</span>
              <span>${car.body}</span>
            </div>
            <div class="car-price">${car.price.toLocaleString()} ₽</div>
            <a href="car-${car.slug}.html" class="btn-detail">Подробнее</a>
          </div>
        `;
      });
    }

    function filterCarsFunc() {
      const searchTerm = searchInput?.value.toLowerCase() || '';
      const brand = brandFilter?.value || 'all';
      const body = bodyFilter?.value || 'all';
      const trans = transFilter?.value || 'all';
      const maxPrice = parseInt(priceSlider?.value || 35000000);
      const maxMileage = parseInt(mileageSlider?.value || 150000);

      filteredCars = carsData.filter(car => {
        const matchSearch = (car.brand + ' ' + car.model).toLowerCase().includes(searchTerm);
        const matchBrand = brand === 'all' || car.brand === brand;
        const matchBody = body === 'all' || car.body === body;
        const matchTrans = trans === 'all' || car.trans === trans;
        const matchPrice = car.price <= maxPrice;
        const matchMile = car.mileage <= maxMileage;
        return matchSearch && matchBrand && matchBody && matchTrans && matchPrice && matchMile;
      });
      renderCars();
    }

    function updateLabels() {
      if (priceValue) priceValue.innerText = `до ${Number(priceSlider?.value || 0).toLocaleString()} ₽`;
      if (mileageValue) mileageValue.innerText = `до ${Number(mileageSlider?.value || 0).toLocaleString()} км`;
      filterCarsFunc();
    }

    if (priceSlider) priceSlider.addEventListener('input', updateLabels);
    if (mileageSlider) mileageSlider.addEventListener('input', updateLabels);
    if (searchInput) searchInput.addEventListener('input', filterCarsFunc);
    if (brandFilter) brandFilter.addEventListener('change', filterCarsFunc);
    if (bodyFilter) bodyFilter.addEventListener('change', filterCarsFunc);
    if (transFilter) transFilter.addEventListener('change', filterCarsFunc);
    
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (brandFilter) brandFilter.value = 'all';
        if (bodyFilter) bodyFilter.value = 'all';
        if (transFilter) transFilter.value = 'all';
        if (priceSlider) priceSlider.value = '35000000';
        if (mileageSlider) mileageSlider.value = '150000';
        updateLabels();
      });
    }
    updateLabels();
  }

  // Кредитный калькулятор
  const carPrice = document.getElementById('carPrice');
  const priceRange = document.getElementById('priceRangeCalc');
  const initialPay = document.getElementById('initialPay');
  const initialRange = document.getElementById('initialRange');
  const loanTerm = document.getElementById('loanTerm');
  const monthlySpan = document.getElementById('monthlyPayment');
  const loanAmountSpan = document.getElementById('loanAmount');

  if (carPrice && monthlySpan) {
    function calcCredit() {
      let price = parseFloat(carPrice.value);
      let initial = parseFloat(initialPay?.value || 0);
      let term = parseInt(loanTerm?.value || 36);
      let loanAmount = price - initial;
      if (loanAmountSpan) loanAmountSpan.innerText = Math.round(loanAmount).toLocaleString();
      
      if (loanAmount <= 0) {
        monthlySpan.innerText = '0';
        return;
      }
      let monthlyRate = 0.1 / 12 / 100;
      let payment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
      monthlySpan.innerText = Math.round(payment).toLocaleString();
    }

    if (carPrice && priceRange) {
      carPrice.addEventListener('input', () => { if(priceRange) priceRange.value = carPrice.value; calcCredit(); });
      priceRange.addEventListener('input', () => { carPrice.value = priceRange.value; calcCredit(); });
    }
    if (initialPay && initialRange) {
      initialPay.addEventListener('input', () => { initialRange.value = initialPay.value; calcCredit(); });
      initialRange.addEventListener('input', () => { initialPay.value = initialRange.value; calcCredit(); });
    }
    if (loanTerm) loanTerm.addEventListener('change', calcCredit);
    calcCredit();
  }

  // Форма обратной связи
  const testDriveBtn = document.getElementById('testDriveBtn');
  const callbackBtn = document.getElementById('callbackBtn');
  const formMessage = document.getElementById('formMessage');

  function sendLead(type) {
    const name = document.getElementById('userName')?.value.trim() || '';
    const phone = document.getElementById('userPhone')?.value.trim() || '';
    
    if (!name || !phone) {
      if (formMessage) {
        formMessage.innerText = '❌ Пожалуйста, заполните имя и телефон';
        formMessage.style.color = '#ff7a00';
        setTimeout(() => formMessage.innerText = '', 3000);
      }
      return;
    }
    
    const msg = type === 'test' 
      ? '✅ Заявка на тест-драйв принята! Менеджер свяжется с вами.'
      : '✅ Заказ звонка принят! Мы перезвоним в течение 15 минут.';
    
    if (formMessage) {
      formMessage.innerText = msg;
      setTimeout(() => formMessage.innerText = '', 4000);
    }
    
    const nameInput = document.getElementById('userName');
    const phoneInput = document.getElementById('userPhone');
    if (nameInput) nameInput.value = '';
    if (phoneInput) phoneInput.value = '';
  }
  
  if (testDriveBtn) testDriveBtn.addEventListener('click', (e) => { e.preventDefault(); sendLead('test'); });
  if (callbackBtn) callbackBtn.addEventListener('click', () => sendLead('callback'));

  // Функция для открытия карты из футера
  function initFooterMap() {
    const mapElements = document.querySelectorAll('[id^="footer-map"]');
    mapElements.forEach(el => {
      el.addEventListener('click', () => {
        window.open('https://yandex.ru/maps/?text=Санкт-Петербург, Невский проспект, 88', '_blank');
      });
    });
  }
  initFooterMap();
});