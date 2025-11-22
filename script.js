 const images = [
    '<img src="dog.png.jpeg">',
    '<img src="hami.png.jpeg">',
    '<img src="cry.png.jpeg">'
];

const cards = [...images, ...images];
let flippedCards = [];
let matchedCards = [];

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function createBoard() {
    shuffle(cards);
    const board = document.getElementById('game-board');
    board.innerHTML = '';

    cards.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('card');
        cardElement.dataset.index = index;

        cardElement.innerHTML = `
            <div class="card-face front">?</div>
            <div class="card-face back">${card}</div>
        `;

        cardElement.addEventListener('click', flipCard);
        board.appendChild(cardElement);
    });
}

function flipCard() {
    if (
        flippedCards.length < 2 &&
        !this.classList.contains('flipped') &&
        !matchedCards.includes(this)
    ) {
        this.classList.add('flipped');
        flippedCards.push(this);

        if (flippedCards.length === 2) {
            setTimeout(checkMatch, 900);
        }
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    const img1 = card1.querySelector('.back').innerHTML;
    const img2 = card2.querySelector('.back').innerHTML;

    if (img1 === img2) {
        matchedCards.push(card1, card2);

        if (matchedCards.length === cards.length) {
            alert('Boa Mano! Você venceu!');
        }
    } else {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
    }

    flippedCards = [];
}
createBoard();