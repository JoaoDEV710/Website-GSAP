//INICIAR GSAP

//REGISTRAR PLUGIN ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

//ANIMAÇÃO DA HERO 

const heroTimeline = gsap.timeline();

// Animar o título
heroTimeline
    .from('.hero-title', {
        duration: 1,
        opacity: 0,
        y: 50,
        ease: 'power3.out'
    })

    // Animar o texto
    .from('.hero-text', {
        duration: 1,
        opacity: 0,
        y: 30,
        ease: 'power3.out'
    }, '-=0.7')

    // Animar cubo
    .from('.cube', {
        duration: 1.5,
        opacity: 0,
        scale: 0,
        ease: 'elastic.out(1, 0.5)'
    }, '-=0.5')

    // Animar esfera
    .from('.sphere', {
        duration: 1.5,
        opacity: 0,
        scale: 0,
        ease: 'elastic.out(1, 0.5)'
    }, '-=1.2')

    // Animar cards flutuantes
    .from('.floating-card', {
        duration: 0.8,
        opacity: 0,
        y: 30,
        stagger: 0.2,
        ease: 'power2.out'
    }, '-=1');

// ANIMAÇÕES CONTÍNUAS DO HERO

// Rotação do cubo

gsap.to('.cube', {
    duration: 8,
    rotation: 360,
    repeat: -1, 
    ease: 'none'
});

// Rotação do spheree

gsap.to('.sphere', {
    duration: 12,
    rotation: -360,
    repeat: -1,
    ease: 'none'
});

// Flutuação dos cards (movimento suave)

gsap.to('.card-1', {
    duration: 3,
    y: -20,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

gsap.to('.card-2', {
    duration: 3.5,
    x: 20,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

gsap.to('.card-3', {
    duration: 4,
    y: 15,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

// SCROLL ANIMATIONS

gsap.to('.sobre-card', {
    scrollTrigger: {
        trigger: '.sobre',
        start: 'top center',
        markers: false
    },
    duration: 0.8,
    opacity: 1,
    y: 0,
    stagger: 0.2,
    ease: 'power3.out',
    defaults: {
        opacity: 0,
        y: 50
    }
});

// Animar cards de serviços

gsap.to('.servico-card', {
    scrollTrigger: {
        trigger: '.servicos',
        start: 'top center',
        markers: false
    },
    duration: 0.8,
    opacity: 1,
    x: 0,
    stagger: 0.15,
    ease: 'power3.out',
    defaults: {
        opacity: 0,
        x: -50
    }
});

// Animar cards de projetos

gsap.to('.projeto-card', {
    scrollTrigger: {
        trigger: '.projetos',
        start: 'top center',
        markers: false
    },
    duration: 0.8,
    opacity: 1,
    scale: 1,
    stagger: 0.2,
    ease: 'back.out',
    defaults: {
        opacity: 0,
        scale: 0.8
    }
});

// Animar form do contato

gsap.to('.contact-form', {
    scrollTrigger: {
        trigger: '.contato',
        start: 'top center',
        markers: false
    },
    duration: 1,
    opacity: 1,
    y: 0,
    ease: 'power3.out',
    defaults: {
        opacity: 0,
        y: 50
    }
});

// FORM SUBMISSION

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Efeito visual de envio
        gsap.to(contactForm, {
            duration: 0.3,
            scale: 0.98,
            ease: 'power2.out'
        });

        // Simular envio
        setTimeout(() => {
            gsap.to(contactForm, {
                duration: 0.3,
                scale: 1,
                ease: 'power2.out'
            });

            // Feedback ao usuário
            alert('Mensagem enviada com sucesso! 🚀');
            contactForm.reset();
        }, 500);
    });
}


// SMOOTH SCROLL

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            gsap.to(window, {
                duration: 1,
                scrollTo: {
                    y: target,
                    autoKill: false
                },
                ease: 'power3.inOut'
            });
        }
    });
});

// ANIMAÇÃO DE ENTRADA DOS TÍTULOS DE SEÇÃO
const sectionTitles = document.querySelectorAll('.section-title');

sectionTitles.forEach(title => {
    gsap.from(title, {
        scrollTrigger: {
            trigger: title,
            start: 'top 80%',
            markers: false
        },
        duration: 0.6,
        opacity: 0,
        y: 30,
        ease: 'power3.out'
    });
});

// ANIMAÇÃO DE ENTRADA DOS SUBTÍTULOS

const sectionSubtitles = document.querySelectorAll('.section-subtitle');

sectionSubtitles.forEach(subtitle => {
    gsap.from(subtitle, {
        scrollTrigger: {
            trigger: subtitle,
            start: 'top 80%',
            markers: false
        },
        duration: 0.8,
        opacity: 0,
        y: 20,
        delay: 0.2,
        ease: 'power3.out'
    });
});

// MOUSE FOLLOW

document.addEventListener('mousemove', (e) => {
    const mouseX = (e.clientX / window.innerWidth) * 100;
    const mouseY = (e.clientY / window.innerHeight) * 100;

    gsap.to('.animation-box', {
        duration: 1,
        x: (mouseX - 50) * 0.1,
        y: (mouseY - 50) * 0.1,
        ease: 'power2.out'
    });
});