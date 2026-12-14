document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('theme-btn');
    const langBtn = document.getElementById('lang-btn');

    if (!(themeBtn instanceof HTMLButtonElement) || !(langBtn instanceof HTMLButtonElement)) {
        throw new Error('Элементы управления языком или темой не найдены.');
    }

    const translations = {
        tj: {
            title: 'Обидинов Наврӯз — Портфолио',
            btnText: 'Рус',
            'nav-about': 'Дар бораи ман',
            'nav-projects': 'Лоиҳаҳо',
            'nav-contact': 'Тамос',
            'hero-greeting': 'Салом, ман',
            'hero-name': 'Обидинов Наврӯз Далерович',
            'hero-desc': 'Донишҷӯи бахши якуми Донишгоҳи давлатии ҳуқуқ, бизнес ва сиёсати Тоҷикистон (ДДҲБСТ) дар шаҳри Хуҷанд. Ихтисос: 1-40 01 01 08 — «Муҳандиси барномавӣ (IT-технология)». HTML, CSS ва JavaScript-ро омӯхта, аввалин лоиҳаҳои таълимии вебии худро эҷод мекунам.',
            'btn-works': 'Намоиши корҳои ман',
            'btn-contact': 'Тамос',
            'code-name': '"Наврӯз Обидинов"',
            'code-uni': '"ДДҲБСТ (Хуҷанд)"',
            'code-status': '"Омода ба лоиҳаҳо"',
            'projects-title': 'Лоиҳаҳои ман',
            'p1-title': 'Сайти нахустини ман',
            'p1-desc': 'Веб-сайти мутобиқшаванда барои омӯзиши HTML, CSS ва JavaScript бо дастгирии мавзӯи равшан ва торик ва иваз кардани забонҳо.',
            'p2-title': 'Веб-саҳифаи интерактивӣ',
            'p2-desc': 'Веб-барнома бо унсурҳои динамикӣ ва нигоҳ доштани танзимоти интихобкардаи корбар дар браузер (Web Storage).',
            'p2-link': 'Намоиши демо',
            'p3-title': 'Лоиҳаи таълимӣ дар GitHub',
            'p3-desc': 'Ҷойгиркунии рамзи манбаъ дар GitHub ва нашри сайти статикӣ барои намоиши кори таълимӣ.',
            'p3-link': 'Намоиши демо',
            'p4-title': 'Ҳисобкунаки веб',
            'p4-desc': 'Ҳисобкунаки интерактивӣ бо амалиёти асосӣ, саҳифаи поккунӣ ва дидани натиҷаи ҳисоб.',
            'p4-link': 'Намоиши демо',
            'p5-title': 'Рӯйхати вазифаҳо',
            'p5-desc': 'Барномаи To-Do барои илова, иҷро ва нест кардани вазифаҳо бо нигоҳ доштани рӯйхат дар браузер.',
            'p5-link': 'Намоиши демо',
            'p6-title': 'Сайти адаптивии маҳсулот',
            'p6-desc': 'Саҳифаи каталогӣ бо корти маҳсулот, имкони ҷустуҷӯ ва ҷойгиршавии мувофиқ барои мобилӣ ва компютер.',
            'p6-link': 'Намоиши демо',
            "contact-title": "Тамос бо ман",
            "phone-label": "Телефон:",
            "copyright": "© 2026 Обидинов Наврӯз Далерович",
        },
        ru: {
            title: 'Обидинов Навруз — Портфолио',
            btnText: 'Тоҷ',
            'nav-about': 'Обо мне',
            'nav-projects': 'Проекты',
            'nav-contact': 'Контакты',
            'hero-greeting': 'Привет, я',
            'hero-name': 'Обидинов Навруз Далерович',
            'hero-desc': 'Студент первого курса Таджикского государственного университета права, бизнеса и политики (ТГУПБП) в городе Худжанд. Специальность: 1-40 01 01 08 — «Программная инженерия (IT-технологии)». Изучаю HTML, CSS и JavaScript и создаю свои первые учебные веб-проекты.',
            'btn-works': 'Посмотреть мои работы',
            'btn-contact': 'Связаться',
            'code-name': '"Навруз Обидинов"',
            'code-uni': '"ТГУПБП (Худжанд)"',
            'code-status': '"Готов к проектам"',
            'projects-title': 'Мои проекты',
            'p1-title': 'Мой первый сайт',
            'p1-desc': 'Адаптивный веб-сайт для изучения HTML, CSS и JavaScript с поддержкой светлой и темной темы и переключением языков.',
            'p2-title': 'Интерактивная веб-страница',
            'p2-desc': 'Веб-приложение с динамическими элементами и сохранением выбранных пользователем настроек в браузере (Web Storage).',
            'p2-link': 'Посмотреть демо',
            'p3-title': 'Учебный проект на GitHub',
            'p3-desc': 'Размещение исходного кода на GitHub и публикация статического сайта для демонстрации учебной работы.',
            'p3-link': 'Посмотреть демо',
            'p4-title': 'Веб-калькулятор',
            'p4-desc': 'Интерактивный калькулятор с основными операциями, очисткой экрана и выводом результата.',
            'p4-link': 'Посмотреть демо',
            'p5-title': 'Список задач',
            'p5-desc': 'Приложение To-Do для добавления, выполнения и удаления задач с сохранением списка в браузере.',
            'p5-link': 'Посмотреть демо',
            'p6-title': 'Адаптивный сайт товаров',
            'p6-desc': 'Каталог с карточками товаров, поиском и удобной сеткой для мобильных устройств и компьютеров.',
            'p6-link': 'Посмотреть демо',
            'contact-title': 'Контакты',
            'phone-label': 'Телефон:',
            'copyright': '© 2026 Обидинов Навруз Далерович'
        }
    };

    let currentLang = localStorage.getItem('lang') === 'ru' ? 'ru' : 'tj';

    function setLanguage(lang) {
        document.querySelectorAll('[data-key]').forEach((element) => {
            const key = element.getAttribute('data-key');
            if (translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });

        document.documentElement.lang = lang === 'tj' ? 'tg' : 'ru';
        document.title = translations[lang].title;
        langBtn.textContent = translations[lang].btnText;
        langBtn.setAttribute(
            'aria-label',
            lang === 'tj' ? 'Переключить на русский язык' : 'Переключить на таджикский язык'
        );
        localStorage.setItem('lang', lang);
    }

    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'tj' ? 'ru' : 'tj';
        setLanguage(currentLang);
    });

    setLanguage(currentLang);

    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-theme');
        themeBtn.textContent = '🌙';
    } else {
        themeBtn.textContent = '☀️';
    }

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        themeBtn.textContent = isLight ? '🌙' : '☀️';
        themeBtn.setAttribute(
            'aria-label',
            isLight ? 'Включить темную тему' : 'Включить светлую тему'
        );
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
});
