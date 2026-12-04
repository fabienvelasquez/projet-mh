alert('Salut JS');
// Commenter avec CTRL+/

// camel Case : maVariable
let maVariable ="Hello";

// le console.log() affiche les variables. Taper log directement

// ** Les Variables **

// Une variable est un espace de stockage, comme une Boite dans laquelle on va mettre la donnée que l'on veut

// var= Vieux JS
var unTexte = "Voici un texte";

// const = La variable est constante
const prenom = "justine";
console.log(prenom);

//  let = la variable peut évoluer
let unChiffre = 24;
unChiffre = 12;
console.log(unChiffre);


let chaine = "Je suis une chaine de caractères";

// La concaténation
let nouvelleChaine = "Chaine précédente : " + chaine + "' Voilà c'était le contenu";
console.log(nouvelleChaine);

// Concaténation avec guillemets altgr+7 et le ${}

let autreConcatenation = `Chaine précédente : ${chaine} Voilà c'était le contenu avec alt gr+7`;
console.log(autreConcatenation);

// **les types de donées **

let string = "Je suis une chaine de caractère";
let number = 24;
let boolean = false;

// Tableau : il y a des crochets []
let array = ["Je", "suis", 47, true]

// Objet : accolades {}
let object = {
    prénom: "Audrey",
    age: 33,
    ville: "Bordeaux",
}
// Une variable peut ne pas avoir de valeur lord du codage et peut être renseigée plus tard par l'utilisateur par exemple
let arbre;

// ** Les opérateurs **
console.log(4 + 5);
console.log(4 - 5);
console.log(4 * 5);
console.log(4 / 5);
// la puissance
console.log(4 ** 5);

// ** Opérateurs d'affectations **
let total = 0;
total++;

total += 5;
total -= 1;
total *= 8;

console.log(total);

// ** Structure de controle ** 

let x = 2;
let y = 5;

// if (x > y) {
//      alert("YES x plus gros que y");
// } else if { 
//     alert("Y plus grand !");
// } else {
//     alert("ILS SONT EGAUX") 
// }

// On teste si la variable est true
if (x) {
    // console.log("x existe !");
}

// === test l'égalité en type et contenu
// == teste l'égalité de valeur sans prendre en compte le type
if ((x === y)) {
    console.log("Ils sont égaux");
} else {
    console.log("pas égaux !");
}

// || ou. Soit l'un soit l'autre
// && et. Il faut que toutes les conditions soient réunis

if (x < y || x > 6) {
    console.log("UI");
}

let a = 3;
let b = 5;

if (a < b && a == b) {
    console.log("Tout est ok !");
} else {
    console.log("Sais-tu compter ?");
    
};

// ** les fonctions **

// fonction classique ( à l'ancienne)
function faireQuelqueChose() {
    console.log("je fais un truc");
    console.log(5+6);
    alert("Calcul terminé !");
};

faireQuelqueChose();

// Il faut impérativement appeler la fonction pour qu'elle se joue
// appel de la fonction : faireQuelqueChose();

// Fonction flêchée

const addition = (a, b) => {
    console.log(a + b);
};

addition(4,12);