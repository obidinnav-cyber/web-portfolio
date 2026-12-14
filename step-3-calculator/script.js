document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const expression = document.getElementById('expression');
    const keys = document.querySelector('.keys');

    let currentValue = '0';
    let storedValue = null;
    let pendingOperator = null;
    let waitingForValue = false;
    let lastExpression = '';

    function formatNumber(value) {
        if (!Number.isFinite(value)) return 'Ошибка';

        const rounded = Math.round((value + Number.EPSILON) * 100000000) / 100000000;
        return String(rounded).replace('.', ',');
    }

    function updateDisplay() {
        display.textContent = currentValue.replace('.', ',');
        expression.textContent = lastExpression;
    }

    function inputNumber(number) {
        if (waitingForValue || currentValue === '0') {
            currentValue = number;
            waitingForValue = false;
        } else if (currentValue.replace(/[^0-9]/g, '').length < 12) {
            currentValue += number;
        }
        updateDisplay();
    }

    function inputDecimal() {
        if (waitingForValue) {
            currentValue = '0.';
            waitingForValue = false;
        } else if (!currentValue.includes('.')) {
            currentValue += '.';
        }
        updateDisplay();
    }

    function calculate(first, second, operator) {
        switch (operator) {
            case '+': return first + second;
            case '−': return first - second;
            case '×': return first * second;
            case '÷': return second === 0 ? NaN : first / second;
            case '%': return first % second;
            default: return second;
        }
    }

    function chooseOperator(operator) {
        const inputValue = Number.parseFloat(currentValue);

        if (pendingOperator && waitingForValue) {
            pendingOperator = operator;
            lastExpression = `${formatNumber(storedValue)} ${operator}`;
            updateDisplay();
            return;
        }

        if (storedValue === null) {
            storedValue = inputValue;
        } else if (pendingOperator) {
            const result = calculate(storedValue, inputValue, pendingOperator);
            currentValue = formatNumber(result).replace(',', '.');
            storedValue = Number.isFinite(result) ? result : null;
        }

        pendingOperator = operator;
        waitingForValue = true;
        lastExpression = `${formatNumber(storedValue)} ${operator}`;
        updateDisplay();
    }

    function calculateResult() {
        if (pendingOperator === null || storedValue === null) return;

        const inputValue = Number.parseFloat(currentValue);
        const result = calculate(storedValue, inputValue, pendingOperator);
        lastExpression = `${formatNumber(storedValue)} ${pendingOperator} ${formatNumber(inputValue)} =`;

        if (!Number.isFinite(result)) {
            currentValue = '0';
            display.textContent = 'Ошибка';
            expression.textContent = lastExpression;
        } else {
            currentValue = formatNumber(result).replace(',', '.');
            updateDisplay();
        }

        storedValue = null;
        pendingOperator = null;
        waitingForValue = true;
    }

    function clearCalculator() {
        currentValue = '0';
        storedValue = null;
        pendingOperator = null;
        waitingForValue = false;
        lastExpression = '';
        updateDisplay();
    }

    function backspace() {
        if (waitingForValue) return;
        currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : '0';
        if (currentValue === '-' || currentValue === '') currentValue = '0';
        updateDisplay();
    }

    keys.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-action]');
        if (!button) return;

        const action = button.dataset.action;

        if (action === 'number') inputNumber(button.dataset.value);
        if (action === 'decimal') inputDecimal();
        if (action === 'operator') chooseOperator(button.dataset.value);
        if (action === 'equals') calculateResult();
        if (action === 'clear') clearCalculator();
        if (action === 'backspace') backspace();
    });

    document.addEventListener('keydown', (event) => {
        if (/^[0-9]$/.test(event.key)) inputNumber(event.key);
        if (event.key === '.' || event.key === ',') inputDecimal();
        if (event.key === '+') chooseOperator('+');
        if (event.key === '-') chooseOperator('−');
        if (event.key === '*') chooseOperator('×');
        if (event.key === '/') {
            event.preventDefault();
            chooseOperator('÷');
        }
        if (event.key === '%' ) chooseOperator('%');
        if (event.key === 'Enter' || event.key === '=') calculateResult();
        if (event.key === 'Escape') clearCalculator();
        if (event.key === 'Backspace') backspace();
    });

    updateDisplay();
});
