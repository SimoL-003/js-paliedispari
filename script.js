// PALINDROMA
// Chiedere all’utente di inserire una parola
// Creare una funzione per capire se la parola inserita è palindroma
// NON USARE SPLIT E REVERSE!!! TUTTO CON CICLO FOR

const userWord = prompt("Scrivi una parola per verificare se è palindroma");

/**
 * 
 * @param {string} userWord 
 * @returns {boolean}
 * 
 * Per ogni lettera della parola, controllare se è uguale alla lettera che si trova nella stessa posizione partendo dal fondo. Se è sempre vero, allora la parola è palindroma
 */

function isPalindroma(userWord) {
    let result = true;
    for (let i = 0; i < userWord.length && result === true; i++) {
        curLetter = userWord[i];
        oppositeLetter = userWord[userWord.length - 1 - i];
        if (curLetter === oppositeLetter) {
            result = true;
        } else {
            result = false;
        }
    }
    return result
}

message = isPalindroma(userWord);
console.log(message);

// PARI E DISPARI
// L’utente sceglie pari o dispari e inserisce un numero da 1 a 6.
// Generiamo un numero random (sempre da 1 a 6) per il computer (usando una funzione).
// Sommiamo i due numeri
// Stabiliamo se la somma dei due numeri è pari o dispari (usando una funzione)
// Dichiariamo chi ha vinto.

const userChoice = prompt('Scrivi "pari" o "dispari" per effettuare la tua scelta');
const userNumber = prompt("Scegli un numero compreso tra 1 e 6");

function rollDice() {
    result = Math.floor(Math.random() * (6)) + 1;
    return result;
}

const computerNumber = rollDice();

const sum = userNumber + computerNumber;

const isEven = (num) => num % 2 === 0;

const finalResult = isEven(sum);

let resultMessage = "";
if (userChoice === "pari" && finalResult === true && userNumber > 0 && userNumber < 7) {
    resultMessage = "Hai vinto!";
} else if (userChoice == ! "pari" || userChoice == ! "dispari" || userNumber > 0 || userNumber < 7) {
    resultMessage = 'Devi inserire "pari" o "dispari" (scritto in minuscolo) e/o un numero valido';
} else {
    resultMessage = "Hai perso! Per questa volta ha vinto il computer.";
}

console.log(userChoice);
console.log(userNumber);
console.log(computerNumber);
console.log(resultMessage);