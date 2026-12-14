let weightInput = document.getElementById("weight");
let heightInput = document.getElementById("height");
let calcBtn = document.getElementById("calcBtn");
let result = document.getElementById("result");

calcBtn.addEventListener("click", function () {
    let weight = parseFloat(weightInput.value);
    let height = parseFloat(heightInput.value);

    if (!weight || !height || weight <= 0 || height <= 0) {
        result.innerText = "Please enter valid weight and height";
        return;
    }

    let heightInMeter = height / 100;
    let bmi = weight / (heightInMeter * heightInMeter);
    bmi = bmi.toFixed(2);

    let status = "";
    if (bmi < 18.5) {
        status = "Underweight";
    } else if (bmi < 25) {
        status = "Normal";
    } else if (bmi < 30) {
        status = "Overweight";
    } else {
        status = "Obese";
    }

    result.innerText = "Your BMI is " + bmi + " (" + status + ")";
});
