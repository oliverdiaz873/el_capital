/**
 * LÓGICA RESPONSIVA - BANCO EL CAPITAL
 * -----------------------------------
 * Maneja la interactividad específica para dispositivos móviles.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /**
     * 1. CREACIÓN DEL MENÚ MÓVIL DINÁMICO
     * Genera un overlay con los enlaces de navegación para móviles.
     */
    const createMobileNav = () => {
        const overlay = document.createElement('div');
        overlay.className = 'mobile-nav-overlay';
        overlay.id = 'mobile-nav';
        
        overlay.innerHTML = `
            <div class="mobile-nav-close" id="mobile-nav-close">
                <i data-lucide="x" style="width: 2rem; height: 2rem;"></i>
            </div>
            <a href="index.html" class="mobile-nav-link">Inicio</a>
            <a href="nosotros.html" class="mobile-nav-link">Sobre Nosotros</a>
            <a href="cuentas.html" class="mobile-nav-link">Cuentas</a>
            <a href="inversiones.html" class="mobile-nav-link">Inversiones</a>
            <a href="atencion.html" class="mobile-nav-link">Atención al Cliente</a>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 1rem 0;">
            <a href="index.html#loan-section" class="btn btn-accent" style="text-align: center;">Pedir Préstamo</a>
        `;
        
        document.body.appendChild(overlay);
        
        // Re-inicializar iconos para el nuevo contenido
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
        
        return overlay;
    };

    /**
     * 2. GESTIÓN DE EVENTOS DEL MENÚ
     */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn) {
        const mobileNav = createMobileNav();
        const closeBtn = document.getElementById('mobile-nav-close');

        // Abrir menú
        mobileMenuBtn.addEventListener('click', () => {
            mobileNav.classList.add('active');
            document.body.style.overflow = 'hidden'; // Evita scroll al estar abierto
        });

        // Cerrar menú
        const closeMenu = () => {
            mobileNav.classList.remove('active');
            document.body.style.overflow = 'auto';
        };

        closeBtn.addEventListener('click', closeMenu);

        // Cerrar al hacer click en un enlace
        const links = mobileNav.querySelectorAll('.mobile-nav-link');
        links.forEach(link => link.addEventListener('click', closeMenu));
    }
});
