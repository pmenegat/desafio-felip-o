let xp = 0;
let nome = "Cavaleiro do Zodíaco";

switch (true) {
    case xp <= 1000:
        console.log("O herói de nome " + nome + " está na patente ferro");
        break;
    case xp <= 2000:
        console.log("O herói de nome   " + nome + " está na patente bronze");
        break;
    case xp <= 6000:
        console.log("O herói de nome " + nome + " está na patente prata");
        break;
    case xp <= 7000:
        console.log("O herói de nome " + nome + " está na patente ouro");
        break;
    case xp <= 8000:
        console.log("O herói de nome " + nome + " está na patente platina");
        break;
    case xp <= 9000:
        console.log("O herói de nome " + nome + " está na patente ascendente");
        break;
    case xp <= 10000:
        console.log("O herói de nome " + nome + " está na patente imortal");
        break;
    default:
        console.log("O herói de nome " + nome + " está na patente radiante");
}