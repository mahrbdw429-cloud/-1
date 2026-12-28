document.addEventListener('DOMContentLoaded', () => {
    // 1. إخفاء شاشة التحميل وتشغيل حركات الدخول الفورية
    // const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.classList.add('loaded');
        }, 700);
    });

    // 2. تأثير الكتابة التلقائية (Typewriter Effect)
    const typewriterEl = document.getElementById('typewriter');
    const phrases = [
        'كشف تسربات المياه بدون تكسير',
        'عزل الأسطح بالفوم والبيتومين',
        'عزل وتعقيم الخزانات بالإيبوكسي',
        'معالجة الرطوبة والأملاح بأعلى ضمان',
        'إشراف المهندس أحمد خفاجة (أبو خفاجة)'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        if (isDeleting) {
            typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 45 : 85;
        if (!isDeleting && charIndex === currentPhrase.length) {
            speed = 1800; // توقف قصير بعد اكتمال الجملة
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            speed = 400;
        }
        setTimeout(typeEffect, speed);
    }
    typeEffect();

    // 3. عناصر النافبار والتمرير
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-links a');

    menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    navItems.forEach(item => item.addEventListener('click', () => navLinks.classList.remove('active')));

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        scrollProgress.style.width = `${(scrollTop / docHeight) * 100}%`;

        navbar.classList.toggle('scrolled', scrollTop > 50);
        backToTop.classList.toggle('show', scrollTop > 400);

        document.querySelectorAll('section').forEach(sec => {
            const top = sec.offsetTop - 120;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            if (scrollTop >= top && scrollTop < top + height) {
                navItems.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    });

    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // 4. أنيميشن ظهور العناصر عند التمرير
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.12 });

    revealElements.forEach(el => revealObserver.observe(el));

    // 5. عداد الأرقام التفاعلي
    const counters = document.querySelectorAll('.counter');
    let counted = false;
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !counted) {
            counted = true;
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const updateCount = () => {
                    const current = +counter.innerText;
                    const increment = Math.ceil(target / 100);
                    if (current < target) {
                        counter.innerText = current + increment;
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
            });
        }
    }, { threshold: 0.5 });

    const statsSection = document.getElementById('stats');
    if (statsSection) statsObserver.observe(statsSection);

    // 6. تصفية معرض الصور
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    setTimeout(() => item.style.opacity = '1', 50);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => item.style.display = 'none', 300);
                }
            });
        });
    });

    // 7. الأسئلة الشائعة
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.querySelector('.faq-question').addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-answer').style.maxHeight = null;
            });
            if (!isOpen) {
                item.classList.add('active');
                const answer = item.querySelector('.faq-answer');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // 8. نموذج التواصل
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        formMessage.innerText = `شكراً لك يا ${name}! تم استلام طلبك بنجاح وسيتواصل معك فريق أبو خفاجة خلال دقائق.`;
        contactForm.reset();
        setTimeout(() => formMessage.innerText = '', 6000);
    });
});