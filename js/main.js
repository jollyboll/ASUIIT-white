// Видео-карусель фона, хедер, проекты, таблица, письма
document.addEventListener('DOMContentLoaded', () => {
    initVideoCarousel();
    initNavbarHideOnScroll();
    initRightCarousel();           // Правая карусель (без кнопок)
    initAsuServicesCards();        // Сервисы с бэкграунд-картинками
    initPartnersLogos();           // Логотипы партнёров (одна строка)
    initProjectsList();
    initReferenceTable();
    initLettersCarousel();
    initMobileMenu();
    initModals();                  // Модальные окна
    initParallaxBackgrounds();     // Параллакс-эффект для фоновых изображений
    
    if (document.getElementById('teamCompactGrid')) {
        initTeamCompactGrid();
    }
});

// Фоновая видео-карусель
function initVideoCarousel() {
    const videos = document.querySelectorAll('.bg-video');
    if (videos.length === 0) return;
    
    let currentIndex = 0;
    
    function switchVideo() {
        videos[currentIndex].classList.remove('active');
        videos[currentIndex].pause();
        
        currentIndex = (currentIndex + 1) % videos.length;
        
        videos[currentIndex].classList.add('active');
        videos[currentIndex].play().catch(e => console.log('Video autoplay blocked'));
    }
    
    videos[0].classList.add('active');
    videos[0].play().catch(e => console.log('Video autoplay blocked'));
    
    setInterval(switchVideo, 8000);
}

// Хедер пропадает при скролле вниз
function initNavbarHideOnScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    let lastScrollY = window.scrollY;
    let ticking = false;
    
    function handleScroll() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.classList.add('hidden');
        } else if (currentScrollY < lastScrollY) {
            navbar.classList.remove('hidden');
        }
        
        lastScrollY = currentScrollY;
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(handleScroll);
            ticking = true;
        }
    });
}

// Правая карусель с PNG (6 слайдов) - БЕЗ КНОПОК НАВИГАЦИИ
function initRightCarousel() {
    const track = document.getElementById('rightCarouselTrack');
    const dotsContainer = document.getElementById('rightCarouselDots');
    
    if (!track) return;
    
    const slides = document.querySelectorAll('.right-carousel-slide');
    const slideCount = slides.length;
    let currentIndex = 0;
    let autoInterval;
    
    function updateCarousel() {
        const slideWidth = slides[0].offsetWidth;
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
        
        if (dotsContainer) {
            const dots = dotsContainer.querySelectorAll('.right-carousel-dot');
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentIndex);
            });
        }
    }
    
    function startAuto() {
        if (autoInterval) clearInterval(autoInterval);
        autoInterval = setInterval(() => {
            currentIndex = (currentIndex + 1) % slideCount;
            updateCarousel();
        }, 4000);
    }
    
    function stopAuto() {
        if (autoInterval) {
            clearInterval(autoInterval);
            autoInterval = null;
        }
    }
    
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < slideCount; i++) {
            const dot = document.createElement('button');
            dot.classList.add('right-carousel-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                currentIndex = i;
                updateCarousel();
                stopAuto();
                startAuto();
            });
            dotsContainer.appendChild(dot);
        }
    }
    
    const container = document.querySelector('.right-carousel-container');
    if (container) {
        container.addEventListener('mouseenter', stopAuto);
        container.addEventListener('mouseleave', startAuto);
    }
    
    startAuto();
    window.addEventListener('resize', () => updateCarousel());
}

// Сервисы АСУ и ИТ с бэкграунд-картинками (горизонтально)
const asuServices = [
    {
        id: "software",
        title: "Разработка ПО",
        description: "Создание SCADA, MES, IIoT решений",
        bgImage: "software-dev.png",
        modalId: "modal-software"
    },
    {
        id: "cabinets",
        title: "Разработка шкафов управления",
        description: "Изготовление шкафов автоматики",
        bgImage: "control-cabinets.png",
        modalId: "modal-cabinets"
    },
    {
        id: "plc",
        title: "Программирование контроллеров",
        description: "Siemens, Овен, АБАК",
        bgImage: "plc-programming.png",
        modalId: "modal-plc"
    },
    {
        id: "automation",
        title: "Создание систем автоматизации",
        description: "АСУ ТП любого уровня",
        bgImage: "automation-systems.png",
        modalId: "modal-automation"
    },
    {
        id: "commissioning",
        title: "Пусконаладка",
        description: "Шеф-монтаж, настройка",
        bgImage: "commissioning.png",
        modalId: "modal-commissioning"
    },
    {
        id: "operation",
        title: "Ввод в эксплуатацию",
        description: "Сопровождение, обучение",
        bgImage: "operation-start.png",
        modalId: "modal-operation"
    },
    {
        id: "turnkey",
        title: "Проекты под ключ",
        description: "Полный цикл реализации",
        bgImage: "turnkey-projects.png",
        modalId: "modal-turnkey"
    }
];

function initAsuServicesCards() {
    const container = document.querySelector('.asu-services-horizontal');
    if (!container) return;
    
    container.innerHTML = asuServices.map(service => `
        <div class="asu-service-card" data-modal="${service.modalId}" style="background-image: url('assets/images/asu-services/${service.bgImage}');">
            <div class="asu-service-card-content">
                <h4>${service.title}</h4>
                <p>${service.description}</p>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.asu-service-card').forEach(card => {
        card.addEventListener('click', () => {
            const modalId = card.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            }
        });
    });
}

// Партнеры с логотипами - В ОДНУ СТРОКУ
const partners = [
    { name: "MasterSCADA", logo: "masterscada.png" },
    { name: "АБАК", logo: "abak.png" },
    { name: "ОВЕН", logo: "oven.png" },
    { name: "Вектор", logo: "vektor.png" },
    { name: "Струна", logo: "struna.png" },
    { name: "Игла", logo: "igla.png" },
    { name: "Промприбор", logo: "prompribor.png" }
];

function initPartnersLogos() {
    const container = document.getElementById('partnersLogosContainer');
    if (!container) return;
    
    container.innerHTML = partners.map(partner => `
        <div class="partner-logo">
            <img src="assets/images/partners/${partner.logo}" alt="${partner.name}" onerror="this.src='https://placehold.co/120x60/2d3a46/white?text=${partner.name}'">
        </div>
    `).join('');
}

// Модальные окна
function initModals() {
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.modal-close');
    
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = '';
            }
        });
    });
    
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal').forEach(modal => {
                if (modal.style.display === 'flex') {
                    modal.style.display = 'none';
                    document.body.style.overflow = '';
                }
            });
        }
    });
}

// ПАРАЛЛАКС-ЭФФЕКТ ДЛЯ ФОНОВЫХ ИЗОБРАЖЕНИЙ
function initParallaxBackgrounds() {
    const sections = document.querySelectorAll('.parallax-section');
    
    function updateParallax() {
        sections.forEach(section => {
            const speed = parseFloat(section.getAttribute('data-speed')) || 0.3;
            const yPos = -(window.scrollY * speed);
            // Применяем смещение только если секция видима
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                section.style.backgroundPosition = `center ${yPos}px`;
            }
        });
        requestAnimationFrame(updateParallax);
    }
    
    // Инициализируем начальные позиции
    sections.forEach(section => {
        section.style.backgroundAttachment = 'scroll';
        section.style.backgroundPosition = 'center 0px';
    });
    
    updateParallax();
}

// Данные проектов (10 проектов с каруселями) - без изменений
const projectsData = [
    {
        name: "Система контроля и учета доступа",
        description: "Автоматизированная система идентификации автотранспорта на базе RFID-технологии для контроля въезда и операции налива нефтепродуктов.",
        tags: ["АСУ ТП", " MasterSCADA ", " RFID ",  " JSON "],
        photos: ["assets/images/projects/project-1/photo-1.jpg", "assets/images/projects/project-1/photo-2.jpg", "assets/images/projects/project-1/photo-3.jpg"]
    },
    {
        name: "Система измерения массы нефти в резервуарах вертикальных СУЗУНСКОГО МЕСТОРОЖДЕНИЯ",
        description: "Нефтегазовая промышленность, Автоматизация измерений массы, объема, уровня, температуры и давления нефти в резервуарах, управление технологическими процессами, ведение журналов событий и архивирование данных.",
        tags: ["ВЕКТОР-ДТ", "MasterSCADA", "Изготовление ШУ"],
        photos: ["assets/images/projects/project-2/photo-1.jpg", "assets/images/projects/project-2/photo-2.jpg"]
    },
    {
        name: "ИТ-инфраструктура нефтеналивного терминала",
        description: "Построение отказоустойчивой сети и ЦОД для морского терминала. ВОЛС, промышленные коммутаторы, системы резервного копирования.",
        tags: ["ИТ-инфраструктура", "ЦОД", "ВОЛС"],
        photos: ["assets/images/projects/project-3/photo-1.jpg", "assets/images/projects/project-3/photo-2.jpg", "assets/images/projects/project-3/photo-3.jpg"]
    },
    {
        name: "АСУ ТП гидрокрекинга",
        description: "Модернизация системы управления установкой гидрокрекинга. Замена устаревшего оборудования на современные PLC (Овен, АБАК), разработка алгоритмов управления.",
        tags: ["АСУ ТП", "Овен", "АБАК"],
        photos: ["assets/images/projects/project-4/photo-1.jpg", "assets/images/projects/project-4/photo-2.jpg"]
    },
    {
        name: "Система учета нефтепродуктов",
        description: "Внедрение автоматизированной системы коммерческого учета нефтепродуктов с использованием уровнемеров Вектор, Струна, Игла. Интеграция с системой ЭТРН.",
        tags: ["Учет", "Уровнемеры", "Промприбор"],
        photos: ["assets/images/projects/project-5/photo-1.jpg", "assets/images/projects/project-5/photo-2.jpg", "assets/images/projects/project-5/photo-3.jpg"]
    },
    {
        name: "Шкафы управления насосными агрегатами",
        description: "Разработка и изготовление шкафов управления для насосных агрегатов. Частотные преобразователи, системы защиты, удаленный мониторинг.",
        tags: ["Шкафы управления", "Электротехника"],
        photos: ["assets/images/projects/project-6/photo-1.jpg", "assets/images/projects/project-6/photo-2.jpg"]
    },
    {
        name: "SCADA-система магистрального трубопровода",
        description: "Разработка SCADA-системы на базе MasterSCADA для управления магистральным нефтепроводом. Мониторинг параметров, диспетчеризация.",
        tags: ["SCADA", "MasterSCADA", "Трубопровод"],
        photos: ["assets/images/projects/project-7/photo-1.jpg", "assets/images/projects/project-7/photo-2.jpg"]
    },
    {
        name: "Автоматизация резервуарного парка",
        description: "Комплексная автоматизация резервуарного парка. Системы измерения уровня, температуры, противопожарная защита, автоматические задвижки.",
        tags: ["Резервуарный парк", "Пожарная безопасность"],
        photos: ["assets/images/projects/project-8/photo-1.jpg", "assets/images/projects/project-8/photo-2.jpg", "assets/images/projects/project-8/photo-3.jpg"]
    },
    {
        name: "Киберзащита АСУ ТП",
        description: "Внедрение комплекса средств защиты информации для АСУ ТП в соответствии с требованиями IEC 62443. Аудит, установка NGFW, сегментация сетей.",
        tags: ["Кибербезопасность", "IEC 62443"],
        photos: ["assets/images/projects/project-9/photo-1.jpg", "assets/images/projects/project-9/photo-2.jpg"]
    },
    {
        name: "Разработка ПО для предиктивной аналитики",
        description: "Создание системы предиктивной аналитики оборудования на основе машинного обучения. Прогнозирование отказов, оптимизация ТОиР.",
        tags: ["IIoT", "ML", "Предиктивная аналитика"],
        photos: ["assets/images/projects/project-10/photo-1.jpg", "assets/images/projects/project-10/photo-2.jpg"]
    }
];

function initProjectsList() {
    const container = document.getElementById('projectsList');
    if (!container) return;
    
    container.innerHTML = projectsData.map((project, idx) => `
        <div class="project-item">
            <div class="project-content">
                <div class="project-info">
                    <h3>${project.name}</h3>
                    <p>${project.description}</p>
                    <div class="project-details">
                        ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                    </div>
                </div>
                <div class="project-carousel" data-project-idx="${idx}">
                    <div class="project-carousel-track">
                        ${project.photos.map(photo => `
                            <div class="project-carousel-slide" style="background-image: url('${photo}'); background-size: cover; background-position: center;"></div>
                        `).join('')}
                    </div>
                    ${project.photos.length > 1 ? `
                        <button class="project-carousel-btn project-carousel-prev">‹</button>
                        <button class="project-carousel-btn project-carousel-next">›</button>
                        <div class="project-carousel-dots"></div>
                    ` : ''}
                </div>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.project-carousel').forEach((carousel, idx) => {
        initProjectCarousel(carousel, projectsData[idx].photos.length);
    });
}

function initProjectCarousel(container, slideCount) {
    if (slideCount <= 1) return;
    
    const track = container.querySelector('.project-carousel-track');
    const slides = container.querySelectorAll('.project-carousel-slide');
    const prevBtn = container.querySelector('.project-carousel-prev');
    const nextBtn = container.querySelector('.project-carousel-next');
    const dotsContainer = container.querySelector('.project-carousel-dots');
    
    let currentIndex = 0;
    let autoInterval;
    
    function updateCarousel() {
        const slideWidth = slides[0].offsetWidth;
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
        
        if (dotsContainer) {
            const dots = dotsContainer.querySelectorAll('.project-dot');
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentIndex);
            });
        }
    }
    
    function startAuto() {
        if (autoInterval) clearInterval(autoInterval);
        autoInterval = setInterval(() => {
            currentIndex = (currentIndex + 1) % slideCount;
            updateCarousel();
        }, 5000);
    }
    
    function stopAuto() {
        if (autoInterval) {
            clearInterval(autoInterval);
            autoInterval = null;
        }
    }
    
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < slideCount; i++) {
            const dot = document.createElement('button');
            dot.classList.add('project-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                currentIndex = i;
                updateCarousel();
                stopAuto();
                startAuto();
            });
            dotsContainer.appendChild(dot);
        }
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + slideCount) % slideCount;
            updateCarousel();
            stopAuto();
            startAuto();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % slideCount;
            updateCarousel();
            stopAuto();
            startAuto();
        });
    }
    
    container.addEventListener('mouseenter', stopAuto);
    container.addEventListener('mouseleave', startAuto);
    
    startAuto();
    window.addEventListener('resize', () => updateCarousel());
}

// Референс-лист: 35 проектов
function initReferenceTable() {
    const tbody = document.getElementById('referenceTableBody');
    if (!tbody) return;
    
    const projects = generateProjectsData(35);
    
    tbody.innerHTML = projects.map(proj => `
        <tr>
            <td>${proj.id}</td>
            <td><strong>${proj.name}</strong></td>
            <td>${proj.client}</td>
            <td>${proj.year}</td>
            <td>${proj.scope}</td>
        </tr>
    `).join('');
}

function generateProjectsData(count) {
    const clients = [
        "Газпром нефть", "Лукойл", "Роснефть", "Татнефть", "Сургутнефтегаз",
        "Сибур", "НОВАТЭК", "Славнефть", "Башнефть", "РуссНефть"
    ];
    
    const projectNames = [
        "Автоматизация установки ЭЛОУ-АВТ", "Внедрение АСУ ТП гидрокрекинга",
        "Система управления резервуарным парком", "Цифровая диспетчерская НПЗ",
        "ИТ-инфраструктура нефтеналивного терминала", "MES-система для НПЗ",
        "Киберзащита АСУ ТП", "SCADA-система магистрального трубопровода",
        "Волоконно-оптическая линия связи", "ЦОД промышленного предприятия"
    ];
    
    const scopes = [
        "Полный цикл: проектирование, поставка, ПНР",
        "Поставка оборудования, программирование",
        "Модернизация системы управления",
        "Разработка ПО, пусконаладка",
        "Строительство ЦОД, монтаж ВОЛС",
        "Внедрение MES, обучение персонала"
    ];
    
    const projects = [];
    for (let i = 1; i <= count; i++) {
        projects.push({
            id: i,
            name: projectNames[i % projectNames.length] + ` (объект №${i})`,
            client: clients[i % clients.length],
            year: 2018 + (i % 7),
            scope: scopes[i % scopes.length]
        });
    }
    return projects;
}

// Карусель благодарственных писем
function initLettersCarousel() {
    const track = document.getElementById('lettersTrack');
    const prevBtn = document.querySelector('.letters-prev');
    const nextBtn = document.querySelector('.letters-next');
    const dotsContainer = document.getElementById('lettersDots');
    
    if (!track) return;
    
    const letters = [];
    for (let i = 1; i <= 12; i++) {
        letters.push({
            img: `assets/images/letters/letter-${i}.jpg`,
            title: `Благодарственное письмо №${i}`
        });
    }
    
    track.innerHTML = letters.map(letter => `
        <div class="letter-card">
            <img src="${letter.img}" alt="${letter.title}" onerror="this.src='https://placehold.co/400x300/2d3a46/white?text=Благодарственное+письмо'">
            <p>${letter.title}</p>
        </div>
    `).join('');
    
    const cards = document.querySelectorAll('.letter-card');
    const cardCount = cards.length;
    let currentIndex = 0;
    let autoInterval;
    let cardsPerView = 3;
    
    function updateCardsPerView() {
        if (window.innerWidth <= 768) cardsPerView = 1;
        else if (window.innerWidth <= 1024) cardsPerView = 2;
        else cardsPerView = 3;
    }
    
    function updateCarousel() {
        updateCardsPerView();
        const cardWidth = cards[0]?.offsetWidth + 24 || 400;
        const offset = currentIndex * cardWidth;
        track.style.transform = `translateX(-${offset}px)`;
        track.style.transition = 'transform 0.5s ease';
        
        if (dotsContainer) {
            const dots = dotsContainer.querySelectorAll('.dot');
            const totalDots = Math.ceil(cardCount / cardsPerView);
            const activeDot = Math.floor(currentIndex / cardsPerView);
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === activeDot);
            });
        }
    }
    
    function startAuto() {
        if (autoInterval) clearInterval(autoInterval);
        autoInterval = setInterval(() => {
            updateCardsPerView();
            const maxIndex = Math.max(0, cardCount - cardsPerView);
            if (currentIndex + cardsPerView >= cardCount) {
                currentIndex = 0;
            } else {
                currentIndex += cardsPerView;
            }
            updateCarousel();
        }, 5000);
    }
    
    function stopAuto() {
        if (autoInterval) {
            clearInterval(autoInterval);
            autoInterval = null;
        }
    }
    
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        const totalDots = Math.ceil(cardCount / cardsPerView);
        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('button');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                updateCardsPerView();
                currentIndex = i * cardsPerView;
                if (currentIndex + cardsPerView > cardCount) {
                    currentIndex = Math.max(0, cardCount - cardsPerView);
                }
                updateCarousel();
                stopAuto();
                startAuto();
            });
            dotsContainer.appendChild(dot);
        }
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            updateCardsPerView();
            currentIndex = Math.max(0, currentIndex - cardsPerView);
            updateCarousel();
            stopAuto();
            startAuto();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            updateCardsPerView();
            if (currentIndex + cardsPerView < cardCount) {
                currentIndex += cardsPerView;
            } else {
                currentIndex = 0;
            }
            updateCarousel();
            stopAuto();
            startAuto();
        });
    }
    
    const container = document.querySelector('.letters-carousel-container');
    if (container) {
        container.addEventListener('mouseenter', stopAuto);
        container.addEventListener('mouseleave', startAuto);
    }
    
    startAuto();
    window.addEventListener('resize', () => updateCarousel());
}

// Компактная команда для team.html (10 человек, уменьшенные области)
const teamCompactData = [
    { name: "Алексей Иванов", position: "Руководитель отдела АСУ и ИТ", bio: "Опыт 18 лет. Реализовал более 30 крупных проектов для НПЗ.", photos: ["assets/images/team/ivanov-1.jpg", "assets/images/team/ivanov-2.jpg", "assets/images/team/ivanov-3.jpg"] },
    { name: "Дмитрий Петров", position: "Главный инженер АСУ ТП", bio: "Специалист по Siemens PCS7, SCADA. Опыт 12 лет.", photos: ["assets/images/team/petrov-1.jpg", "assets/images/team/petrov-2.jpg"] },
    { name: "Екатерина Смирнова", position: "Руководитель ИТ-инфраструктуры", bio: "Эксперт по ЦОД, кибербезопасности. CISSP.", photos: ["assets/images/team/smirnova-1.jpg", "assets/images/team/smirnova-2.jpg"] },
    { name: "Сергей Кузнецов", position: "Ведущий разработчик MES", bio: "Разработка промышленных приложений, интеграция с ERP.", photos: ["assets/images/team/kuznetsov-1.jpg", "assets/images/team/kuznetsov-2.jpg"] },
    { name: "Мария Соколова", position: "Project Manager", bio: "Управление проектами. PMP сертифицирована.", photos: ["assets/images/team/sokolova-1.jpg", "assets/images/team/sokolova-2.jpg"] },
    { name: "Андрей Морозов", position: "Старший инженер АСУ ТП", bio: "Программирование PLC (Siemens, Овен), пусконаладка.", photos: ["assets/images/team/morozov-1.jpg"] },
    { name: "Ольга Волкова", position: "Руководитель группы SCADA", bio: "Разработка SCADA-систем (WinCC, Trace Mode, MasterSCADA).", photos: ["assets/images/team/volkova-1.jpg", "assets/images/team/volkova-2.jpg"] },
    { name: "Игорь Титов", position: "Специалист по кибербезопасности", bio: "Аудит защищенности, внедрение средств защиты.", photos: ["assets/images/team/titov-1.jpg"] },
    { name: "Наталья Павлова", position: "Руководитель отдела разработки", bio: "Разработка промышленного ПО, цифровые двойники.", photos: ["assets/images/team/pavlova-1.jpg", "assets/images/team/pavlova-2.jpg"] },
    { name: "Владимир Степанов", position: "Ведущий инженер по КИПиА", bio: "Подбор и настройка КИП, калибровка, метрология.", photos: ["assets/images/team/stepanov-1.jpg", "assets/images/team/stepanov-2.jpg"] }
];

function initTeamCompactGrid() {
    const container = document.getElementById('teamCompactGrid');
    if (!container) return;
    
    container.innerHTML = teamCompactData.map((member, idx) => `
        <div class="team-compact-card">
            <div class="team-compact-carousel" data-team-idx="${idx}">
                <div class="carousel-track">
                    ${member.photos.map(photo => `
                        <div class="carousel-slide" style="background-image: url('${photo}'); background-size: cover; background-position: center;"></div>
                    `).join('')}
                </div>
                ${member.photos.length > 1 ? `
                    <button class="team-compact-carousel-btn team-compact-prev">‹</button>
                    <button class="team-compact-carousel-btn team-compact-next">›</button>
                    <div class="team-compact-dots"></div>
                ` : ''}
            </div>
            <div class="team-compact-info">
                <h3>${member.name}</h3>
                <div class="team-compact-position">${member.position}</div>
                <p class="team-compact-bio">${member.bio}</p>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.team-compact-carousel').forEach((carousel, idx) => {
        initCompactTeamCarousel(carousel, teamCompactData[idx].photos.length);
    });
}

function initCompactTeamCarousel(container, slideCount) {
    if (slideCount <= 1) return;
    
    const track = container.querySelector('.carousel-track');
    const slides = container.querySelectorAll('.carousel-slide');
    const prevBtn = container.querySelector('.team-compact-prev');
    const nextBtn = container.querySelector('.team-compact-next');
    const dotsContainer = container.querySelector('.team-compact-dots');
    
    let currentIndex = 0;
    let autoInterval;
    
    function updateCarousel() {
        const slideWidth = slides[0].offsetWidth;
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
        
        if (dotsContainer) {
            const dots = dotsContainer.querySelectorAll('.team-compact-dot');
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentIndex);
            });
        }
    }
    
    function startAuto() {
        if (autoInterval) clearInterval(autoInterval);
        autoInterval = setInterval(() => {
            currentIndex = (currentIndex + 1) % slideCount;
            updateCarousel();
        }, 4000);
    }
    
    function stopAuto() {
        if (autoInterval) {
            clearInterval(autoInterval);
            autoInterval = null;
        }
    }
    
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < slideCount; i++) {
            const dot = document.createElement('button');
            dot.classList.add('team-compact-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                currentIndex = i;
                updateCarousel();
                stopAuto();
                startAuto();
            });
            dotsContainer.appendChild(dot);
        }
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + slideCount) % slideCount;
            updateCarousel();
            stopAuto();
            startAuto();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % slideCount;
            updateCarousel();
            stopAuto();
            startAuto();
        });
    }
    
    container.addEventListener('mouseenter', stopAuto);
    container.addEventListener('mouseleave', startAuto);
    
    startAuto();
    window.addEventListener('resize', () => updateCarousel());
}

function initMobileMenu() {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}