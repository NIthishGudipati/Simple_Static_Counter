const incrementBtn = document.getElementById('increment-button');
const decrementBtn = document.getElementById('decrement-button');
const resetBtn = document.getElementById('reset-button');
const counterValue = document.getElementById('counter-value');

let count = 0;
incrementBtn.addEventListener('click', () => {
    count++;
    counterValue.textContent = count;
});
resetBtn.addEventListener('click', () => {
    count = 0;
    counterValue.textContent = count;
});
decrementBtn.addEventListener('click', () => {
    count--;
    counterValue.textContent = count;
});