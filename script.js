/*
- Project: Eco-Balade
- Author: Alex Juré
- Role: Web Developer & Designer
- Created: 2026-04-22
- Description: javaScript for "Eco-Balade" part 1 (index)
*/

const solution = ["dechet d'or", "dechet d’or"];
//const solution = ["dechetdor"];

const form = document.querySelector(".quizForm");

form.addEventListener("submit", handleSubmit);

function handleSubmit(e) {
    e.preventDefault();
    
    let hasAnswer = false;
    const inputs = document.querySelectorAll("input[type='text']");
    const errorBox = document.querySelector(".errorMessage");
    let results = [];

    const removeAccents = (str) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    inputs.forEach((input, index) => {
        // Nettoyage de la réponse : minuscule, pas d'espaces, pas d'apostrophes
        const userAnswer = removeAccents(input.value.trim().toLowerCase()).replace(/\s+/g, "").replace(/'/g, "");
        const correctAnswer = removeAccents(solution[index].toLowerCase()).replace(/\s+/g, "").replace(/'/g, "");

        if (userAnswer !== "") {
            hasAnswer = true;
        }

        if (userAnswer !== correctAnswer) {
            results.push(`<p><i class="fa-regular fa-circle-xmark"></i> ${input.name}</p>`);
        }
    });

    // Verification si l'input est rempli
    if (!hasAnswer) {
        errorBox.innerHTML = `<h3>Merci de remplir la réponse</h3>`;
        return;
    }

    // Vérification réponse correcte
    if (results.length === 0) {
        
        window.location.href = "enigmeFinale.html";
    } else {
        
        errorBox.innerHTML = `<h3>Mauvaise réponse, réessayez !</h3>`;
    }
}


