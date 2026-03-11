function writenumber(button) {
    const inputField = document.getElementById('display');
    const allowed = ['0','1','2','3','4','5','6','7','8','9','00','.'];

    if (allowed.includes(button)) {
        inputField.value += button;
    }

    if (button == 'AC') {
        inputField.value = '';
    }

    if (button == '+/-') {
        if (inputField.value.startsWith('-')) {
            inputField.value = inputField.value.substring(1);
        } else {
            inputField.value = '-' + inputField.value;
        }
    }

    if (button == '➕') {
        inputField.value += '+';
    }
    if (button == '➖') {
        inputField.value += '-';
    }
    if (button == '✖️') {
        inputField.value += '*';
    }
    if (button == '➗') {
        inputField.value += '/';
    }
    if (button == '%') {
        inputField.value += '/100';
    }

    if (button == '🟰') {
        inputField.value = eval(inputField.value);
    }
}
document.addEventListener("keydown", function(event) {
    const input = document.getElementById("display");
    const allowedKeys = ['0','1','2','3','4','5','6','7','8','9','.','+','-','*','/'];
    // Handle Backspace
    if (event.key === "Backspace") {
        event.preventDefault();
        input.value = input.value.slice(0, -1);
        return;
    }

    // Handle Enter (=)
    if (event.key === "Enter") {
        event.preventDefault();
        try {
            input.value = eval(input.value);
        } catch {
            input.value = "Error";
        }
        return;
    }

    if (event.key=='o' || event.key=='O') {
        input.value += '00'
    }
    if (event.key=='Delete') {
        input.value = ''
    }
    // Allow only valid calculator keys
    if (allowedKeys.includes(event.key)) {
        event.preventDefault();
        input.value += event.key;
    } else {
        // Block all other keys
        event.preventDefault();
    }
});