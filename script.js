document.addEventListener('DOMContentLoaded', function() {
    // Inicialización de AOS
    // ¡Se mantiene 'once: false' para que las animaciones se repitan al hacer scroll!
    AOS.init({
        duration: 1000,
        once: false // La animación se repetirá cada vez que se haga scroll.
    });


    // 1. Funcionalidad para el Menú de Hamburguesa
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            // Alterna la clase 'active' para mostrar/ocultar el menú
            navLinks.classList.toggle('active');
            // Cambia el icono de hamburguesa a 'x' y viceversa
            const icon = menuToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times'); 
        });

        // Ocultar el menú al hacer clic en un enlace (solo en móvil)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                // Comprueba si está en vista móvil (mismo breakpoint que en el CSS)
                if (window.innerWidth <= 768) {
                    navLinks.classList.remove('active');
                    // Vuelve el icono a hamburguesa
                    const icon = menuToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    // 2. Efecto sutil para el Navbar al hacer scroll
    const navbar = document.getElementById('navbar');
    const colorFondoNormal = 'var(--color-fondo)';
    const colorFondoScroll = 'rgba(255, 255, 255, 0.98)';
    const colorBordeScroll = '1px solid #eee';
    
    // Función para manejar el cambio de estilo de la barra de navegación
    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = colorFondoScroll; // Fondo semitransparente al bajar
            navbar.style.borderBottom = colorBondoScroll;
        } else {
            navbar.style.backgroundColor = colorFondoNormal; // Fondo normal al subir
            navbar.style.borderBottom = 'none';
        }
    }

    // Ejecutar al cargar y al hacer scroll
    handleScroll();
    window.addEventListener('scroll', handleScroll);
});