document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = `
        .site-language-button {
            position: fixed;
            top: 16px;
            right: 16px;
            width: auto;
            height: 36px;
            margin: 0;
            z-index: 1000;
            min-height: 36px;
            padding: 0 12px;
            border: 1px solid #cbd5e1;
            border-radius: 7px;
            color: #172033;
            background: #ffffff;
            box-shadow: 0 6px 18px rgba(23, 32, 51, 0.12);
            font: 700 13px system-ui, sans-serif;
            cursor: pointer;
        }
        @media (max-width: 600px) {
            .site-language-button { top: 10px; right: 10px; }
        }
    `;
    document.head.appendChild(style);
    const translations = {
        tj: {
            navAbout: 'Дар бораи ман',
            navProjects: 'Лоиҳаҳо',
            navContact: 'Тамос',
            greeting: 'Салом, ман',
            fullName: 'Обидинов Наврӯз Далерович',
            intro: 'Донишҷӯи соли якуми Донишгоҳи давлатии ҳуқуқ, бизнес ва сиёсати Тоҷикистон дар шаҳри Хуҷанд. Ман HTML5, CSS3 ва JavaScript омӯхта, лоиҳаҳои таълимии худро дар як портфолио ҷамъ мекунам.',
            viewProjects: 'Намоиши лоиҳаҳо',
            contacts: 'Тамос',
            projectsTitle: 'Лоиҳаҳои таълимӣ — 6 марҳила',
            step1Title: '1. Саҳифаи иттилоотӣ',
            step1Desc: 'Портфолио-визитка бо разметкаи семантикӣ, услубҳои адаптивӣ ва ивазкунии мавзӯъ.',
            step2Title: '2. Каталоги адаптивӣ',
            step2Desc: 'Шабакаи корти молҳо дар CSS Grid, ҷустуҷӯ, филтрҳо ва адаптатсия барои экранҳои мобилӣ.',
            step3Title: '3. Ҳисобкунак',
            step3Desc: 'Ҳисобкунаки оддӣ бо амалҳои асосии арифметикӣ ва воридкунии клавиатура.',
            step4Title: '4. Конвертери системаҳои ҳисоб',
            step4Desc: 'Табдили адади бутун аз системаҳои даҳӣ ба дуӣ ва шонздаҳӣ.',
            step5Title: '5. Рӯйхати вазифаҳо',
            step5Desc: 'Илова, иҷро, несткунӣ ва филтркунии вазифаҳо бо нигоҳдорӣ дар LocalStorage.',
            step6Title: '6. Викторинаи IT',
            step6Desc: 'Викторина дар JavaScript бо массиви объектҳо, ҳисобкунии холҳо ва натиҷа.',
            openStage: 'Кушодани марҳила',
            openProject: 'Кушодани лоиҳа',
            contactsTitle: 'Тамос',
            copyright: '© 2026 Обидинов Наврӯз Далерович',
            portfolioBack: '← Портфолио',
            calculatorTitle: 'Ҳисобкунаки веб',
            clear: 'Тоза',
            backspace: 'Нест кардани аломат',
            converterTitle: 'Конвертери системаҳои ҳисоб',
            decimalLabel: 'Адади даҳӣ',
            convert: 'Табдил додан',
            binaryResult: 'Системаи дуӣ',
            hexResult: 'Системаи шонздаҳӣ',
            catalogTitle: 'Каталоги молҳо',
            search: 'Ҷустуҷӯи молҳо',
            cart: 'Сабад',
            todoTitle: 'Рӯйхати вазифаҳо',
            todoEyebrow: 'Корҳои ман',
            todoPlaceholder: 'Вазифаи навро илова кунед...',
            all: 'Ҳама',
            active: 'Фаъол',
            completed: 'Иҷрошуда',
            clearCompleted: 'Нест кардани иҷрошуда',
            quizTitle: 'Викторинаи IT',
            quizEyebrow: 'Санҷиши дониш',
            nextQuestion: 'Саволи навбатӣ',
            showResult: 'Намоиши натиҷа'
        },
        ru: {
            navAbout: 'Обо мне',
            navProjects: 'Проекты',
            navContact: 'Контакты',
            greeting: 'Привет, я',
            fullName: 'Обидинов Навруз Далерович',
            intro: 'Студент первого курса Таджикского государственного университета права, бизнеса и политики в городе Худжанд. Изучаю HTML5, CSS3 и JavaScript и собираю учебные проекты в одном портфолио.',
            viewProjects: 'Посмотреть проекты',
            contacts: 'Контакты',
            projectsTitle: 'Учебные проекты — 6 этапов',
            step1Title: '1. Информационная страница',
            step1Desc: 'Портфолио-визитка с семантической разметкой, адаптивными стилями и переключением темы.',
            step2Title: '2. Адаптивный каталог',
            step2Desc: 'Сетка карточек товаров на CSS Grid, поиск, фильтры и адаптация под мобильные экраны.',
            step3Title: '3. Калькулятор',
            step3Desc: 'Базовый калькулятор с основными арифметическими операциями и клавиатурным вводом.',
            step4Title: '4. Конвертер систем счисления',
            step4Desc: 'Перевод целого числа из десятичной системы в двоичную и шестнадцатеричную.',
            step5Title: '5. Список задач To-Do',
            step5Desc: 'Добавление, выполнение, удаление и фильтрация задач с сохранением в LocalStorage.',
            step6Title: '6. IT-викторина',
            step6Desc: 'Викторина на JavaScript с массивом объектов, подсчётом баллов и выводом результата.',
            openStage: 'Открыть этап',
            openProject: 'Открыть проект',
            contactsTitle: 'Контакты',
            copyright: '© 2026 Обидинов Навруз Далерович',
            portfolioBack: '← Портфолио',
            calculatorTitle: 'Веб-калькулятор',
            clear: 'Очистить',
            backspace: 'Удалить символ',
            converterTitle: 'Конвертер систем счисления',
            decimalLabel: 'Десятичное число',
            convert: 'Перевести',
            binaryResult: 'Двоичная система',
            hexResult: 'Шестнадцатеричная система',
            catalogTitle: 'Каталог товаров',
            search: 'Поиск товаров',
            cart: 'Корзина',
            todoTitle: 'Список задач',
            todoEyebrow: 'Мои дела',
            todoPlaceholder: 'Добавить новую задачу...',
            all: 'Все',
            active: 'Активные',
            completed: 'Выполненные',
            clearCompleted: 'Очистить выполненные',
            quizTitle: 'IT-викторина',
            quizEyebrow: 'Проверка знаний',
            nextQuestion: 'Следующий вопрос',
            showResult: 'Показать результат'
        }
    };

    let currentLang = localStorage.getItem('lang') === 'tj' ? 'tj' : 'ru';

    function applyLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang === 'tj' ? 'tg' : 'ru';
        localStorage.setItem('lang', lang);

        document.querySelectorAll('[data-i18n]').forEach((element) => {
            const key = element.dataset.i18n;
            if (translations[lang][key]) element.textContent = translations[lang][key];
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
            const key = element.dataset.i18nPlaceholder;
            if (translations[lang][key]) element.placeholder = translations[lang][key];
        });

        const titleKey = document.body.dataset.titleKey;
        if (titleKey && translations[lang][titleKey]) {
            document.title = translations[lang][titleKey];
        }

        document.querySelectorAll('[data-language-button]').forEach((button) => {
            button.textContent = lang === 'tj' ? 'Рус' : 'Тоҷ';
            button.setAttribute(
                'aria-label',
                lang === 'tj' ? 'Переключить на русский язык' : 'Переключить на таджикский язык'
            );
        });

        window.dispatchEvent(new CustomEvent('portfolio-language-change', { detail: { lang } }));
    }

    const existingButton = document.getElementById('lang-btn');
    if (existingButton) {
        existingButton.dataset.languageButton = '';
    } else {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.languageButton = '';
        button.className = 'site-language-button';
        button.textContent = currentLang === 'tj' ? 'Рус' : 'Тоҷ';
        button.addEventListener('click', () => applyLanguage(currentLang === 'tj' ? 'ru' : 'tj'));
        document.body.appendChild(button);
    }

    document.querySelectorAll('[data-language-button]').forEach((button) => {
        button.addEventListener('click', () => applyLanguage(currentLang === 'tj' ? 'ru' : 'tj'));
    });

    applyLanguage(currentLang);
});
