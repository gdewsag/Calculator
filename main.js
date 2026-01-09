let currentInput = '0';
const display = document.getElementById('display');

function updateDisplay(){
	// Ограничение длины, чтобы не ломался дизайн
	display.textContent = currentInput.length > 12 ? 'Error' : currentInput;
}

function appendToDisplay(value){
	if (currentInput === '0' && value !== '.'){
		currentInput = value;
	} else {
		const lastChar = currentInput.slice(-1);
		const operators = ['+', '-', '*', '/'];
		if (operators.includes(lastChar) && operators.includes(value)){
			currentInput = currentInput.slice(0, -1) + value;
		} else {
			currentInput += value;
		}
	}
	updateDisplay();
}

function clearDisplay(){
	currentInput = '0';
	updateDisplay();
}

function deleteLast(){
	if (currentInput.length === 1){
		currentInput = '0';
	} else {
		currentInput = currentInput.slice(0, -1);
	}
	updateDisplay();
}

function calculate(){
	try {
		let expression = currentInput
			.replace(/x/g, '*')
			.replace(/-/g, '-');
		if (expression.match(/\/0[^.\d]/) || expression.match(/\/0$/)){
			currentInput = 'Error: /0';
		} else {
			const result = Function(' "use strict"; return(' + expression + ')')();
			currentInput = String(Number(result.toFixed(10)));
		}
	} catch(e){
		currentInput = 'Error';
	}
	updateDisplay();
}