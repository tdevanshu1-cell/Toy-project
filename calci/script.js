const buttons = document.getElementById("cal");
const input = document.getElementById("display")


function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    let expr = display.value;

    if (expr.includes('+')) {
        let parts = expr.split('+');
        display.value = Number(parts[0]) + Number(parts[1]);
    }
    else if (expr.includes('-')) {
        let parts = expr.split('-');
        display.value = Number(parts[0]) - Number(parts[1]);
    }
    else if (expr.includes('*')) {
        let parts = expr.split('*');
        display.value = Number(parts[0]) * Number(parts[1]);
    }
    else if (expr.includes('/')) {
        let parts = expr.split('/');
        display.value = Number(parts[0]) / Number(parts[1]);
    }
}
    buttons.addEventListener('click', (e) => {
        if (e.target.id == "cal") { return; } 
        else if (e.target.id == "clear") { clearDisplay(); }
        else if (e.target.id == "result") { deleteLast(); }
        else if (e.target.id == "+") { appendValue(e.target.id); }
        else if (e.target.id == "-") { appendValue(e.target.id); }
        else if (e.target.id == "*") { appendValue(e.target.id); }
        else if (e.target.id == "/") { appendValue(e.target.id); }
        else if (e.target.id == "sub") { calculate(); }
        else{appendValue(e.target.id);}
    });

