/* ============================================
   E-CAR MOTORS - SCRIPT.JS (Completo e Otimizado)
   ============================================ */

; (() => {
    // --- Helpers para seleção de elementos e formatação ---
    const $ = (sel, root = document) => root.querySelector(sel)
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel))
    const IS_MOBILE = window.matchMedia("(max-width: 768px)").matches

    const formatMoneyBR = (value) => {
        const n = Number(String(value).replace(/[^0-9]/g, "")) || 0
        return n.toLocaleString("pt-BR", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        })
    }

    const formatKmBR = (value) => {
        const n = Number(String(value).replace(/[^0-9]/g, "")) || 0
        return n === 0 ? "0 km" : `${n.toLocaleString("pt-BR")} km`
    }

    const waLink = (text) => `https://wa.me/5511914140102?text=${encodeURIComponent(text)}`

    // --- TELA DE CARREGAMENTO MELHORADA ---
    let loadingProgress = 0
    const loaderProgress = $("#loaderProgress")
    const loaderPercentage = $("#loaderPercentage")
    const raceCar = $("#raceCar")

    const updateLoading = () => {
        if (loadingProgress < 100) {
            // Incremento variável para parecer mais natural
            const increment = Math.random() * 15 + 5
            loadingProgress = Math.min(loadingProgress + increment, 100)

            if (loaderProgress) {
                loaderProgress.style.width = `${loadingProgress}%`
            }
            if (loaderPercentage) {
                loaderPercentage.textContent = `${Math.floor(loadingProgress)}%`
            }
            if (raceCar) {
                // Sincroniza o carrinho com a barra de progresso
                raceCar.style.left = `calc(${loadingProgress}% - 80px * ${loadingProgress / 100})`
            }

            if (loadingProgress < 100) {
                setTimeout(updateLoading, 100 + Math.random() * 200)
            }
        }
    }

    // Inicia a animação de carregamento
    setTimeout(updateLoading, 200)

    window.addEventListener("load", () => {
        // Completa o carregamento
        loadingProgress = 100
        if (loaderProgress) loaderProgress.style.width = "100%"
        if (loaderPercentage) loaderPercentage.textContent = "100%"
        if (raceCar) raceCar.style.left = "calc(100% - 80px)"

        setTimeout(() => {
            const loadingScreen = $("#loadingScreen")
            if (loadingScreen) loadingScreen.classList.add("hidden")
        }, 800)
    })

    // --- NAVEGAÇÃO ---
    const navbar = $("#navbar")
    const navToggle = $("#navToggle")
    const navMenu = $("#navMenu")
    const navItems = $$(".nav-item")

    const setNavbarState = () => {
        if (!navbar) return
        if (window.scrollY > 80) {
            navbar.classList.add("scrolled")
        } else {
            navbar.classList.remove("scrolled")
        }
    }

    window.addEventListener("scroll", setNavbarState, {
        passive: true,
    })

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            navToggle.classList.toggle("active")
            navMenu.classList.toggle("active")
        })

        navItems.forEach((item) => {
            item.addEventListener("click", () => {
                navToggle.classList.remove("active")
                navMenu.classList.remove("active")
            })
        })
    }

    // --- Scroll suave (links internos) e highlight ativo ---
    const sections = $$("section[id]")
    const highlightNav = () => {
        const scrollY = window.pageYOffset
        sections.forEach((section) => {
            const sectionHeight = section.offsetHeight
            const sectionTop = section.offsetTop - 150
            const sectionId = section.getAttribute("id")
            const navItem = $(`.nav-item[data-section="${sectionId}"]`)

            if (!navItem) return

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navItem.classList.add("active")
            } else {
                navItem.classList.remove("active")
            }
        })
    }

    window.addEventListener("scroll", highlightNav, {
        passive: true,
    })

    $$('a[href^="#"]').forEach((a) => {
        a.addEventListener("click", (e) => {
            const href = a.getAttribute("href")
            if (!href || href === "#") return
            const target = $(href)
            if (!target) return

            e.preventDefault()

            const offsetTop = target.offsetTop - 100
            window.scrollTo({
                top: offsetTop,
                behavior: IS_MOBILE ? "auto" : "smooth",
            })

            if (navToggle && navMenu) {
                navToggle.classList.remove("active")
                navMenu.classList.remove("active")
            }
        })
    })

    // --- Contadores (stats) ---
    const animateCounters = () => {
        const counters = $$(".stat-value[data-count]")
        if (!counters.length) return

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return

                    const el = entry.target
                    const target = Number(el.getAttribute("data-count")) || 0
                    const duration = 1500
                    const start = performance.now()

                    const tick = (now) => {
                        const elapsed = now - start
                        const t = Math.min(elapsed / duration, 1)
                        const eased = 1 - Math.pow(1 - t, 3)
                        el.textContent = String(Math.floor(target * eased))

                        if (t < 1) {
                            requestAnimationFrame(tick)
                        } else {
                            el.textContent = `${target}`
                        }
                    }

                    requestAnimationFrame(tick)
                    io.unobserve(el)
                })
            },
            {
                threshold: 0.5,
            },
        )
        counters.forEach((c) => io.observe(c))
    }

    // --- Testimonials slider ---
    const initTestimonialsSlider = () => {
        const cards = $$(".testimonial-card")
        const dots = $$(".nav-dot")
        if (!cards.length || !dots.length) return

        let idx = 0
        let timer = null

        const show = (i) => {
            idx = (i + cards.length) % cards.length
            cards.forEach((c, k) => c.classList.toggle("active", k === idx))
            dots.forEach((d, k) => d.classList.toggle("active", k === idx))
        }

        const startAutoPlay = () => {
            stopAutoPlay()
            if (!IS_MOBILE) {
                timer = setInterval(() => show(idx + 1), 7000)
            }
        }

        const stopAutoPlay = () => {
            if (timer) clearInterval(timer)
            timer = null
        }

        dots.forEach((dot) => {
            dot.addEventListener("click", () => {
                const i = Number(dot.dataset.index || 0)
                show(i)
                startAutoPlay()
            })
        })

        show(0)
        startAutoPlay()
    }

    // --- Detail Page (tela de compra) ---
    let galleryImages = []
    let galleryIndex = 0
    let currentCarData = null

    window.openDetailPage = (card) => {
        const detailPage = $("#detailPage")
        if (!detailPage || !card) return

        currentCarData = {
            car: card.dataset.car || "",
            brand: card.dataset.brand || "",
            model: card.dataset.model || "",
            year: card.dataset.year || "",
            price: card.dataset.price || "",
            km: card.dataset.km || "",
            fuel: card.dataset.fuel || "",
            transmission: card.dataset.transmission || "",
            color: card.dataset.color || "",
            desc: card.dataset.desc || "",
            images: [],
            optionals: [],
        }

        try {
            currentCarData.images = JSON.parse(card.dataset.images || "[]")
        } catch {
            currentCarData.images = []
        }
        try {
            currentCarData.optionals = JSON.parse(card.dataset.optionals || "[]")
        } catch {
            currentCarData.optionals = []
        }

        const detailMainImage = $("#detailMainImage")
        const detailBrand = $("#detailBrand")
        const detailTitle = $("#detailTitle")
        const detailPrice = $("#detailPrice")
        const detailYear = $("#detailYear")
        const detailKm = $("#detailKm")
        const detailFuel = $("#detailFuel")
        const detailTransmission = $("#detailTransmission")
        const detailColor = $("#detailColor")
        const detailDesc = $("#detailDesc")
        const detailOptionals = $("#detailOptionals")
        const whatsappButton = $("#whatsappButton")
        const formMessage = $("#formMessage")

        // Atualiza informações principais
        if (detailMainImage)
            detailMainImage.src = currentCarData.images.length
                ? currentCarData.images[0]
                : card.querySelector("img")?.src || ""
        if (detailBrand) detailBrand.textContent = currentCarData.brand || ""
        if (detailTitle)
            detailTitle.textContent =
                `${currentCarData.model || ""}`.trim() + (currentCarData.year ? ` ${currentCarData.year}` : "")
        if (detailPrice) detailPrice.textContent = `R$ ${formatMoneyBR(currentCarData.price)}`
        if (detailYear) detailYear.textContent = currentCarData.year || ""
        if (detailKm) detailKm.textContent = formatKmBR(currentCarData.km)
        if (detailFuel) detailFuel.textContent = currentCarData.fuel || ""
        if (detailTransmission) detailTransmission.textContent = currentCarData.transmission || ""
        if (detailColor) detailColor.textContent = currentCarData.color || ""
        if (detailDesc) detailDesc.textContent = currentCarData.desc || ""

        // Atualiza opcionais com checkmarks
        if (detailOptionals) {
            detailOptionals.innerHTML = ""
            currentCarData.optionals.forEach((optional) => {
                const div = document.createElement("div")
                div.classList.add("optional-item")
                div.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <path d="M9 12l2 2 4-4"></path>
                        <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <span>${optional}</span>
                `
                detailOptionals.appendChild(div)
            })
        }

        // Atualiza botões e formulário
        if (whatsappButton) {
            const text = `Olá! Tenho interesse no veículo: ${currentCarData.car || `${currentCarData.brand} ${currentCarData.model} ${currentCarData.year}`}. Pode me passar mais informações?`
            whatsappButton.href = waLink(text)
        }
        if (formMessage) {
            formMessage.value = `Olá, tenho interesse no ${currentCarData.brand} ${currentCarData.model} ${currentCarData.year}. Gostaria de mais informações.`
        }

        // Atualiza galeria
        galleryImages = currentCarData.images.length
            ? currentCarData.images
            : [card.querySelector("img")?.src].filter(Boolean)
        galleryIndex = 0
        updateGallery()

        detailPage.classList.add("active")
        document.body.style.overflow = "hidden"
    }

    window.closeDetailPage = () => {
        const detailPage = $("#detailPage")
        if (!detailPage) return
        detailPage.classList.remove("active")
        document.body.style.overflow = ""
        currentCarData = null
        galleryImages = []
        galleryIndex = 0
    }

    const updateGallery = () => {
        const detailMainImage = $("#detailMainImage")
        const currentImageIndexEl = $("#currentImageIndex")
        const totalImagesEl = $("#totalImages")

        if (!galleryImages.length || !detailMainImage) return

        detailMainImage.src = galleryImages[galleryIndex]

        if (currentImageIndexEl) currentImageIndexEl.textContent = String(galleryIndex + 1)
        if (totalImagesEl) totalImagesEl.textContent = String(galleryImages.length)
    }

    window.previousImage = () => {
        if (!galleryImages.length) return
        galleryIndex = (galleryIndex - 1 + galleryImages.length) % galleryImages.length
        updateGallery()
    }

    window.nextImage = () => {
        if (!galleryImages.length) return
        galleryIndex = (galleryIndex + 1) % galleryImages.length
        updateGallery()
    }

    // --- Form "Tenho Interesse" ---
    window.sendInterest = (event) => {
        event.preventDefault()

        const name = ($("#formName")?.value || "").trim()
        const whatsapp = ($("#formWhatsapp")?.value || "").trim()
        const email = ($("#formEmail")?.value || "").trim()
        const message = ($("#formMessage")?.value || "").trim()

        if (!currentCarData) {
            console.error("Dados do carro não carregados para enviar interesse.")
            return
        }

        const carLabel = currentCarData.car || `${currentCarData.brand} ${currentCarData.model} ${currentCarData.year}`
        const priceLabel = currentCarData.price ? ` R$ ${formatMoneyBR(currentCarData.price)}` : ""

        const text = `Olá! Meu nome é ${name}.
Tenho interesse no veículo: ${carLabel}${priceLabel}.

WhatsApp: ${whatsapp}
E-mail: ${email}

Mensagem: ${message || "Gostaria de mais informações."}`

        window.open(waLink(text), "_blank", "noopener,noreferrer")
    }

    // --- Share ---
    window.shareVehicle = async () => {
        const carLabel = currentCarData?.car || `${currentCarData?.brand} ${currentCarData?.model} ${currentCarData?.year}`
        const url = window.location.href

        if (navigator.share) {
            try {
                await navigator.share({
                    title: carLabel || "E-CAR Motors",
                    text: carLabel ? `Confira este veículo: ${carLabel}` : "Confira este veículo na E-CAR Motors",
                    url,
                })
                return
            } catch (error) {
                console.error("Erro ao usar Web Share API:", error)
            }
        }

        // Fallback para copiar link
        try {
            await navigator.clipboard.writeText(url)
            alert("Link copiado para a área de transferência!")
        } catch (err) {
            window.prompt("Copie o link para compartilhar:", url)
        }
    }

    // --- Scroll Animations ---
    const initScrollAnimations = () => {
        const elements = $$(
            ".feature-card, .about-text, .about-image, .testimonials-slider, .contact-cards, .contact-map, .portfolio-card",
        )
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = "1"
                        entry.target.style.transform = "translateY(0)"
                        observer.unobserve(entry.target)
                    }
                })
            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -50px 0px",
            },
        )

        elements.forEach((el) => {
            el.style.opacity = "0"
            el.style.transform = "translateY(30px)"
            el.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out"
            observer.observe(el)
        })
    }

    // --- Back to top ---
    const backToTop = $("#backToTop")
    if (backToTop) {
        window.addEventListener(
            "scroll",
            () => {
                if (window.scrollY > 500) {
                    backToTop.classList.add("visible")
                } else {
                    backToTop.classList.remove("visible")
                }
            },
            {
                passive: true,
            },
        )

        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            })
        })
    }

    // --- Keyboard navigation for detail page ---
    document.addEventListener("keydown", (e) => {
        const detailPage = $("#detailPage")
        if (!detailPage || !detailPage.classList.contains("active")) return

        if (e.key === "Escape") {
            window.closeDetailPage()
        } else if (e.key === "ArrowLeft") {
            window.previousImage()
        } else if (e.key === "ArrowRight") {
            window.nextImage()
        }
    })

    // --- Init ---
    document.addEventListener("DOMContentLoaded", () => {
        setNavbarState()
        highlightNav()
        if (!IS_MOBILE) {
            animateCounters()
            initScrollAnimations()
        }
        initTestimonialsSlider()
    })
})()
