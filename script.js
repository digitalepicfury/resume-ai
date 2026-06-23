const words = [
    "Hello I'm Kit your Resume AI companion!", 
    "   Let's built you a custom Resume now!",
    "Pick a popular language to format the resume:",
    "$Component='Language'"
];

let timer;
let pauseLoop = false;
let typingSpeed = 35;
let deletingSpeed = 35;
let pauseBeforeDelete = 2000;
let letters = "";
let phraseIndex = 0;

const typingEffect = () => {
    timer = setTimeout(typingEffectLoop, 25);
    letters = words[phraseIndex].split("");
};

const typingEffectLoop = () => {
    if (pauseLoop) return;

    const isEnding = letters.length <= 0;

    if (isEnding) {
        deletingEffect();
        return false;
    }

    // Advance through the array (pop first element)
    document.getElementById('typewriter-text').innerHTML += letters.shift();

    timer = setTimeout(typingEffectLoop, typingSpeed); 
};

const deletingEffect = () => {
    // Check next phrase for $ which means a command. 
    // Skip deleting if command found in next phrase 
    if (words[phraseIndex+1].includes("$")) {
        // Do something like display question...
        console.log('Found Command!');
        return;
    }

    timer = setTimeout(deletingEffectLoop, pauseBeforeDelete);
    letters = words[phraseIndex].split("");
};

const nextPhrase = () => {
    phraseIndex++;
    document.getElementById('typewriter-text').innerHTML = "";
    typingEffect();
}

const deletingEffectLoop = () => {
    if (pauseLoop) return;

    const isEnding = letters.length <= 0;

    if (isEnding) {
        nextPhrase();
        return false;
    }

    // Advance through the array (pop last element)
    letters.pop();
    document.getElementById('typewriter-text').innerHTML = letters.join("");

    timer = setTimeout(deletingEffectLoop, deletingSpeed); 
};

// Initialize the effect on page load
document.addEventListener("DOMContentLoaded", typingEffect);
