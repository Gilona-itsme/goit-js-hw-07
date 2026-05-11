const inputAmount = document.querySelector('#controls input');
const createBtn = document.querySelector('[data-create]');
const destroyBtn = document.querySelector('[data-destroy]');
const boxes = document.querySelector('#boxes');

createBtn.addEventListener('click', () => {
    const amount = Number(inputAmount.value);

    if (amount < 1 || amount > 100) {
        return;
    }

    destroyBoxes();
    createBoxes(amount);
    inputAmount.value = '';
});

destroyBtn.addEventListener('click', () => {
    destroyBoxes();
});

function createBoxes(amount) {
    const elements = [];
    let size = 60;

    for (let i = 0; i < amount; i += 1) {
        const box = document.createElement('div');

        box.style.width = `${size}px`;
        box.style.height = `${size}px`;
        box.style.backgroundColor = getRandomHexColor();

        elements.push(box);
    }

    boxes.append(...elements);
}

function destroyBoxes() {
    boxes.innerHTML = '';
}

function getRandomHexColor() {
    return `#${Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, 0)}`;
}
