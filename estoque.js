// ========================================
// E-CAR MOTORS - JAVASCRIPT
// ========================================

// Vehicle Data
const vehicles = [
    {
        id: 1,
        brand: "Jeep",
        model: "Compass Limited",
        year: 2024,
        price: 189900,
        mileage: 0,
        mileageText: "0 km",
        fuel: "Flex",
        transmission: "Automático",
        style: "SUV",
        color: "Preto",
        featured: true,
        description: "Jeep Compass Limited 4x2, SUV premium com design robusto e tecnologia de ponta. Motor turbo flex com 185cv, perfeito para quem busca conforto e desempenho.",
        optionals: ["Ar Condicionado Digital Dual Zone", "Central Multimídia 10.1\"", "Câmera de Ré HD", "Sensor de Estacionamento", "Rodas 18\" Liga Leve", "Keyless Entry", "Start/Stop", "Controle de Estabilidade"],
        image: "Compass Limited.jpeg"
    },
    {
        id: 2,
        brand: "Toyota",
        model: "Corolla XEi Hybrid",
        year: 2024,
        price: 159900,
        mileage: 0,
        mileageText: "0 km",
        fuel: "Híbrido",
        transmission: "CVT",
        style: "Sedan",
        color: "Prata",
        featured: true,
        description: "Toyota Corolla XEi Hybrid, o sedan mais vendido do Brasil em sua versão híbrida. Economia excepcional com consumo de até 18km/l na cidade.",
        optionals: ["Sistema Híbrido", "Central Multimídia", "Bancos em Couro Ecológico", "Piloto Automático Adaptativo", "Sensor de Estacionamento 360°", "Farol Full LED", "Toyota Safety Sense"],
        image: "Corolla XEi Hybrid.jpeg"
    },
    {
        id: 3,
        brand: "Volkswagen",
        model: "T-Cross Highline TSI",
        year: 2024,
        price: 139900,
        mileage: 0,
        mileageText: "0 km",
        fuel: "Flex",
        transmission: "Automático",
        style: "SUV",
        color: "Branco",
        featured: true,
        description: "Volkswagen T-Cross Highline com motor TSI turbo de 150cv. SUV urbano com tecnologia alemã, ideal para o dia a dia na cidade.",
        optionals: ["Painel Digital Active Info Display", "ACC - Controle Adaptativo de Cruzeiro", "Teto Solar Panorâmico", "Bancos em Couro", "Som Beats Premium", "Farol Full LED", "Park Assist"],
        image: "Volkswagen T-Cross Highline TSI.jpeg"
    },
    {
        id: 4,
        brand: "Hyundai",
        model: "HB20S Diamond Plus",
        year: 2024,
        price: 99900,
        mileage: 0,
        mileageText: "0 km",
        fuel: "Flex",
        transmission: "Automático",
        style: "Sedan",
        color: "Cinza",
        featured: false,
        description: "Hyundai HB20S Diamond Plus, sedan compacto completo com motor turbo de 120cv. Design moderno e tecnologia avançada.",
        optionals: ["Ar Condicionado Digital", "Central Multimídia 8\"", "Câmera de Ré", "Sensor de Estacionamento", "Rodas 16\" Liga Leve", "Carregador Wireless", "BlueLink Connectivity"],
        image: "Hyundai HB20S Diamond Plus.jpeg"
    },
    {
        id: 5,
        brand: "Chevrolet",
        model: "Tracker Premier",
        year: 2023,
        price: 129900,
        mileage: 25000,
        mileageText: "25.000 km",
        fuel: "Flex",
        transmission: "Automático",
        style: "SUV",
        color: "Vermelho",
        featured: false,
        description: "Chevrolet Tracker Premier, SUV compacto com motor turbo de 133cv. Conectividade total com Wi-Fi nativo e sistema OnStar.",
        optionals: ["Wi-Fi Nativo", "Sistema OnStar", "Central Multimídia MyLink", "Câmera de Ré HD", "Ar Condicionado Digital", "Alerta de Colisão Frontal", "Assistente de Permanência em Faixa"],
        image: "Tracker Premier.jpeg"
    },
    {
        id: 6,
        brand: "Toyota",
        model: "Hilux SRX 4x4 Diesel",
        year: 2023,
        price: 279900,
        mileage: 35000,
        mileageText: "35.000 km",
        fuel: "Diesel",
        transmission: "Automático",
        style: "Pickup",
        color: "Prata",
        featured: true,
        description: "Toyota Hilux SRX 4x4 Diesel, a pickup mais vendida do Brasil. Motor 2.8 turbo diesel com 204cv, robustez e confiabilidade lendárias.",
        optionals: ["Tração 4x4", "Controle de Tração A-TRC", "Diferencial Blocante Traseiro", "Bancos em Couro", "Central Multimídia 8\"", "Câmera de Ré", "Snorkel de Fábrica"],
        image: "Toyota Hilux SRX 4x4 Diesel.jpeg"
    },
    {
        id: 7,
        brand: "Honda",
        model: "Civic Touring",
        year: 2023,
        price: 149900,
        mileage: 18000,
        mileageText: "18.000 km",
        fuel: "Flex",
        transmission: "CVT",
        style: "Sedan",
        color: "Preto",
        featured: false,
        description: "Honda Civic Touring, sedan esportivo com motor turbo de 173cv. Design arrojado e tecnologia Honda Sensing completa.",
        optionals: ["Honda Sensing", "Bancos em Couro Premium", "Teto Solar Elétrico", "Central Multimídia 9\"", "Câmera Multi-Ângulo", "Head-Up Display", "Som Premium 12 Alto-Falantes"],
        image: "Civic Touring.jpeg"
    },
    {
        id: 8,
        brand: "BMW",
        model: "320i Sport GP",
        year: 2022,
        price: 239900,
        mileage: 42000,
        mileageText: "42.000 km",
        fuel: "Gasolina",
        transmission: "Automático",
        style: "Sedan",
        color: "Preto",
        featured: true,
        description: "BMW 320i Sport GP, sedan premium com motor turbo de 184cv. Performance esportiva com o luxo e conforto característicos da marca bávara.",
        optionals: ["Bancos em Couro Dakota", "Teto Solar Panorâmico", "BMW Live Cockpit Professional", "Som Harman Kardon Surround", "Farol Full LED Adaptativo", "Piloto Automático Adaptativo", "Carregador Wireless"],
        image: "320i M Sport.jpeg"
    },
    {
        id: 9,
        brand: "Fiat",
        model: "Pulse Impetus Turbo",
        year: 2024,
        price: 109900,
        mileage: 0,
        mileageText: "0 km",
        fuel: "Flex",
        transmission: "Automático",
        style: "SUV",
        color: "Laranja",
        featured: false,
        description: "Fiat Pulse Impetus com motor turbo de 130cv, o SUV compacto mais vendido do Brasil. Design italiano com tecnologia de ponta.",
        optionals: ["Wireless Charger", "Central Multimídia 10.1\"", "Câmera de Ré HD", "Piloto Automático Adaptativo", "Ar Condicionado Digital", "Rodas 17\" Diamantadas", "Keyless Entry"],
        image: "Fiat Pulse Impetus Turbo.jpeg"
    },
    {
        id: 10,
        brand: "Nissan",
        model: "Kicks Exclusive",
        year: 2023,
        price: 119900,
        mileage: 22000,
        mileageText: "22.000 km",
        fuel: "Flex",
        transmission: "CVT",
        style: "SUV",
        color: "Branco",
        featured: false,
        description: "Nissan Kicks Exclusive, SUV urbano completo com câmbio CVT. Excelente custo-benefício com tecnologia Nissan Intelligent Mobility.",
        optionals: ["Around View Monitor 360°", "Teto Solar", "Bancos em Couro", "Piloto Automático", "Sensor de Estacionamento 360°", "Farol Full LED", "Nissan Connect"],
        image: "Nissan Kicks Exclusive.jpeg"
    },
    {
        id: 11,
        brand: "Volkswagen",
        model: "Polo GTS",
        year: 2023,
        price: 119900,
        mileage: 15000,
        mileageText: "15.000 km",
        fuel: "Flex",
        transmission: "Automático",
        style: "Hatch",
        color: "Vermelho",
        featured: false,
        description: "Volkswagen Polo GTS, hot hatch com motor TSI de 150cv. Esportividade alemã com suspensão rebaixada e rodas exclusivas.",
        optionals: ["Suspensão Esportiva", "Rodas 17\" Exclusivas GTS", "Bancos Esportivos", "Painel Digital", "ACC", "Farol Full LED", "Difusor Traseiro Esportivo"],
        image: "Volkswagen Polo GTS.jpeg"
    },
    {
        id: 12,
        brand: "Renault",
        model: "Duster Iconic",
        year: 2024,
        price: 119900,
        mileage: 0,
        mileageText: "0 km",
        fuel: "Flex",
        transmission: "CVT",
        style: "SUV",
        color: "Verde",
        featured: false,
        description: "Renault Duster Iconic, SUV aventureiro com motor 1.3 turbo de 170cv. Design robusto e capacidade off-road comprovada.",
        optionals: ["Multi-Link Rear Suspension", "Central Multimídia 8\"", "Câmera de Ré", "Ar Condicionado Digital", "Hill Start Assist", "Controle de Estabilidade", "Rodas 17\""],
        image: "Renault Duster Iconic.jpeg"
    }
];

// Testimonials Data
const testimonials = [
    {
        id: 1,
        name: "Carlos Eduardo Silva",
        location: "São Paulo, SP",
        rating: 5,
        text: "Experiência incrível! Comprei meu Jeep Compass e fui muito bem atendido do início ao fim. Equipe super profissional e o carro estava impecável. Super recomendo!",
        vehicle: "Jeep Compass 2024",
        avatar: "CS"
    },
    {
        id: 2,
        name: "Ana Paula Costa",
        location: "Guarulhos, SP",
        rating: 5,
        text: "A melhor experiência de compra que já tive! Financiamento aprovado em poucas horas e entrega super rápida. O Corolla Hybrid é sensacional!",
        vehicle: "Toyota Corolla Hybrid 2024",
        avatar: "AC"
    },
    {
        id: 3,
        name: "Roberto Mendes",
        location: "Campinas, SP",
        rating: 5,
        text: "Processo de compra rápido e sem burocracias. Vendedor muito atencioso, explicou todos os detalhes do veículo. Nota 10!",
        vehicle: "Volkswagen T-Cross 2024",
        avatar: "RM"
    },
    {
        id: 4,
        name: "Fernanda Oliveira",
        location: "Santo André, SP",
        rating: 5,
        text: "Encontrei o carro dos meus sonhos na E-Car Motors. Preço justo, procedência garantida e ainda consegui um ótimo financiamento. Obrigada!",
        vehicle: "Honda Civic Touring 2023",
        avatar: "FO"
    },
    {
        id: 5,
        name: "Marcelo Santos",
        location: "Osasco, SP",
        rating: 5,
        text: "Profissionalismo de primeiro mundo! Desde o primeiro contato até a entrega das chaves, tudo perfeito. A Hilux estava melhor que na foto!",
        vehicle: "Toyota Hilux SRX 2023",
        avatar: "MS"
    },
    {
        id: 6,
        name: "Juliana Ferreira",
        location: "São Bernardo, SP",
        rating: 5,
        text: "Atendimento excepcional! Me senti muito segura durante toda a negociação. O carro veio com laudo completo e garantia. Recomendo demais!",
        vehicle: "BMW 320i Sport 2022",
        avatar: "JF"
    }
];

// Global Variables
let currentSlide = 0;
let displayedVehicles = 6;
let selectedParcels = 48;

// Performance flags
const IS_MOBILE = window.matchMedia('(max-width: 768px)').matches;

// Favorites disabled (requested)
let favorites = [];

// Initialize
document.addEventListener('DOMContentLoaded', function () {
    initLoadingScreen();

    // Efeitos pesados desativados no mobile para evitar travamentos
    if (!IS_MOBILE) {
        initCustomCursor();
        initHeroParticles();
        initAnimateOnScroll();
    }

    initHeader();
    initMobileMenu();
    initCounterAnimation();
    initFeaturedSlider();
    populateBrandFilter();
    renderVehicles();
    renderTestimonials();
    initFAQ();
    calculateFinancing();
    initSmoothScroll();
});

// Loading Screen
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    const progressFill = document.getElementById('progress-fill');
    const progressPercent = document.getElementById('progress-percent');
    const progressText = document.getElementById('progress-text');
    const loadingParticles = document.getElementById('loading-particles');

    // Create particles only on desktop
    if (!IS_MOBILE) {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 3 + 's';
            particle.style.animationDuration = (Math.random() * 2 + 2) + 's';
            loadingParticles.appendChild(particle);
        }
    }

    const messages = [
        'Carregando veículos...',
        'Preparando estoque...',
        'Finalizando...'
    ];

    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                document.body.style.overflow = '';
            }, 500);
        }

        progressFill.style.width = progress + '%';
        progressPercent.textContent = Math.round(progress) + '%';

        if (progress < 40) {
            progressText.textContent = messages[0];
        } else if (progress < 80) {
            progressText.textContent = messages[1];
        } else {
            progressText.textContent = messages[2];
        }
    }, 80);

    document.body.style.overflow = 'hidden';
}

// Custom Cursor
function initCustomCursor() {
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');

    if (!cursorDot || !cursorOutline) return;

    document.addEventListener('mousemove', (e) => {
        cursorDot.style.left = e.clientX + 'px';
        cursorDot.style.top = e.clientY + 'px';
        cursorOutline.style.left = e.clientX + 'px';
        cursorOutline.style.top = e.clientY + 'px';
    });

    document.querySelectorAll('a, button, .vehicle-card').forEach(el => {
        el.addEventListener('mouseenter', () => cursorOutline.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
    });
}

// Header
function initHeader() {
    const header = document.getElementById('header');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        updateActiveNavLink();
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// Mobile Menu
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// Hero Particles
function initHeroParticles() {
    const heroParticles = document.getElementById('hero-particles');
    if (!heroParticles) return;

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particle.style.opacity = Math.random() * 0.5;
        heroParticles.appendChild(particle);
    }
}

// Animate on Scroll
function initAnimateOnScroll() {
    const elements = document.querySelectorAll('[data-aos]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.aosDelay || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
}

// Counter Animation
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.count);
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// Featured Slider
function initFeaturedSlider() {
    const sliderTrack = document.getElementById('slider-track');
    const sliderDots = document.getElementById('slider-dots');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');

    const featuredVehicles = vehicles.filter(v => v.featured).slice(0, 5);

    sliderTrack.innerHTML = featuredVehicles.map(createFeaturedCard).join('');

    // Create dots
    sliderDots.innerHTML = '';
    const total = featuredVehicles.length;
    Array.from({ length: total }).forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'slider-dot' + (index === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(index));
        sliderDots.appendChild(dot);
    });

    prevBtn.addEventListener('click', () => {
        currentSlide = Math.max(0, currentSlide - 1);
        updateSlider();
    });

    nextBtn.addEventListener('click', () => {
        const maxIndex = total - 1;
        currentSlide = Math.min(maxIndex, currentSlide + 1);
        updateSlider();
    });

    // Auto slide
    if (!IS_MOBILE) {
        setInterval(() => {
            currentSlide = (currentSlide + 1) % total;
            updateSlider();
        }, 5000);
    }
}

function createFeaturedCard(vehicle) {
    return `
        <article class="featured-card" onclick="openModal(${vehicle.id})">
            <div class="featured-image">
                ${vehicle.mileage === 0 ? '<span class="featured-badge">0 KM</span>' : ''}
                <img src="${vehicle.image}" alt="${vehicle.brand} ${vehicle.model}">
            </div>
            <div class="featured-info">
                <span class="featured-brand">${vehicle.brand}</span>
                <h3 class="featured-model">${vehicle.model}</h3>
                <div class="featured-specs">
                    <span class="spec-tag">${vehicle.year}</span>
                    <span class="spec-tag">${vehicle.fuel}</span>
                    <span class="spec-tag">${vehicle.transmission}</span>
                </div>
                <div class="featured-footer">
                    <div>
                        <span class="featured-price-label">A partir de</span>
                        <div class="featured-price">${formatPrice(vehicle.price)}</div>
                    </div>
                    <button class="btn-featured" onclick="event.stopPropagation(); openWhatsApp(${vehicle.id})">
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                        Interesse
                    </button>
                </div>
            </div>
        </article>
    `;
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

function updateSlider() {
    const sliderTrack = document.getElementById('slider-track');
    const dots = document.querySelectorAll('.slider-dot');
    const cardWidth = 380 + 24; // card width + gap

    sliderTrack.style.transform = `translateX(-${currentSlide * cardWidth}px)`;

    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

// Populate Brand Filter
function populateBrandFilter() {
    const brandFilter = document.getElementById('filter-brand');
    const brands = [...new Set(vehicles.map(v => v.brand))].sort();

    brands.forEach(brand => {
        const option = document.createElement('option');
        option.value = brand;
        option.textContent = brand;
        brandFilter.appendChild(option);
    });
}

// Render Vehicles
function renderVehicles() {
    const grid = document.getElementById('vehicles-grid');
    const filtered = getFilteredVehicles();
    const toShow = filtered.slice(0, displayedVehicles);

    grid.innerHTML = toShow.map(vehicle => createVehicleCard(vehicle)).join('');

    document.getElementById('results-count').textContent = `${filtered.length} veículos encontrados`;
    document.getElementById('load-more-container').style.display = displayedVehicles >= filtered.length ? 'none' : 'flex';

    // Animate cards (desktop only)
    if (!IS_MOBILE) {
        setTimeout(() => {
            document.querySelectorAll('.vehicle-card').forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }, 100);
    }
}

function createVehicleCard(vehicle) {
    // Favorites and badges removed (requested)
    const enterStyle = IS_MOBILE ? '' : 'style="opacity: 0; transform: translateY(20px); transition: all 0.5s ease;"';

    return `
        <article class="vehicle-card" ${enterStyle}>
            <div class="vehicle-image">
                <img src="${vehicle.image}" alt="${vehicle.brand} ${vehicle.model}" onclick="openModal(${vehicle.id})">
            </div>
            <div class="vehicle-info" onclick="openModal(${vehicle.id})">
                <div class="vehicle-header">
                    <span class="vehicle-brand">${vehicle.brand}</span>
                    <span class="vehicle-year">${vehicle.year}</span>
                </div>
                <h3 class="vehicle-model">${vehicle.model}</h3>
                <div class="vehicle-specs">
                    <span class="spec-tag">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                        ${vehicle.mileageText}
                    </span>
                    <span class="spec-tag">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
                        ${vehicle.fuel}
                    </span>
                    <span class="spec-tag">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
                        ${vehicle.transmission}
                    </span>
                </div>
                <div class="vehicle-footer">
                    <div class="price-info">
                        <span class="price-label">A partir de</span>
                        <span class="price-value">${formatPrice(vehicle.price)}</span>
                        <span class="price-installment">ou 48x de ${formatPrice(Math.round(vehicle.price / 48))}</span>
                    </div>
                    <button class="btn-interest" onclick="event.stopPropagation(); openWhatsApp(${vehicle.id})">
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                        Interesse
                    </button>
                </div>
            </div>
        </article>
    `;
}

function getFilteredVehicles() {
    const brand = document.getElementById('filter-brand').value;
    const style = document.getElementById('filter-style').value;
    const fuel = document.getElementById('filter-fuel').value;
    const maxPrice = parseInt(document.getElementById('filter-price').value) || Infinity;
    const sort = document.getElementById('filter-sort').value;
    const search = document.getElementById('hero-search-input').value.toLowerCase();

    let filtered = vehicles.filter(v => {
        if (brand && v.brand !== brand) return false;
        if (style && v.style !== style) return false;
        if (fuel && v.fuel !== fuel) return false;
        if (v.price > maxPrice) return false;
        if (search) {
            const searchStr = `${v.brand} ${v.model} ${v.style} ${v.fuel}`.toLowerCase();
            if (!searchStr.includes(search)) return false;
        }
        return true;
    });

    // Sort
    switch (sort) {
        case 'price-asc':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'year-desc':
            filtered.sort((a, b) => b.year - a.year);
            break;
        case 'mileage-asc':
            filtered.sort((a, b) => a.mileage - b.mileage);
            break;
        default:
            filtered.sort((a, b) => b.featured - a.featured);
    }

    return filtered;
}

function filterVehicles() {
    displayedVehicles = 6;
    renderVehicles();
}

function clearFilters() {
    document.getElementById('filter-brand').value = '';
    document.getElementById('filter-style').value = '';
    document.getElementById('filter-fuel').value = '';
    document.getElementById('filter-price').value = '';
    document.getElementById('filter-sort').value = 'featured';
    document.getElementById('hero-search-input').value = '';
    displayedVehicles = 6;
    renderVehicles();
}

function loadMoreVehicles() {
    displayedVehicles += 6;
    renderVehicles();
}

function searchVehicles() {
    displayedVehicles = 6;
    renderVehicles();
    document.getElementById('estoque').scrollIntoView({ behavior: 'smooth' });
}

function quickSearch(term) {
    document.getElementById('hero-search-input').value = term;
    searchVehicles();
}

// Favorites (desativado a pedido)
function toggleFavorite(id) {
    // funcionalidade removida
    return;
}

// Modal
function openModal(id) {
    const vehicle = vehicles.find(v => v.id === id);
    if (!vehicle) return;

    const modal = document.getElementById('vehicle-modal');
    const modalBody = document.getElementById('modal-body');

    modalBody.innerHTML = `
        <div class="modal-gallery">
            <img src="${vehicle.image}" alt="${vehicle.brand} ${vehicle.model}">
        </div>
        <div class="modal-details">
            <div class="modal-header">
                <span class="modal-brand">${vehicle.brand}</span>
                <h2 class="modal-model">${vehicle.model}</h2>
                <p class="modal-subtitle">${vehicle.style} • ${vehicle.year} • ${vehicle.color}</p>
            </div>
            
            <div class="modal-specs">
                <div class="modal-spec">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                    <div class="modal-spec-info">
                        <span class="modal-spec-label">Quilometragem</span>
                        <span class="modal-spec-value">${vehicle.mileageText}</span>
                    </div>
                </div>
                <div class="modal-spec">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/></svg>
                    <div class="modal-spec-info">
                        <span class="modal-spec-label">Combustível</span>
                        <span class="modal-spec-value">${vehicle.fuel}</span>
                    </div>
                </div>
                <div class="modal-spec">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/></svg>
                    <div class="modal-spec-info">
                        <span class="modal-spec-label">Câmbio</span>
                        <span class="modal-spec-value">${vehicle.transmission}</span>
                    </div>
                </div>
                <div class="modal-spec">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>
                    <div class="modal-spec-info">
                        <span class="modal-spec-label">Categoria</span>
                        <span class="modal-spec-value">${vehicle.style}</span>
                    </div>
                </div>
            </div>
            
            <div class="modal-description">
                <h4>Sobre o Veículo</h4>
                <p>${vehicle.description}</p>
            </div>
            
            <div class="modal-optionals">
                <h4>Opcionais</h4>
                <div class="optionals-grid">
                    ${vehicle.optionals.map(opt => `
                        <span class="optional-tag">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                            ${opt}
                        </span>
                    `).join('')}
                </div>
            </div>
            
            <div class="modal-footer">
                <div class="modal-price">
                    <div>
                        <span class="modal-price-label">Valor</span>
                        <span class="modal-price-value">${formatPrice(vehicle.price)}</span>
                    </div>
                    <span class="modal-price-installment">ou 48x de ${formatPrice(Math.round(vehicle.price / 48))}</span>
                </div>
                <div class="modal-actions">
                    <button class="btn-modal primary" onclick="openWhatsApp(${vehicle.id})">
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                        Tenho Interesse
                    </button>
                    <button class="btn-modal secondary" onclick="shareVehicle(${vehicle.id})">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                        Compartilhar
                    </button>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('vehicle-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});


// Financing Calculator
function calculateFinancing() {
    const valueInput = document.getElementById('calc-value');
    const entryInput = document.getElementById('calc-entry');

    const value = parseFloat(valueInput.value.replace(/\D/g, '')) || 100000;
    const entry = parseFloat(entryInput.value.replace(/\D/g, '')) || 20000;
    const parcels = selectedParcels;
    const rate = 0.0149; // 1.49% a.m.

    const financed = Math.max(0, value - entry);
    const monthlyPayment = financed * (rate * Math.pow(1 + rate, parcels)) / (Math.pow(1 + rate, parcels) - 1);
    const total = monthlyPayment * parcels;

    document.getElementById('result-value').textContent = formatPrice(Math.round(monthlyPayment));
    document.getElementById('financed-value').textContent = formatPrice(financed);
    document.getElementById('total-value').textContent = formatPrice(Math.round(total));
}

function formatCurrency(input) {
    let value = input.value.replace(/\D/g, '');
    value = (parseInt(value) / 100).toFixed(0);
    value = value.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    input.value = value;
}

function updateValueFromRange() {
    const range = document.getElementById('calc-value-range');
    const input = document.getElementById('calc-value');
    const value = parseInt(range.value);
    input.value = value.toLocaleString('pt-BR');
    calculateFinancing();
}

function updateEntryFromRange() {
    const range = document.getElementById('calc-entry-range');
    const input = document.getElementById('calc-entry');
    const value = parseInt(range.value);
    input.value = value.toLocaleString('pt-BR');
    calculateFinancing();
}

function selectParcels(parcels) {
    selectedParcels = parcels;
    document.querySelectorAll('.parcel-btn').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.parcels) === parcels);
    });
    calculateFinancing();
}

// WhatsApp Functions
function openWhatsApp(vehicleId) {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (!vehicle) return;

    const message = encodeURIComponent(
        `Olá! Tenho interesse no ${vehicle.brand} ${vehicle.model} ${vehicle.year} - ${formatPrice(vehicle.price)}. Gostaria de mais informações.`
    );
    window.open(`https://wa.me/5511914140102?text=${message}`, '_blank');
}

function openWhatsAppChat() {
    const message = encodeURIComponent('Olá! Gostaria de mais informações sobre os veículos disponíveis.');
    window.open(`https://wa.me/5511914140102?text=${message}`, '_blank');
}

// Share Vehicle
function shareVehicle(vehicleId) {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (!vehicle) return;

    const text = `Confira este ${vehicle.brand} ${vehicle.model} ${vehicle.year} por ${formatPrice(vehicle.price)} na E-Car Motors!`;

    if (navigator.share) {
        navigator.share({
            title: `${vehicle.brand} ${vehicle.model}`,
            text: text,
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(text + ' ' + window.location.href);
        alert('Link copiado para a área de transferência!');
    }
}

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: IS_MOBILE ? 'auto' : 'smooth', block: 'start' });
            }
        });
    });
}

// Scroll to Top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: IS_MOBILE ? 'auto' : 'smooth' });
}

// Format Price
function formatPrice(value) {
    return 'R$ ' + value.toLocaleString('pt-BR');
}

// Initialize touch events for mobile slider
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    if (e.target.closest('.featured-slider')) {
        touchStartX = e.changedTouches[0].screenX;
    }
}, { passive: true });

document.addEventListener('touchend', (e) => {
    if (e.target.closest('.featured-slider')) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }
}, { passive: true });

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next slide
            const featuredVehicles = vehicles.filter(v => v.featured);
            currentSlide = Math.min(featuredVehicles.length - 1, currentSlide + 1);
        } else {
            // Swipe right - prev slide
            currentSlide = Math.max(0, currentSlide - 1);
        }
        updateSlider();
    }
}

// Parallax effect on scroll
if (!IS_MOBILE) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroLogo = document.querySelector('.hero-logo-img');
        if (heroLogo) {
            heroLogo.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
}

// Preload images for better performance
function preloadImages() {
    vehicles.forEach(vehicle => {
        const img = new Image();
        img.src = vehicle.image;
    });
}

// Call preload after page load
if (!IS_MOBILE) {
    window.addEventListener('load', preloadImages);
}

// Console welcome message
console.log('%c🚗 E-Car Motors', 'font-size: 24px; font-weight: bold; color: #b11226;');
console.log('%cSeu próximo veículo está aqui!', 'font-size: 14px; color: #888;');
console.log('%cDesenvolvido com ❤️', 'font-size: 12px; color: #666;');
