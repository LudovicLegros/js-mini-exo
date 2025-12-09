const colorR = document.querySelector('input[name="colorR"]');
const colorG = document.querySelector('input[name="colorG"]');
const colorB = document.querySelector('input[name="colorB"]');

const padding = document.querySelector('input[name="padding"]');
const height = document.querySelector('input[name="height"]');
const width = document.querySelector('input[name="width"]');
const radius = document.querySelector('input[name="radius"]');
const rotation = document.querySelector('input[name="rotation"]');
const text = document.querySelector('#custom_text'); //Selecteur de l'élément a changer

console.log('test');
//On fait une concaténation ayant pour base ce format : "rgb(255,255,255)" et on remplace la valeur par le resultat de l'input range
colorR.addEventListener('input', () => {
        text.style.backgroundColor = 'rgb(' + colorR.value +',' + colorG.value + ',' + colorB.value + ')'; ;
    })

colorG.addEventListener('input', () => {
        text.style.backgroundColor = 'rgb(' + colorR.value +',' + colorG.value + ',' + colorB.value + ')'; ;
    })

colorB.addEventListener('input', () => {
        text.style.backgroundColor = 'rgb(' + colorR.value +',' + colorG.value + ',' + colorB.value + ')'; ;
    })

    
padding.addEventListener('input', () => {
        text.style.padding = padding.value +"px" ;
    })

height.addEventListener('input', () => {
        text.style.height = height.value +"px" ;
    })

width.addEventListener('input', () => {
        text.style.width = width.value +"px" ;
    })

radius.addEventListener('input', () => {
        text.style.borderRadius = radius.value +"px" ;
    })

rotation.addEventListener('input', () => {
        text.style.transform = "rotate("+ rotation.value +"deg)" ;
    })









