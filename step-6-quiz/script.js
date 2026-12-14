document.addEventListener('DOMContentLoaded', () => {
    const questions = [
        { text: 'Как расшифровывается HTML?', answers: ['HyperText Markup Language', 'High Transfer Machine Language', 'Home Tool Markup Language'], correct: 0 },
        { text: 'Какой язык отвечает за интерактивность веб-страницы?', answers: ['CSS', 'JavaScript', 'HTML'], correct: 1 },
        { text: 'Какое значение хранит LocalStorage?', answers: ['Только картинки', 'Данные в браузере', 'Файлы сервера'], correct: 1 },
        { text: 'Что обозначает CSS-свойство display: grid?', answers: ['Сжатие текста', 'Создание сетки элементов', 'Подключение шрифта'], correct: 1 },
        { text: 'Какая команда отправляет commit в удалённый репозиторий?', answers: ['git add', 'git push', 'git init'], correct: 1 }
    ];

    const questionElement = document.getElementById('question');
    const answersElement = document.getElementById('answers');
    const progressElement = document.getElementById('progress');
    const nextButton = document.getElementById('nextButton');
    const resultElement = document.getElementById('result');

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    function renderQuestion() {
        const item = questions[currentQuestion];
        answered = false;
        nextButton.disabled = true;
        nextButton.textContent = currentQuestion === questions.length - 1 ? 'Показать результат' : 'Следующий вопрос';
        progressElement.textContent = `Вопрос ${currentQuestion + 1} из ${questions.length}`;
        questionElement.textContent = item.text;
        answersElement.replaceChildren();

        item.answers.forEach((answer, index) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'answer';
            button.textContent = answer;
            button.addEventListener('click', () => selectAnswer(index));
            answersElement.appendChild(button);
        });
    }

    function selectAnswer(index) {
        if (answered) return;
        answered = true;
        const item = questions[currentQuestion];
        const buttons = answersElement.querySelectorAll('.answer');

        buttons.forEach((button, buttonIndex) => {
            button.disabled = true;
            if (buttonIndex === item.correct) button.classList.add('correct');
            if (buttonIndex === index && index !== item.correct) button.classList.add('wrong');
        });

        if (index === item.correct) score += 1;
        nextButton.disabled = false;
    }

    nextButton.addEventListener('click', () => {
        if (!answered) return;
        if (currentQuestion < questions.length - 1) {
            currentQuestion += 1;
            renderQuestion();
            return;
        }

        document.querySelector('.quiz header').hidden = true;
        questionElement.hidden = true;
        answersElement.hidden = true;
        nextButton.hidden = true;
        resultElement.hidden = false;
        resultElement.textContent = `Результат: ${score} из ${questions.length}`;
    });

    renderQuestion();
});
