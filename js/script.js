document.addEventListener('DOMContentLoaded', function() {
    const langButtons = document.querySelectorAll('.lang-btn');
    const currentLang = localStorage.getItem('preferredLang') || 'ru';
    
    // Устанавливаем начальный язык
    setLanguage(currentLang);
    
    // Обработчики для кнопок переключения языка
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            setLanguage(lang);
            localStorage.setItem('preferredLang', lang);
        });
    });
    
    function setLanguage(lang) {
        // Обновляем активную кнопку
        langButtons.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });
        
        // Обновляем атрибут lang у html элемента
        document.documentElement.lang = lang;
        
        // Обновляем все элементы с data-атрибутами
        document.querySelectorAll('[data-ru]').forEach(element => {
            const text = element.getAttribute(`data-${lang}`);
            if (text) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = text;
                } else {
                    element.textContent = text;
                }
            }
        });
        
        // Обновляем title страницы
        const titleElement = document.querySelector('.hero-title');
        if (titleElement) {
            document.title = titleElement.textContent + ' | DPPN';
        }
    }
    
    // Обработчик для кнопки присоединения
    const ctaButton = document.querySelector('.cta-btn');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            alert(currentLang === 'ru' 
                ? 'Спасибо за ваш интерес к DPPN! Скоро мы свяжемся с вами.' 
                : 'Thank you for your interest in DPPN! We will contact you soon.');
        });
    }
    
    // Плавная прокрутка для якорей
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
});