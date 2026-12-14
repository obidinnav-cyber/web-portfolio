document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('theme-btn');
    if (!(themeBtn instanceof HTMLButtonElement)) return;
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
