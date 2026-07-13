const board = document.querySelector('#n17-board');
const SQUARES_NUMBER = 4000;
let currentColor = ''; 
for (let i = 0; i < SQUARES_NUMBER; i++) {
    const square = document.createElement('div');
    square.classList.add('n17-square');
    square.addEventListener('mouseover', () => setColor(square));
    board.append(square);
}
function setColor(element) {
    const color = currentColor ? currentColor : getRandomColor();
    
    element.style.backgroundColor = color;
    element.style.boxShadow = `0 0 2px ${color}, 0 0 10px ${color}`;
}
function getRandomColor() {
    const colors = ['#e74c3c', '#2ecc71', '#f1c40f', '#9b59b6', '#3498db'];
    return colors[Math.floor(Math.random() * colors.length)];
}
document.querySelectorAll('.n17-button').forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (btn.textContent === 'Очистить поле') {
            clearBoard();
        } else if (btn.textContent === 'Random') {
            currentColor = ''; 
        } else {
            currentColor = btn.getAttribute('data-color');
        }
    });
});
function clearBoard() {
    document.querySelectorAll('.n17-square').forEach(s => {
        s.style.backgroundColor = '#1d1d1d';
        s.style.boxShadow = '0 0 2px #000';
    });
}