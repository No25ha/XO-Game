let title = document.getElementById("title");
let squares = [];

function winner() {
    for (let i = 1; i < 10; i++) {
        squares[i] = document.getElementById("item" + i);
    }   
    if (squares[1].innerHTML === squares[2].innerHTML && squares[2].innerHTML === squares[3].innerHTML && squares[1].innerHTML !== '') { end(1,2,3); return; }
    if (squares[4].innerHTML === squares[5].innerHTML && squares[5].innerHTML === squares[6].innerHTML && squares[4].innerHTML !== '') { end(4,5,6); return; }
    if (squares[7].innerHTML === squares[8].innerHTML && squares[8].innerHTML === squares[9].innerHTML && squares[7].innerHTML !== '') { end(7,8,9); return; }
    if (squares[1].innerHTML === squares[4].innerHTML && squares[4].innerHTML === squares[7].innerHTML && squares[1].innerHTML !== '') { end(1,4,7); return; }
    if (squares[2].innerHTML === squares[5].innerHTML && squares[5].innerHTML === squares[8].innerHTML && squares[2].innerHTML !== '') { end(2,5,8); return; }
    if (squares[3].innerHTML === squares[6].innerHTML && squares[6].innerHTML === squares[9].innerHTML && squares[3].innerHTML !== '') { end(3,6,9); return; }
    if (squares[1].innerHTML === squares[5].innerHTML && squares[5].innerHTML === squares[9].innerHTML && squares[1].innerHTML !== '') { end(1,5,9); return; }
    if (squares[3].innerHTML === squares[5].innerHTML && squares[5].innerHTML === squares[7].innerHTML && squares[3].innerHTML !== '') { end(3,5,7); return; }

    let draw = true;
    for (let i = 1; i < 10; i++) {
        if (squares[i].innerHTML === '') {
            draw = false;
            break;
        }
    }

    if (draw) {
        title.innerHTML = "Draw 🤝";
        title.classList.add('draw');
        setTimeout(() => {
            location.reload();
        }, 3000);
    }
}


let turn = 'x';

function game(id) {
    let element = document.getElementById(id);
    if (turn === 'x' && element.innerHTML === '') {
        element.innerHTML = 'x';
        turn = 'o';
        title.innerHTML = "O";
    } 
    else if (turn === 'o' && element.innerHTML === '') {
        element.innerHTML = 'o';
        turn = 'x';
        title.innerHTML = "X";
    }
    else{
         element.innerHTML = '';
    }

    winner();
}

function confettiBurst() {
    const colors = ["#ff0", "#f00", "#0f0", "#00f", "#ff69b4", "#00ffff","black","white"];
    for (let i = 0; i < 200; i++) { 
        let confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
        document.body.appendChild(confetti);        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}


function end(num1, num2, num3) {
    title.innerHTML = squares[num1].innerHTML + " Winner 🏆";
    title.classList.add('winner');
    document.getElementById("item" + num1).classList.add('winner');
    document.getElementById("item" + num2).classList.add('winner');
    document.getElementById("item" + num3).classList.add('winner');    
    confettiBurst();
    setTimeout(() => {
        location.reload();
    }, 3000);
}
