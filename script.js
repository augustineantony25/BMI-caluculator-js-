function calculate() {
    let Height = document.getElementById("inputHeight").value;
    let Weight = document.getElementById("inputWeight").value;
    let inputChecked = true;

    heightAlert.innerHTML = "";
    weightAlert.innerHTML = "";


    if (Height === "" || isNaN(Height) || Height <= 0 || Height > 280) {
        heightAlert.innerHTML = `<p><strong>Please enter a valid height</strong></p>`;
        inputChecked = false;
    }


    if (Weight === "" || isNaN(Weight) || Weight <= 0 || Weight > 500) {
        weightAlert.innerHTML = `<p><strong>Please enter a valid weight</strong></p>`;
        inputChecked = false;
    }


    if (inputChecked) {
        let h = parseFloat(Height);
        let w = parseFloat(Weight);
        let Bmi = (10000 * w) / (h * h);

        result.innerHTML = `<p><strong style="color: red;">Your BMI is: ${Bmi.toFixed(2)}</strong></p>`;
    } else {
        result.innerHTML = "Calculate Your BMI Now...";
    }
}
