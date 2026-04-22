let N = Math.floor(Math.random() * 10) + 1;
let M = 0;
let X;

while (X !== N) {
    X = parseInt(prompt("Devinez un nombre entre 1 et 10 :"));
    M++;

    if (X < N) {
        alert("Le nombre a deviner est plus grand.");
    } else if (X > N) {
        alert("Le nombre a deviner est plus petit.");
    } else if (X === N) {
        alert("« score » Vous avez trouve le nombre " );
    } 
}
