// ===== TYPED.JS PARA TEXTO ANIMADO =====
document.addEventListener('DOMContentLoaded', function() {
    new Typed('#typed', {
        strings: [
            'Conserva el suelo, asegura el futuro 🌱',
            'Prácticas que transforman el planeta 🌍',
            'Biodiversidad que alimenta generaciones 🌾'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true
    });

    // ===== SPLITTING.JS PARA LETRAS =====
    Splitting();

    // ===== ANIMACIÓN AL SCROLL =====
    const revealElements = document.querySelectorAll('.reveal, .section-title');
    
    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('visible');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // ===== ACTIVAR ENLACE DEL MENÚ =====
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
        
        // Efecto header al hacer scroll
        const header = document.getElementById('header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 60px rgba(10, 46, 10, 0.3)';
            header.style.background = 'rgba(248, 255, 248, 0.98)';
        } else {
            header.style.boxShadow = '0 4px 40px var(--sombra)';
            header.style.background = 'rgba(248, 255, 248, 0.95)';
        }
    });

    // ===== ANIMACIÓN DE NÚMEROS =====
    const animateNumbers = () => {
        const numbers = document.querySelectorAll('.stat-number');
        
        numbers.forEach(num => {
            const target = parseInt(num.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const updateNumber = () => {
                current += step;
                if (current < target) {
                    num.textContent = Math.floor(current);
                    requestAnimationFrame(updateNumber);
                } else {
                    num.textContent = target;
                }
            };
            
            // Iniciar animación cuando sea visible
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        updateNumber();
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(num);
        });
    };

    animateNumbers();

    // ===== SIMULADOR 3D INTERACTIVO CON CUBOS HORIZONTALES =====
    const soilCubes = document.getElementById('soilCubes');
    let isMouseDown = false;
    let mouseX = 0;
    let mouseY = 0;
    let currentRotationX = -10;
    let currentRotationY = 0;
    
    // Rotación inicial
    soilCubes.style.transform = `rotateX(${currentRotationX}deg) rotateY(${currentRotationY}deg)`;
    
    soilCubes.addEventListener('mousedown', (e) => {
        isMouseDown = true;
        mouseX = e.clientX;
        mouseY = e.clientY;
        soilCubes.style.cursor = 'grabbing';
    });
    
    document.addEventListener('mouseup', () => {
        isMouseDown = false;
        soilCubes.style.cursor = 'grab';
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isMouseDown) return;
        
        const deltaX = e.clientX - mouseX;
        const deltaY = e.clientY - mouseY;
        
        currentRotationY += deltaX * 0.3;
        currentRotationX -= deltaY * 0.2;
        
        // Limitar rotación en X
        currentRotationX = Math.max(-30, Math.min(10, currentRotationX));
        
        soilCubes.style.transform = `rotateX(${currentRotationX}deg) rotateY(${currentRotationY}deg)`;
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Efecto hover para cubos individuales
    document.querySelectorAll('.soil-cube').forEach((cube, index) => {
        const zPos = 0 - (index * 30);
        const xPos = index * 200;
        
        cube.addEventListener('mouseenter', () => {
            cube.style.transform = `translateY(-50%) translateZ(${zPos + 50}px) scale(1.15)`;
            cube.querySelector('.front').style.filter = 'brightness(1.3)';
            cube.querySelector('.front').style.boxShadow = '0 0 40px rgba(0,0,0,0.6)';
        });
        
        cube.addEventListener('mouseleave', () => {
            cube.style.transform = `translateY(-50%) translateZ(${zPos}px) scale(1)`;
            cube.querySelector('.front').style.filter = 'brightness(1)';
            cube.querySelector('.front').style.boxShadow = 'none';
        });
    });
});

// ===== FUNCIONES PARA BOTONES DEL SIMULADOR =====
function rotateSoil(direction) {
    const soilCubes = document.getElementById('soilCubes');
    const currentTransform = soilCubes.style.transform;
    const rotationY = parseInt(currentTransform.match(/rotateY\((-?\d+)deg\)/)?.[1] || 0);
    const rotationX = parseInt(currentTransform.match(/rotateX\((-?\d+)deg\)/)?.[1] || -10);
    
    const newRotationY = direction === 'left' ? rotationY - 30 : rotationY + 30;
    soilCubes.style.transform = `rotateX(${rotationX}deg) rotateY(${newRotationY}deg)`;
}

function resetSoil() {
    const soilCubes = document.getElementById('soilCubes');
    soilCubes.style.transform = 'rotateX(-10deg) rotateY(0deg)';
}

// ===== SCROLL SUAVE PARA ANCLAS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== VOLVER ARRIBA =====
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===== EFECTO RIPPLE EN BOTONES =====
document.querySelectorAll('.btn-primary').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255,255,255,0.6);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// CSS para ripple (se añade dinámicamente)
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== FUNCIONES DE ZOOM DE ACCESIBILIDAD (NUEVAS - NO MODIFICAN CÓDIGO ORIGINAL) =====
let zoomLevel = 1; // 1x, 2x, 3x o 4x

// Cargar preferencia guardada
document.addEventListener('DOMContentLoaded', function() {
    const savedZoom = localStorage.getItem('zoomLevel') || '1';
    zoomLevel = parseInt(savedZoom);
    applyZoom();
});

function applyZoom() {
    const body = document.body;
    // Remover clases anteriores
    body.classList.remove('zoom-1x', 'zoom-2x', 'zoom-3x', 'zoom-4x');
    // Aplicar clase actual
    body.classList.add(`zoom-${zoomLevel}x`);
    
    // Guardar preferencia
    localStorage.setItem('zoomLevel', zoomLevel.toString());
    
    // Ajustar altura del contenedor en móvil si el zoom es alto
    if (window.innerWidth <= 768 && zoomLevel >= 3) {
        document.querySelectorAll('.soil-3d-container').forEach(container => {
            container.style.height = '500px';
        });
    }
}

function zoomIn() {
    if (zoomLevel < 4) {
        zoomLevel++;
        applyZoom();
    }
}

function zoomOut() {
    if (zoomLevel > 1) {
        zoomLevel--;
        applyZoom();
    }
}

function resetZoom() {
    zoomLevel = 1;
    applyZoom();
}