document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    const compactToggle = document.getElementById('compactToggle');
    const themeBtn = document.getElementById('themeBtn');
    const languageBtn = document.getElementById('languageBtn');
    const nameInput = document.getElementById('nameInput');
    const previewName = document.getElementById('previewName');
    const previewGreeting = document.getElementById('previewGreeting');
    const resetBtn = document.getElementById('resetBtn');
    const status = document.getElementById('status');
    const statusText = document.getElementById('statusText');

    const texts = {
        ru: {
            eyebrow: 'Личная настройка',
            title: 'Настройки страницы',
            status: 'Сохранено',
            themeLabel: 'Тёмная тема',
            themeDescription: 'Использовать тёмную цветовую схему',
            compactLabel: 'Компактный вид',
            compactDescription: 'Уменьшить отступы интерфейса',
            nameLabel: 'Имя пользователя',
            nameDescription: 'Отображается в приветствии',
            nameFieldLabel: 'Имя пользователя',
            placeholder: 'Введите имя',
            greeting: 'Привет!',
            guest: 'Гость',
            reset: 'Сбросить настройки',
            back: 'Портфолио',
            language: 'EN'
        },
        en: {
            eyebrow: 'Personal settings',
            title: 'Page settings',
            status: 'Saved',
            themeLabel: 'Dark theme',
            themeDescription: 'Use a dark color scheme',
            compactLabel: 'Compact view',
            compactDescription: 'Reduce interface spacing',
            nameLabel: 'User name',
            nameDescription: 'Shown in the greeting',
            nameFieldLabel: 'User name',
            placeholder: 'Enter name',
            greeting: 'Hello!',
            guest: 'Guest',
            reset: 'Reset settings',
            back: 'Portfolio',
            language: 'RU'
        }
    };

    let lang = localStorage.getItem('interactiveLang') || 'ru';
    let isDark = localStorage.getItem('interactiveTheme') === 'dark';
    let isCompact = localStorage.getItem('interactiveCompact') === 'true';

    function showStatus() {
        statusText.textContent = texts[lang].status;
        status.classList.remove('saved');
        void status.offsetWidth;
        status.classList.add('saved');
    }

    function applyTheme() {
        document.body.classList.toggle('dark-theme', isDark);
        themeToggle.checked = isDark;
        themeBtn.textContent = isDark ? '☾' : '☀';
        themeBtn.setAttribute('aria-label', isDark ? 'Включить светлую тему' : 'Включить тёмную тему');
    }

    function applyCompact() {
        document.body.classList.toggle('compact-theme', isCompact);
        compactToggle.checked = isCompact;
    }

    function applyLanguage() {
        const text = texts[lang];
        document.documentElement.lang = lang;
        document.getElementById('eyebrow').textContent = text.eyebrow;
        document.getElementById('pageTitle').textContent = text.title;
        document.getElementById('themeLabel').textContent = text.themeLabel;
        document.getElementById('themeDescription').textContent = text.themeDescription;
        document.getElementById('compactLabel').textContent = text.compactLabel;
        document.getElementById('compactDescription').textContent = text.compactDescription;
        document.getElementById('nameLabel').textContent = text.nameLabel;
        document.getElementById('nameDescription').textContent = text.nameDescription;
        document.getElementById('nameFieldLabel').textContent = text.nameFieldLabel;
        nameInput.placeholder = text.placeholder;
        previewGreeting.textContent = text.greeting;
        previewName.textContent = nameInput.value.trim() || text.guest;
        resetBtn.textContent = text.reset;
        languageBtn.textContent = text.language;
        document.querySelector('.back-link').textContent = '← ' + text.back;
        document.title = text.title;
        showStatus();
    }

    function saveSetting(key, value) {
        localStorage.setItem(key, value);
        showStatus();
    }

    const savedName = localStorage.getItem('interactiveName') || '';
    nameInput.value = savedName;

    applyTheme();
    applyCompact();
    applyLanguage();

    themeToggle.addEventListener('change', () => {
        isDark = themeToggle.checked;
        applyTheme();
        saveSetting('interactiveTheme', isDark ? 'dark' : 'light');
    });

    themeBtn.addEventListener('click', () => {
        isDark = !isDark;
        applyTheme();
        saveSetting('interactiveTheme', isDark ? 'dark' : 'light');
    });

    compactToggle.addEventListener('change', () => {
        isCompact = compactToggle.checked;
        applyCompact();
        saveSetting('interactiveCompact', String(isCompact));
    });

    nameInput.addEventListener('input', () => {
        previewName.textContent = nameInput.value.trim() || texts[lang].guest;
        saveSetting('interactiveName', nameInput.value);
    });

    languageBtn.addEventListener('click', () => {
        lang = lang === 'ru' ? 'en' : 'ru';
        saveSetting('interactiveLang', lang);
        applyLanguage();
    });

    resetBtn.addEventListener('click', () => {
        isDark = false;
        isCompact = false;
        lang = 'ru';
        nameInput.value = '';
        localStorage.removeItem('interactiveTheme');
        localStorage.removeItem('interactiveCompact');
        localStorage.removeItem('interactiveLang');
        localStorage.removeItem('interactiveName');
        applyTheme();
        applyCompact();
        applyLanguage();
        showStatus();
    });
});
