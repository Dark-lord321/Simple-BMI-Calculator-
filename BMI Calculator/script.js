function bmiCalculator() {
    var weightInput = parseFloat(document.getElementById("weight").value);
    var heightInput = parseFloat(document.getElementById("height").value);
    var resultBox = document.getElementById("result");  
   
   

    if(isNaN(weightInput) || isNaN(heightInput)|| weightInput <=0 || heightInput <=0){
        resultBox.innerText = "Please enter valid weight and height values.";
        return;}

    

    var bmi = (weightInput / (heightInput * heightInput))
    var result = bmi.toFixed(2);
    bmi = parseFloat(result);

    let category = "";
    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        category = "Normal weight";
    } else if (bmi >= 25 && bmi <= 29.9) {
        category = "Overweight";
    } else {
        category = "Obesity";
    }
    resultBox.innerHTML = `Your BMI is ${bmi} which is considered ${category}`;  
}
 

