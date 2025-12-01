
const form = document.querySelector('form')

form.addEventListener('submit', function(e){
e.preventDefault()

const height = parseInt(document.querySelector('#height').value)
const weight = parseInt(document.querySelector('#weight').value)
const results = document.querySelector('#results')

if(height == '' || height == 0 || height < 0 || isNaN(height)) {
    results.innerHTML = `Please give valid height ${height}`;
}else if(weight == '' || weight == 0 || weight < 0 || isNaN(weight)) {
    results.innerHTML = `Please give valid weight ${weight}`;
}else {
 const bmi =  (weight/ ((height / 100) ** 2)).toFixed(2);
 results.innerHTML = `<span>Your BMI is: ${bmi}</span>`;
 
 
 if(bmi < 18.6) {
    console.log("Under weight");
    
}else if(bmi == 18.6 && results == 24.9){
    console.log("Normal weight");
    
}else {
    console.log("Overweight")
}

}
});

