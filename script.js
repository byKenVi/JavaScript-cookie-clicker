const score = document.getElementById('cookie-count');
const boost = document.getElementById('boost');
const cookie = document.getElementById('cookie');

let cookies = 0;
let cookiesPerClick = 1;
let boostActive = false;
let boostDuration = 10000; // 10 secondes

// Fonction principale : clic normal

cookie.addEventListener('click', () => {
  let gain = cookiesPerClick;

  // Si le boost est actif, on double les gains
  if (boostActive) {
    gain *= 10;
  }

  cookies += gain;
  score.innerText = cookies;
});

// Fonction boost
boost.addEventListener('click', () => {
  if (boostActive) return; // évite de relancer le boost pendant qu'il est déjà actif

  boostActive = true;
  boost.innerText = "Boost actif !";
  boost.disabled = true; // empêche le spam

  // Après 10 secondes, désactivation
  setTimeout(() => {
    boostActive = false;
    boost.innerText = "Boost (Recharge en cours...)";

    // Recharge du bouton après 5 secondes
    setTimeout(() => {
      boost.innerText = "🚀 Activer le Boost";
      boost.disabled = false;
    }, 5000);

  }, boostDuration);
});

if (boostActive) boost.classList.add('enabled');
else boost.classList.remove('enabled');

// Achete  l'auto clicker
const autoClickerButton = document.getElementById('buy-auto');
let autoClickers = 0;
let autoClickerCost = 50;
let intervalClick;

function updateAutoClickerScore() {
  cookies += 1;
  score.innerText = cookies;
}

autoClickerButton.addEventListener('click', () => {
  if (cookies >= autoClickerCost) {
    cookies -= autoClickerCost;
    score.innerText = cookies;
   
     intervalClick = setInterval(updateAutoClickerScore, 1000);
   setTimeout(() => {
   clearInterval(intervalClick);
   }, 10000); // L'auto clicker fonctionne pendant 10 secondes
   
    // Augmente le coût pour le prochain auto clicker
    autoClickerCost = Math.floor(autoClickerCost * 1.5);
    autoClickerButton.innerText = `Acheter Auto Clicker (${autoClickerCost} cookies)`;
    
  }else {
    alert("Pas assez de cookies pour acheter un auto clicker !");
  }});

