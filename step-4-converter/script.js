document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('decimalInput');
    const button = document.getElementById('convertButton');
    const binaryResult = document.getElementById('binaryResult');
    const hexResult = document.getElementById('hexResult');
    const errorMessage = document.getElementById('errorMessage');

    function convert() {
        const rawValue = input.value.trim();
        const value = Number(rawValue);

        if (rawValue === '' || !Number.isSafeInteger(value) || value < 0) {
            errorMessage.textContent = 'Введите целое неотрицательное число.';
            binaryResult.textContent = '—';
            hexResult.textContent = '—';
            return;
        }

        errorMessage.textContent = '';
        binaryResult.textContent = value.toString(2);
        hexResult.textContent = value.toString(16).toUpperCase();
    }

    button.addEventListener('click', convert);
    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') convert();
    });
});
