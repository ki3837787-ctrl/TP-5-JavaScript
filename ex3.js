function lancerQuiz() {
    const QUEST = [
        ["Quelle est la capitale de maroc ?", "rabat"],
        ["Combien font 2 + 8 ?", "10"],
        ["Quelle est la plus grand continent de monde?", "l'asie"],
        ["Qui inventen l'amoule electrique ?", "thomas edison"],
        ["Quelle est la planete plus proche de soleil?", "mercure"]
    ];

    let S = 0;

    for (let i = 0; i < QUEST.length; i++) {
        let Q = QUEST[i][0];
        let bonneR = QUEST[i][1];

        let R = prompt(Q);

        if (R && R.toLowerCase() === bonneR.toLowerCase()) {
            alert("reponce juste ");
            S++;
        } else {
            alert("reponce fausse ");
        }
    }

    alert("Vous avez repondu correctement a " + S + " questions sur " + QUEST.length);
}

lancerQuiz();
