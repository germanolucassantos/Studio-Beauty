// Menu Mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth Scroll para links internos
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

// Header fixo com background ao scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#fff';
        header.style.backdropFilter = 'none';
    }
});

// Animação de revelação ao scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animação aos elementos
document.querySelectorAll('.servico-card, .sobre-content, .galeria-item, .contato-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Form de contato
const contactForm = document.querySelector('.contato-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulação de envio
        const formData = new FormData(contactForm);
        const name = formData.get('name') || 'Cliente';
        
        // Aqui você pode adicionar a lógica real de envio
        alert(`Obrigada, ${name}! Sua mensagem foi enviada com sucesso. Entraremos em contato em breve!`);
        contactForm.reset();
    });
}

// Botão CTA
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        document.querySelector('#contato').scrollIntoView({
            behavior: 'smooth'
        });
    });
}

// Galeria lightbox (simplificado)
document.querySelectorAll('.galeria-item img').forEach(img => {
    img.addEventListener('click', () => {
        // Aqui você pode implementar um lightbox mais sofisticado
        const originalSrc = img.src.replace('&w=500', '&w=1200');
        window.open(originalSrc, '_blank');
    });
});

// Contador de estatísticas (opcional)
function initStatsCounter() {
    const stats = [
        { element: '.stat-clientes', final: 1500, suffix: '+' },
        { element: '.stat-servicos', final: 12, suffix: '' },
        { element: '.stat-anos', final: 10, suffix: '+' }
    ];
    
    stats.forEach(stat => {
        const element = document.querySelector(stat.element);
        if (element) {
            let current = 0;
            const increment = stat.final / 100;
            const timer = setInterval(() => {
                current += increment;
                if (current >= stat.final) {
                    current = stat.final;
                    clearInterval(timer);
                }
                element.textContent = Math.floor(current) + stat.suffix;
            }, 20);
        }
    });
}

// Inicializar quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    // Adicionar classe loaded para animações
    document.body.classList.add('loaded');
    
    // Inicializar contadores se existirem
    initStatsCounter();
});

// Preloader (opcional)
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.display = 'none';
    }
});