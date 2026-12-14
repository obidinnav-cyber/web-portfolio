document.addEventListener('DOMContentLoaded', () => {
    const copyButton = document.getElementById('copyCommands');

    const commands = `git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <URL репозитория>
git push -u origin main`;

    copyButton.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(commands);
            copyButton.textContent = 'Скопировано';
        } catch {
            copyButton.textContent = 'Не удалось копировать';
        }

        window.setTimeout(() => {
            copyButton.textContent = 'Копировать';
        }, 1800);
    });
});
