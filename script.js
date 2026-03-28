function meterCalc(userInput){
    let meterToFeet = (userInput * 3.28084).toFixed(2);
    let feetTometer = (userInput / 3.28).toFixed(2);

    document.getElementById("meterAnswer").textContent =
        `${userInput} meters = ${meterToFeet} feet | ${userInput} foot = ${feetTometer} meter`;
}

function volumeCalc(userInput){
    let litreToGallon = (userInput * 0.264172).toFixed(2);
    let gallonToLitre = (userInput * 4.564).toFixed(2);

    document.getElementById("volumeAnswer").textContent =
        `${userInput} Litres = ${litreToGallon} Gallons | ${userInput} Gallons = ${gallonToLitre} Litres`;
}

function massCalc(userInput){
    let kiloToPound = (userInput * 2.204622624).toFixed(2);
    let poundToKilo = (userInput * 0.45359237).toFixed(2);

    document.getElementById("massAnswer").textContent =
        `${userInput} Kilo = ${kiloToPound} Pounds | ${userInput} Pounds = ${poundToKilo} Kilo`;
}

let button = document.getElementById("convertBtn");

button.addEventListener("click", function(){
    let userInput = Number(document.getElementById("inputBox").value);

    meterCalc(userInput);
    volumeCalc(userInput);
    massCalc(userInput);
});