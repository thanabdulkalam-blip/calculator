window.onload = function () {
    const totalDisplay = document.getElementById('total');
    const display = document.getElementById('display');

    window.appendToDisplay = function (value) {
        // Show × or ÷ on the screen, but use real operators internally
        if (value === '*') {
            display.value += '×';
        } else if (value === '/') {
            display.value += '÷';
        } else {
            display.value += value;
        }
    }

    window.clearDisplay = function () {
        display.value = '';
        totalDisplay.textContent = '0';
    }

    window.calculate = function () {
        try {
            // Convert visible symbols to real operators for eval()
            let expression = display.value
                .replace(/×/g, '*')
                .replace(/÷/g, '/');

            let result = eval(expression);
            display.value = result;
            totalDisplay.textContent = result;
        } catch (error) {
            display.value = 'Error';
            totalDisplay.textContent = 'Error';
        }
    }
};
