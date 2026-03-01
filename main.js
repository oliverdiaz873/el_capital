/**
 * ARCHIVO PRINCIPAL DE JAVASCRIPT - BANCO EL CAPITAL
 * ------------------------------------------------
 * Este archivo centraliza toda la interactividad del sitio web.
 * Utiliza un enfoque modular para inicializar componentes solo cuando
 * existen en la página actual.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /**
     * 1. ICONOS (LUCIDE)
     * Inicializa los iconos vectoriales de la librería Lucide.
     * Se aplica a todas las páginas que tengan etiquetas con 'data-lucide'.
     */
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /**
     * 2. CARRUSEL PRINCIPAL (SWIPER)
     * Configuración del banner hero en index.html.
     * - loop: Permite navegación infinita.
     * - autoplay: Cambio automático cada 5 segundos.
     * - effect fade: Transición suave de desvanecimiento entre slides.
     */
    const swiperContainer = document.querySelector('.main-carousel');
    if (swiperContainer && typeof Swiper !== 'undefined') {
        new Swiper('.main-carousel', {
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            }
        });
    }

    /**
     * 3. EFECTO DE SCROLL EN EL HEADER
     * Cambia la apariencia del menú superior cuando el usuario hace scroll.
     * - Si baja más de 50px, se añade la clase 'scrolled' (fondo blanco/sombra).
     * - En subpáginas, el header suele venir con 'scrolled' por defecto.
     */
    const header = document.getElementById('main-header');
    if (header) {
        // Detectamos si la página ya carga con el header en modo "scrolled" (subpáginas)
        const isStaticScrolled = header.classList.contains('scrolled');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else if (!isStaticScrolled) {
                // Solo quitamos la clase si no es una subpágina que la requiere fija
                header.classList.remove('scrolled');
            }
        });
    }

    /**
     * 4. FORMULARIO DE PRÉSTAMOS
     * Maneja el envío del formulario en la página de inicio.
     * Actualmente muestra una alerta de éxito y limpia los campos.
     * (Simulación de envío a servidor).
     */
    const loanForm = document.getElementById('loan-form');
    if (loanForm) {
        loanForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Evita que la página se recargue
            alert('¡Gracias por tu interés! Un asesor se contactará contigo pronto.');
            loanForm.reset(); // Limpia los campos del formulario
        });
    }
});
