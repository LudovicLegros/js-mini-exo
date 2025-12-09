// PARTIE BOUTTONS
// Les carrés
const carre_couleur = document.querySelector('.couleur');
const carre_forme = document.querySelector('.forme');
const carre_deplacement = document.querySelector('.deplacement');
// Les boutons 
const btn_couleur = document.querySelector('.btn_couleur');
const btn_forme = document.querySelector('.btn_forme');
const btn_deplacement = document.querySelector('.btn_deplacement');

if(btn_couleur){
    btn_couleur.addEventListener('click',() => {
        carre_couleur.style.backgroundColor = "red";
    })

    btn_forme.addEventListener('mouseenter',() => {
        carre_forme.style.scale = "0.5";
    })

    btn_deplacement.addEventListener('mouseleave',() => {
        carre_deplacement.style.transform = "translate(5rem, 0)";
    })
}

// PARTIE DARKMODE
const btn_darkmode = document.querySelector('.btn_darkmode');
const body = document.querySelector('body');

if(btn_darkmode){
    btn_darkmode.addEventListener('click',() => {
        body.classList.toggle('darkmode'); //Ajout ou retrait de la classe darkmode pour le body
        //j'aurais pu aussi utiliser une classe toggle mais c'est une autre méthode qui vérifie si le style de la border est blanche pour voir s'il la change ou pas
        if (btn_darkmode.style.borderColor === 'white') {
            btn_darkmode.style.borderColor = 'black';
        } else {
            btn_darkmode.style.borderColor = 'white';
        }
        }
    );
}

// PARTIE SPACE
const xwing = document.querySelector('#xwing');
let bottom = 5;
let left = 100;

document.addEventListener('keydown', (event)=>{
    if(event.key === 'z'){
        bottom += 5; //la premiere ligne permet de modifier la valeur de la variable bottom (qui passe de 5 a 5+5 la premiere (donc 10 puis 15 etc))
        xwing.style.bottom = bottom + "px"; //ensuite on utilise la variable pour la nouvelle position du vaisseau
    }else if(event.key === 's'){
        bottom -= 5;
        xwing.style.bottom = bottom + "px";
    }else if(event.key === 'd'){
        left += 5;
        xwing.style.left = left + "px";
    }else if(event.key === 'q'){
        left-= 5;
        xwing.style.left = left + "px";
    }   
})

