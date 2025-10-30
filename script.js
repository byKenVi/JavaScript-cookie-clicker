let score = document.getElementById('cookie-count');
const boost = document.getElementById('boost');
const cookie = document.getElementById('cookie');
const button = document.querySelector('button');
let counter = 0;

function countScore(){
    score.innerText = parseInt(score.innerText) + 1;
}

cookie.addEventListener('click', countScore);

function boostedClick(){
    score.innerText = parseInt(score.innerText) + 10;
    cookie.classList.add('boosted');
    counter++;
    if(counter >= 3)
    {
        boost.innerText = "Boost indisponible";
        button.classList.add('enabled');
    }
} 

boost.addEventListener('click', boostedClick);